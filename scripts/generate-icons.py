#!/usr/bin/env python3

import json
import math
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from io import BytesIO
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MASTER = ROOT / "assets" / "icon.svg"

LINUX_SIZES = [16, 22, 24, 32, 48, 64, 128, 256, 512]
WINDOWS_SIZES = [16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 256]
TRAY_SIZES = [18, 36]
TRAY_STROKE = 3.2

ICNS_TYPES = [
    ("icp4", 16, 1),
    ("icp5", 32, 1),
    ("ic11", 16, 2),
    ("ic12", 32, 2),
    ("ic07", 128, 1),
    ("ic13", 128, 2),
    ("ic08", 256, 1),
    ("ic14", 256, 2),
    ("ic09", 512, 1),
    ("ic10", 512, 2),
]

SQUIRCLE_FILL = 824 / 1024
SQUIRCLE_RADIUS = 185.4 / 824
SQUIRCLE_SMOOTHING = 0.6
WINDOWS_RADIUS = 0.1875

OPTICAL_STROKE = [(16, 4.0), (24, 3.2), (32, 2.8), (48, 2.3)]

ICON_CANVAS = 1024
NAMED_COLORS = {"white": "#ffffff", "black": "#000000"}


class Master:
    """Reads the background and harmonic soundwave bars shared by the platform icons."""

    def __init__(self, path):
        if not path.exists():
            sys.exit(f"icons: {path} is missing")

        svg = ET.parse(path).getroot()
        ns = "{http://www.w3.org/2000/svg}"

        box = svg.get("viewBox")
        if box is None:
            sys.exit("icons: master has no viewBox")

        _, _, width, height = (float(n) for n in box.split())
        if width != height:
            sys.exit("icons: master viewBox is not square")
        self.span = width

        rect = svg.find(f"{ns}rect")
        self.background = rect.get("fill") if rect is not None else "#090B10"

        self.bars = []
        self.foreground = "#A78BFA"
        self.stroke = 4.0
        self.cap = "round"
        for path_el in svg.iterfind(f"{ns}path"):
            match = re.fullmatch(
                r"M(-?[\d.]+) (-?[\d.]+)V(-?[\d.]+)", path_el.get("d").strip()
            )
            if not match:
                sys.exit(f"icons: unsupported path {path_el.get('d')!r}")
            x, y0, y1 = (float(n) for n in match.groups())
            bar_color = path_el.get("stroke", self.foreground)
            self.bars.append((x, y0, y1, bar_color))
            self.foreground = bar_color
            self.stroke = float(path_el.get("stroke-width", 2))
            self.cap = path_el.get("stroke-linecap", "round")

        if not self.bars:
            sys.exit("icons: master has no bars")

    def glyph(self, stroke, monochrome=None):
        return "\n".join(
            f'  <path d="M{x} {y0}V{y1}" stroke="{monochrome or color}"'
            f' stroke-width="{stroke:g}" stroke-linecap="{self.cap}"/>'
            for x, y0, y1, color in self.bars
        )


def stroke_for(pixels, master):
    for limit, width in OPTICAL_STROKE:
        if pixels <= limit:
            return max(width, master.stroke)
    return master.stroke


def squircle(side, radius, smoothing):
    budget = side / 2
    reach = (1 + smoothing) * radius
    if reach > budget:
        smoothing = budget / radius - 1
        reach = budget

    arc_measure = 90 * (1 - smoothing)
    arc = math.sin(math.radians(arc_measure / 2)) * radius * math.sqrt(2)
    alpha = (90 - arc_measure) / 2
    beta = 45 * smoothing
    span = radius * math.tan(math.radians(alpha / 2))
    c = span * math.cos(math.radians(beta))
    d = c * math.tan(math.radians(beta))
    b = (reach - arc - c - d) / 3
    a = 2 * b
    ab = a + b
    long = a + b + c
    mid = b + c

    def n(value):
        return f"{value:.4f}"

    return " ".join(
        [
            f"M{n(side - reach)} 0",
            f"c{n(a)} 0 {n(ab)} 0 {n(long)} {n(d)}",
            f"a{n(radius)} {n(radius)} 0 0 1 {n(arc)} {n(arc)}",
            f"c{n(d)} {n(c)} {n(d)} {n(mid)} {n(d)} {n(long)}",
            f"L{n(side)} {n(side - reach)}",
            f"c0 {n(a)} 0 {n(ab)} {n(-d)} {n(long)}",
            f"a{n(radius)} {n(radius)} 0 0 1 {n(-arc)} {n(arc)}",
            f"c{n(-c)} {n(d)} {n(-mid)} {n(d)} {n(-long)} {n(d)}",
            f"L{n(reach)} {n(side)}",
            f"c{n(-a)} 0 {n(-ab)} 0 {n(-long)} {n(-d)}",
            f"a{n(radius)} {n(radius)} 0 0 1 {n(-arc)} {n(-arc)}",
            f"c{n(-d)} {n(-c)} {n(-d)} {n(-mid)} {n(-d)} {n(-long)}",
            f"L0 {n(reach)}",
            f"c0 {n(-a)} 0 {n(-ab)} {n(d)} {n(-long)}",
            f"a{n(radius)} {n(radius)} 0 0 1 {n(arc)} {n(-arc)}",
            f"c{n(c)} {n(-d)} {n(mid)} {n(-d)} {n(long)} {n(-d)}",
            "Z",
        ]
    )


def round_svg(master, pixels):
    half = master.span / 2
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{master.span:g}"'
        f' height="{master.span:g}" viewBox="0 0 {master.span:g} {master.span:g}">\n'
        f'  <circle cx="{half:g}" cy="{half:g}" r="{half:g}"'
        f' fill="{master.background}"/>\n'
        f"{master.glyph(stroke_for(pixels, master))}\n"
        f"</svg>\n"
    )


def squircle_svg(master, pixels):
    canvas = 1024.0
    side = canvas * SQUIRCLE_FILL
    inset = (canvas - side) / 2
    scale = side / master.span
    path = squircle(side, side * SQUIRCLE_RADIUS, SQUIRCLE_SMOOTHING)
    glyph = master.glyph(stroke_for(pixels * SQUIRCLE_FILL, master))
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{canvas:g}"'
        f' height="{canvas:g}" viewBox="0 0 {canvas:g} {canvas:g}">\n'
        f'  <g transform="translate({inset:g} {inset:g})">\n'
        f'    <path d="{path}" fill="{master.background}"/>\n'
        f'    <g transform="scale({scale:g})">\n'
        f"{glyph}\n"
        f"    </g>\n"
        f"  </g>\n"
        f"</svg>\n"
    )


def readme_svg(master):
    path = squircle(master.span, master.span * SQUIRCLE_RADIUS, SQUIRCLE_SMOOTHING)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{master.span:g}"'
        f' height="{master.span:g}" viewBox="0 0 {master.span:g} {master.span:g}">\n'
        f'  <path d="{path}" fill="{master.background}"/>\n'
        f"{master.glyph(master.stroke)}\n"
        f"</svg>\n"
    )


def template_svg(master):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{master.span:g}"'
        f' height="{master.span:g}" viewBox="0 0 {master.span:g} {master.span:g}">\n'
        f"{master.glyph(max(TRAY_STROKE, master.stroke), monochrome='#000000')}\n"
        f"</svg>\n"
    )


def rounded_svg(master, pixels):
    radius = master.span * WINDOWS_RADIUS
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{master.span:g}"'
        f' height="{master.span:g}" viewBox="0 0 {master.span:g} {master.span:g}">\n'
        f'  <rect width="{master.span:g}" height="{master.span:g}"'
        f' rx="{radius:g}" ry="{radius:g}" fill="{master.background}"/>\n'
        f"{master.glyph(stroke_for(pixels, master))}\n"
        f"</svg>\n"
    )


def layer_svg(master):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{ICON_CANVAS}"'
        f' height="{ICON_CANVAS}" viewBox="0 0 {master.span:g} {master.span:g}">\n'
        f"{master.glyph(master.stroke)}\n"
        f"</svg>\n"
    )


def srgb(color):
    hex_color = NAMED_COLORS.get(color, color).lstrip("#")
    if not re.fullmatch(r"[0-9a-fA-F]{6}", hex_color):
        sys.exit(f"icons: unsupported color {color!r}")
    channels = ",".join(
        f"{int(hex_color[i:i + 2], 16) / 255:.5f}" for i in (0, 2, 4)
    )
    return f"srgb:{channels},1.00000"


def write_icon_bundle(master, path):
    background = {"solid": srgb(master.background)}
    manifest = {
        "fill": background,
        "groups": [
            {
                "layers": [
                    {
                        "image-name": "glyph.svg",
                        "name": "glyph",
                        "fill-specializations": [
                            {"appearance": appearance, "value": background}
                            for appearance in ("dark", "tinted")
                        ],
                    }
                ],
                "shadow": {"kind": "neutral", "opacity": 0.5},
                "translucency": {"enabled": True, "value": 0.5},
            }
        ],
        "supported-platforms": {"squares": ["macOS"]},
    }
    files = {
        path / "icon.json": json.dumps(manifest, indent=2) + "\n",
        path / "Assets" / "glyph.svg": layer_svg(master),
    }
    if all(
        file.exists() and file.read_text(encoding="utf-8") == text
        for file, text in files.items()
    ):
        return False

    shutil.rmtree(path, ignore_errors=True)
    (path / "Assets").mkdir(parents=True)
    for file, text in files.items():
        file.write_text(text, encoding="utf-8")
    return True


def compile_icon_bundle(bundle, workdir, target):
    out = workdir / "actool"
    out.mkdir()
    subprocess.run(
        [
            "xcrun", "actool", str(bundle),
            "--compile", str(out),
            "--app-icon", bundle.stem,
            "--include-all-app-icons",
            "--platform", "macosx",
            "--minimum-deployment-target", "11.0",
            "--output-partial-info-plist", str(out / "partial.plist"),
            "--errors", "--warnings",
            "--output-format", "human-readable-text",
        ],
        check=True,
        stdout=subprocess.DEVNULL,
    )
    shutil.copyfile(out / "Assets.car", target)


def parse_hex_rgba(color):
    hex_color = NAMED_COLORS.get(color, color).lstrip("#")
    r = int(hex_color[0:2], 16)
    g = int(hex_color[2:4], 16)
    b = int(hex_color[4:6], 16)
    return (r, g, b, 255)


def rasterize_pillow(master, pixels, shape, logical_px, monochrome=None):
    from PIL import Image, ImageDraw

    ss = 4
    w = pixels * ss
    img = Image.new("RGBA", (w, w), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    bg = parse_hex_rgba(master.background)
    inset = 0.0
    if shape == "circle":
        draw.ellipse((0, 0, w - 1, w - 1), fill=bg)
    elif shape == "rounded":
        r = int(w * WINDOWS_RADIUS)
        draw.rounded_rectangle((0, 0, w - 1, w - 1), radius=r, fill=bg)
    elif shape == "squircle":
        inset = (1.0 - SQUIRCLE_FILL) / 2.0 * w
        side = w * SQUIRCLE_FILL
        r = int(side * 0.23)
        draw.rounded_rectangle((inset, inset, inset + side - 1, inset + side - 1), radius=r, fill=bg)

    scale = (w - 2 * inset) / master.span
    sw = stroke_for(logical_px, master) * scale
    if shape == "tray":
        sw = max(TRAY_STROKE, master.stroke) * scale

    for x, y0, y1, color in master.bars:
        cx = inset + x * scale
        cy0 = inset + y0 * scale
        cy1 = inset + y1 * scale
        half_w = sw / 2.0
        col = parse_hex_rgba(monochrome or color)
        draw.rounded_rectangle(
            (cx - half_w, cy0 - half_w, cx + half_w, cy1 + half_w),
            radius=half_w,
            fill=col,
        )

    out = img.resize((pixels, pixels), Image.Resampling.LANCZOS)
    buf = BytesIO()
    out.save(buf, format="PNG")
    return buf.getvalue()


def rasterize(svg_text, pixels, workdir, name, master=None, shape="rounded", logical_px=None, monochrome=None):
    if shutil.which("rsvg-convert"):
        source = workdir / f"{name}.svg"
        target = workdir / f"{name}.png"
        source.write_text(svg_text, encoding="utf-8")
        subprocess.run(
            [
                "rsvg-convert",
                "--width", str(pixels),
                "--height", str(pixels),
                "--keep-aspect-ratio",
                "--background-color", "none",
                "--output", str(target),
                str(source),
            ],
            check=True,
        )
        return target.read_bytes()
    return rasterize_pillow(master, pixels, shape, logical_px or pixels, monochrome=monochrome)


def write_ico(entries, path):
    header = struct.pack("<HHH", 0, 1, len(entries))
    offset = len(header) + 16 * len(entries)
    directory = b""
    payload = b""
    for pixels, blob in entries:
        directory += struct.pack(
            "<BBBBHHII",
            0 if pixels >= 256 else pixels,
            0 if pixels >= 256 else pixels,
            0,
            0,
            1,
            32,
            len(blob),
            offset,
        )
        payload += blob
        offset += len(blob)
    path.write_bytes(header + directory + payload)


def write_icns(entries, path):
    body = b""
    for kind, blob in entries:
        body += kind.encode("ascii") + struct.pack(">I", len(blob) + 8) + blob
    path.write_bytes(b"icns" + struct.pack(">I", len(body) + 8) + body)


def main():
    master = Master(MASTER)
    assets = ROOT / "assets"

    with tempfile.TemporaryDirectory() as tmp:
        workdir = Path(tmp)

        scalable = assets / "linux" / "swara.svg"
        scalable.parent.mkdir(parents=True, exist_ok=True)
        scalable.write_text(round_svg(master, 512), encoding="utf-8")

        (ROOT / ".github" / "readme-icon.svg").write_text(
            readme_svg(master), encoding="utf-8"
        )
        (assets / "macos").mkdir(parents=True, exist_ok=True)
        (assets / "macos" / "swara.svg").write_text(readme_svg(master), encoding="utf-8")
        (assets / "windows").mkdir(parents=True, exist_ok=True)
        (assets / "windows" / "swara.svg").write_text(
            rounded_svg(master, 512), encoding="utf-8"
        )

        for pixels in LINUX_SIZES:
            blob = rasterize(
                round_svg(master, pixels),
                pixels,
                workdir,
                f"l{pixels}",
                master=master,
                shape="circle",
                logical_px=pixels,
            )
            target = (
                assets
                / "linux"
                / "icons"
                / "hicolor"
                / f"{pixels}x{pixels}"
                / "apps"
                / "swara.png"
            )
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(blob)

        icns = []
        for kind, points, scale in ICNS_TYPES:
            blob = rasterize(
                squircle_svg(master, points),
                points * scale,
                workdir,
                kind,
                master=master,
                shape="squircle",
                logical_px=points * SQUIRCLE_FILL,
            )
            icns.append((kind, blob))
        write_icns(icns, assets / "macos" / "swara.icns")

        ico = [
            (
                pixels,
                rasterize(
                    rounded_svg(master, pixels),
                    pixels,
                    workdir,
                    f"w{pixels}",
                    master=master,
                    shape="rounded",
                    logical_px=pixels,
                ),
            )
            for pixels in WINDOWS_SIZES
        ]
        windows = assets / "windows"
        windows.mkdir(parents=True, exist_ok=True)
        write_ico(ico, windows / "swara.ico")

        tray = assets / "tray"
        tray.mkdir(parents=True, exist_ok=True)
        for pixels in TRAY_SIZES:
            blob = rasterize(
                template_svg(master),
                pixels,
                workdir,
                f"t{pixels}",
                master=master,
                shape="tray",
                logical_px=pixels,
                monochrome="#000000",
            )
            (tray / f"template-{pixels}.png").write_bytes(blob)

        bundle = assets / "macos" / "swara.icon"
        write_icon_bundle(master, bundle)
        car = assets / "macos" / "Assets.car"
        compiled = False
        if sys.platform == "darwin" and shutil.which("xcrun"):
            car.unlink(missing_ok=True)
            compile_icon_bundle(bundle, workdir, car)
            compiled = True

    print(
        f"icons: {len(LINUX_SIZES)} linux png, 1 linux svg, 1 icns, 1 ico,"
        f" {len(TRAY_SIZES)} tray png, 1 readme svg, 1 macos svg, 1 windows svg"
        f"{', 1 icon bundle, 1 car' if compiled else ''}"
    )


if __name__ == "__main__":
    main()
