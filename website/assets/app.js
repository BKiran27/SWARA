(() => {
  const REPO = 'BKiran27/SWARA';
  const API_REPO = `https://api.github.com/repos/${REPO}`;
  const API_RELEASES = `${API_REPO}/releases?per_page=10`;
  const RELEASES_URL = `https://github.com/${REPO}/releases`;

  const SCHEMES = [
    { id: 'adaptive', label: 'Adaptive', hint: 'from the cover', a: '#a78bfa', b: '#36dcc0' },
    { id: 'dark', label: 'Dark', a: '#111113', b: '#f5f5f5' },
    { id: 'light', label: 'Light', a: '#ffffff', b: '#171717' },
    { id: 'catppuccin-latte', label: 'Catppuccin Latte', a: '#eff1f5', b: '#8839ef' },
    { id: 'catppuccin-frappe', label: 'Catppuccin Frappé', a: '#303446', b: '#ca9ee6' },
    { id: 'catppuccin-macchiato', label: 'Catppuccin Macchiato', a: '#24273a', b: '#c6a0f6' },
    { id: 'catppuccin-mocha', label: 'Catppuccin Mocha', a: '#1e1e2e', b: '#cba6f7' },
    { id: 'dracula', label: 'Dracula', a: '#282a36', b: '#bd93f9' },
    { id: 'gruvbox-dark', label: 'Gruvbox Dark', a: '#282828', b: '#fe8019' },
    { id: 'gruvbox-dark-hard', label: 'Gruvbox Dark Hard', a: '#1d2021', b: '#fabd2f' },
    { id: 'gruvbox-light', label: 'Gruvbox Light', a: '#fbf1c7', b: '#af3a03' },
    { id: 'gruvbox-light-hard', label: 'Gruvbox Light Hard', a: '#f9f5d7', b: '#d65d0e' },
    { id: 'nord', label: 'Nord', a: '#2e3440', b: '#88c0d0' },
    { id: 'rose-pine', label: 'Rosé Pine', a: '#191724', b: '#c4a7e7' },
    { id: 'rose-pine-moon', label: 'Rosé Pine Moon', a: '#232136', b: '#c4a7e7' },
    { id: 'rose-pine-dawn', label: 'Rosé Pine Dawn', a: '#faf4ed', b: '#907aa9' },
    { id: 'solarized-dark', label: 'Solarized Dark', a: '#002b36', b: '#2aa198' },
    { id: 'solarized-light', label: 'Solarized Light', a: '#fdf6e3', b: '#268bd2' },
  ];

  // Apply persisted colour scheme immediately
  let savedScheme = 'adaptive';
  try {
    savedScheme = localStorage.getItem('swara-scheme') || 'adaptive';
  } catch {}
  document.documentElement.setAttribute('data-scheme', savedScheme);

  function setScheme(id) {
    document.documentElement.setAttribute('data-scheme', id);
    try { localStorage.setItem('swara-scheme', id); } catch {}
    document.querySelectorAll('.scheme-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.schemeId === id);
    });
  }
  window.swaraSetScheme = setScheme;

  // Toast helper
  let toastEl = document.querySelector('.toast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);
  }
  let toastTimer;
  window.swaraToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2300);
  };

  // Build Colour Scheme Popover
  const schemeBtn = document.querySelector('[data-scheme-toggle]');
  const schemePop = document.querySelector('[data-scheme-popover]');
  if (schemeBtn && schemePop) {
    schemePop.innerHTML = SCHEMES.map((s) => `
      <button type="button" class="scheme-option ${s.id === savedScheme ? 'active' : ''}" data-scheme-id="${s.id}">
        <span class="scheme-left">
          <span class="scheme-swatch" style="background:linear-gradient(135deg, ${s.a} 50%, ${s.b} 50%);"></span>
          <span>${s.label}</span>
        </span>
        ${s.hint ? `<span class="scheme-hint">${s.hint}</span>` : ''}
      </button>
    `).join('');

    schemeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = schemePop.classList.toggle('open');
      schemeBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    schemePop.addEventListener('click', (e) => {
      const opt = e.target.closest('.scheme-option');
      if (!opt) return;
      setScheme(opt.dataset.schemeId);
      schemePop.classList.remove('open');
      schemeBtn.setAttribute('aria-expanded', 'false');
      window.swaraToast(`Theme: ${opt.querySelector('.scheme-left span:last-child').textContent}`);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-scheme-popover]') && !e.target.closest('[data-scheme-toggle]')) {
        schemePop.classList.remove('open');
        schemeBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile Menu Drawer & Scrim
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const mobileScrim = document.querySelector('[data-mobile-scrim]');
  function setMobileMenu(open) {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.classList.toggle('open', open);
    mobileScrim?.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.innerHTML = open
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => setMobileMenu(!mobileMenu.classList.contains('open')));
    mobileScrim?.addEventListener('click', () => setMobileMenu(false));
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMobileMenu(false);
    });
  }

  // Global copy & FAQ clicks & Ctrl+K search focus
  document.addEventListener('click', (e) => {
    const copyEl = e.target.closest('[data-copy]');
    if (copyEl && navigator.clipboard) {
      const val = copyEl.getAttribute('data-copy');
      navigator.clipboard.writeText(val).then(() => window.swaraToast(`Copied: ${val}`));
    }
    const faqBtn = e.target.closest('.faq-btn');
    if (faqBtn) faqBtn.closest('.faq-item')?.classList.toggle('open');
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      const searchInput = document.querySelector('[data-page-search]');
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    }
  });

  // Search filters (Themes / Docs / FAQ)
  const searchInput = document.querySelector('[data-page-search]');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      const items = document.querySelectorAll('[data-filter-item]');
      let shown = 0;
      items.forEach((el) => {
        const hay = (el.getAttribute('data-filter-text') || el.textContent || '').toLowerCase();
        const match = !q || hay.includes(q);
        el.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      const container = items[0]?.closest('main') || document.body;
      let empty = container.querySelector('[data-search-empty]');
      if (!shown && q) {
        if (!empty) {
          empty = document.createElement('div');
          empty.setAttribute('data-search-empty', 'true');
          empty.className = 'wire';
          empty.style.marginTop = '12px';
          empty.innerHTML = '<div class="wire-row"><span style="color:var(--muted-fg);font-size:13.5px;">No matching topics or presets found for your search.</span></div>';
          (items[items.length - 1]?.parentElement || container).appendChild(empty);
        }
        empty.style.display = '';
      } else if (empty) {
        empty.style.display = 'none';
      }
    });
  }

  // IntersectionObserver for Providers strip
  const provItems = document.querySelectorAll('.provider-item');
  if (provItems.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      provItems.forEach((el) => io.observe(el));
    } else {
      provItems.forEach((el) => el.classList.add('visible'));
    }
  }

  // Mobile/Tablet Gallery Carousel
  const galTrack = document.querySelector('[data-gallery-track]');
  const galDots = document.querySelectorAll('[data-gallery-dot]');
  const galPrev = document.querySelector('[data-gallery-prev]');
  const galNext = document.querySelector('[data-gallery-next]');
  if (galTrack && galDots.length) {
    let galIdx = 0;
    const goGal = (idx) => {
      galIdx = (idx + galDots.length) % galDots.length;
      galTrack.scrollTo({ left: galTrack.clientWidth * galIdx, behavior: 'smooth' });
      galDots.forEach((d, i) => d.classList.toggle('active', i === galIdx));
    };
    galDots.forEach((d, i) => d.addEventListener('click', () => goGal(i)));
    galPrev?.addEventListener('click', () => goGal(galIdx - 1));
    galNext?.addEventListener('click', () => goGal(galIdx + 1));
    galTrack.addEventListener('scroll', () => {
      if (!galTrack.clientWidth) return;
      const nearest = Math.round(galTrack.scrollLeft / galTrack.clientWidth);
      galIdx = nearest;
      galDots.forEach((d, i) => d.classList.toggle('active', i === nearest));
    });
  }

  // =========================
  // GitHub Stars + Releases
  // =========================
  async function loadRepoMeta() {
    const countEls = document.querySelectorAll('[data-gh-stars]');
    if (!countEls.length) return;
    try {
      const cached = sessionStorage.getItem('swara-gh-stars');
      if (cached) {
        countEls.forEach((el) => (el.textContent = cached));
        return;
      }
      const res = await fetch(API_REPO, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      const data = await res.json();
      const stars = typeof data.stargazers_count === 'number'
        ? (data.stargazers_count >= 1000 ? `${(data.stargazers_count / 1000).toFixed(1)}k` : String(data.stargazers_count))
        : 'Source';
      sessionStorage.setItem('swara-gh-stars', stars);
      countEls.forEach((el) => (el.textContent = stars));
    } catch {
      countEls.forEach((el) => (el.textContent = '★'));
    }
  }

  function detectOS() {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('win')) return 'windows';
    if (ua.includes('mac')) return 'macos';
    if (ua.includes('linux')) return 'linux';
    return 'windows';
  }

  function fmtMB(bytes) {
    if (!bytes || bytes <= 0) return '—';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function cleanDigest(asset) {
    return asset?.digest ? String(asset.digest).replace(/^sha256:/i, '') : '';
  }

  function classifyAsset(name) {
    const n = name.toLowerCase();
    if (n.endsWith('.sha256') || n.endsWith('.zsync') || n === 'sha256sums' || n.endsWith('.tar.gz')) return null;
    if (n.includes('setup') && n.endsWith('.exe')) {
      const arm = n.includes('arm64');
      return { os: 'windows', kind: arm ? 'win-arm-setup' : 'win-x64-setup', arch: arm ? 'ARM64' : 'x64 (64-bit)', label: arm ? 'Windows ARM64 Installer' : 'Windows x64 Installer', desc: 'Recommended standard installer (.exe)', priority: arm ? 2 : 1 };
    }
    if (n.endsWith('.exe')) {
      const arm = n.includes('aarch64') || n.includes('arm64');
      return { os: 'windows', kind: arm ? 'win-arm-portable' : 'win-x64-portable', arch: arm ? 'ARM64' : 'x64 (64-bit)', label: arm ? 'Windows ARM64 Portable' : 'Windows x64 Portable', desc: 'Standalone executable — no install required', priority: arm ? 4 : 3 };
    }
    if (n.endsWith('.dmg')) {
      return { os: 'macos', kind: 'macos-dmg', arch: 'Universal', label: 'macOS Disk Image (.dmg)', desc: 'Drag SWARA.app into Applications', priority: 1 };
    }
    if (n.endsWith('.appimage')) {
      const arm = n.includes('aarch64');
      return { os: 'linux', kind: arm ? 'linux-appimage-arm' : 'linux-appimage-x64', arch: arm ? 'aarch64' : 'x86_64', label: `Linux AppImage (${arm ? 'ARM64' : 'x64'})`, desc: 'Portable bundle — chmod +x and run', priority: arm ? 2 : 1 };
    }
    if (n.endsWith('.flatpak')) {
      const arm = n.includes('aarch64');
      return { os: 'linux', kind: arm ? 'linux-flatpak-arm' : 'linux-flatpak-x64', arch: arm ? 'aarch64' : 'x86_64', label: `Linux Flatpak (${arm ? 'ARM64' : 'x64'})`, desc: 'Sandboxed Flatpak bundle', priority: arm ? 4 : 3 };
    }
    if (n.includes('linux-gnu')) {
      const arm = n.includes('aarch64');
      return { os: 'linux', kind: arm ? 'linux-bin-arm' : 'linux-bin-x64', arch: arm ? 'aarch64' : 'x86_64', label: `Linux Binary (${arm ? 'ARM64' : 'x64'})`, desc: 'Raw ELF executable', priority: arm ? 6 : 5 };
    }
    return null;
  }

  function renderOSSection(os, release) {
    const badge = document.querySelector('[data-dl-badge]');
    const heading = document.querySelector('[data-dl-heading]');
    const meta = document.querySelector('[data-dl-meta]');
    const primaryBtn = document.querySelector('[data-dl-primary]');
    const secLink = document.querySelector('[data-dl-secondary]');
    const optionsEl = document.querySelector('[data-dl-options]');
    if (!heading || !optionsEl) return;

    const assets = (release?.assets || []).map((a) => ({ ...a, meta: classifyAsset(a.name) })).filter((a) => a.meta);
    const byKind = Object.fromEntries(assets.map((a) => [a.meta.kind, a]));
    const sums = release?.assets?.find((a) => a.name === 'SHA256SUMS');
    const ver = release?.tag_name || 'v0.53.0-beta.2';

    const icons = {
      windows: '<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="M3 4.5 11.2 3.3v8.1H3V4.5Zm9.4-1.4L21 2v9.4h-8.6V3.1ZM3 12.6h8.2v8.1L3 19.5v-6.9Zm9.4 0H21V22l-8.6-1.3v-8.1Z"/></svg>',
      macos: '<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 12.63c-.02-2.25 1.84-3.34 1.92-3.39-1.05-1.53-2.68-1.74-3.25-1.76-1.37-.14-2.69.81-3.39.81-.7 0-1.78-.79-2.93-.77-1.5.02-2.9.88-3.67 2.22-1.58 2.74-.4 6.79 1.12 9 .75 1.08 1.64 2.29 2.81 2.25 1.13-.05 1.56-.73 2.93-.73s1.75.73 2.94.71c1.22-.02 1.99-1.1 2.73-2.19.86-1.26 1.22-2.48 1.24-2.54-.03-.01-2.38-.92-2.45-3.61ZM14.12 6.02c.62-.76 1.04-1.8.93-2.85-.89.04-1.98.6-2.62 1.35-.57.66-1.07 1.72-.94 2.75.99.08 2.01-.5 2.63-1.25Z"/></svg>',
      linux: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M6.5 20c0-3.5 2.4-6 5.5-6s5.5 2.5 5.5 6"/><path d="M9 19h6"/></svg>',
    };
    badge.innerHTML = icons[os];

    const dlSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16"/></svg>';
    const copySvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const extSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8"/></svg>';

    if (os === 'windows') {
      const setup = byKind['win-x64-setup'];
      const armSetup = byKind['win-arm-setup'];
      const port = byKind['win-x64-portable'];
      heading.textContent = 'SWARA for Windows';
      meta.textContent = `x64 · ${ver}${setup ? ` · ${fmtMB(setup.size)}` : ''}`;
      primaryBtn.innerHTML = `${dlSvg}<span>Download for Windows</span>`;
      primaryBtn.href = setup ? setup.browser_download_url : RELEASES_URL;
      secLink.textContent = armSetup ? `ARM64 installer (${fmtMB(armSetup.size)})` : 'All Windows builds';
      secLink.href = armSetup ? armSetup.browser_download_url : 'downloads/';
      secLink.style.display = '';

      optionsEl.innerHTML = `
        <div class="wire-row">
          <span class="wire-row-label">Portable (.exe)</span>
          <a class="icon-circle" title="Download Portable x64" href="${port ? port.browser_download_url : 'downloads/'}">${dlSvg}</a>
        </div>
        <div class="wire-row">
          <span class="wire-row-label">Verify SHA-256</span>
          <span class="wire-cmd">
            <code>Get-FileHash .\\SWARA-Setup.exe -Algorithm SHA256</code>
            <button type="button" class="icon-circle" style="width:24px;height:24px;border:none;" data-copy="Get-FileHash .\\SWARA-Setup.exe -Algorithm SHA256" aria-label="Copy PowerShell verification command">${copySvg}</button>
          </span>
        </div>
        <div class="wire-row">
          <span class="wire-row-label">All installers &amp; checksums</span>
          <a class="icon-circle" title="Open Downloads page" href="${sums ? sums.browser_download_url : 'downloads/'}">${extSvg}</a>
        </div>
      `;
    } else if (os === 'macos') {
      const dmg = byKind['macos-dmg'];
      heading.textContent = 'SWARA for macOS';
      meta.textContent = `Universal (Apple Silicon + Intel) · ${ver}${dmg ? ` · ${fmtMB(dmg.size)}` : ''}`;
      primaryBtn.innerHTML = `${dlSvg}<span>Download for macOS</span>`;
      primaryBtn.href = dmg ? dmg.browser_download_url : RELEASES_URL;
      secLink.textContent = 'Gatekeeper setup note';
      secLink.href = 'faq/#macos-damaged';
      secLink.style.display = '';

      optionsEl.innerHTML = `
        <div class="wire-row">
          <span class="wire-row-label">Remove quarantine flag</span>
          <span class="wire-cmd">
            <code>xattr -cr /Applications/SWARA.app</code>
            <button type="button" class="icon-circle" style="width:24px;height:24px;border:none;" data-copy="xattr -cr /Applications/SWARA.app" aria-label="Copy macOS command">${copySvg}</button>
          </span>
        </div>
        <div class="wire-row">
          <span class="wire-row-label">SHA256SUMS manifest</span>
          <a class="icon-circle" title="Open SHA256SUMS" href="${sums ? sums.browser_download_url : 'downloads/'}">${extSvg}</a>
        </div>
      `;
    } else {
      const appX64 = byKind['linux-appimage-x64'];
      const appArm = byKind['linux-appimage-arm'];
      const fpX64 = byKind['linux-flatpak-x64'];
      const fpArm = byKind['linux-flatpak-arm'];
      heading.textContent = 'SWARA for Linux';
      meta.textContent = `x86_64 & aarch64 · ${ver}${appX64 ? ` · ${fmtMB(appX64.size)}` : ''}`;
      primaryBtn.innerHTML = `${dlSvg}<span>Download AppImage (x64)</span>`;
      primaryBtn.href = appX64 ? appX64.browser_download_url : RELEASES_URL;
      secLink.textContent = fpX64 ? `Flatpak bundle (${fmtMB(fpX64.size)})` : 'Linux packaging docs';
      secLink.href = fpX64 ? fpX64.browser_download_url : 'downloads/';
      secLink.style.display = '';

      optionsEl.innerHTML = `
        <div class="wire-row">
          <span class="wire-row-label">AppImage</span>
          <div class="chip-row">
            <a class="chip-btn" href="${appX64 ? appX64.browser_download_url : RELEASES_URL}">64-bit ${dlSvg}</a>
            <a class="chip-btn" href="${appArm ? appArm.browser_download_url : RELEASES_URL}">ARM ${dlSvg}</a>
          </div>
        </div>
        <div class="wire-row">
          <span class="wire-row-label">Flatpak</span>
          <div class="chip-row">
            <a class="chip-btn" href="${fpX64 ? fpX64.browser_download_url : RELEASES_URL}">64-bit ${dlSvg}</a>
            <a class="chip-btn" href="${fpArm ? fpArm.browser_download_url : RELEASES_URL}">ARM ${dlSvg}</a>
          </div>
        </div>
        <div class="wire-row">
          <span class="wire-row-label">Run from source (Nix / Cargo)</span>
          <span class="wire-cmd">
            <code>nix run github:BKiran27/SWARA</code>
            <button type="button" class="icon-circle" style="width:24px;height:24px;border:none;" data-copy="nix run github:BKiran27/SWARA" aria-label="Copy Nix command">${copySvg}</button>
          </span>
        </div>
      `;
    }
  }

  async function initReleases() {
    let release = null;
    let releases = [];
    try {
      const res = await fetch(API_RELEASES, { headers: { Accept: 'application/vnd.github+json' } });
      if (res.ok) {
        releases = await res.json();
        release = releases.find((r) => !r.draft && r.assets?.length) || releases[0] || null;
      }
    } catch {}

    // Update Hero version badge
    const verEl = document.querySelector('[data-hero-version]');
    if (verEl && release?.tag_name) verEl.textContent = release.tag_name;

    // Bind segmented OS switcher on Home
    const osTabs = document.querySelectorAll('[data-os-tab]');
    if (osTabs.length) {
      let currentOS = detectOS();
      osTabs.forEach((t) => {
        t.classList.toggle('active', t.dataset.osTab === currentOS);
        t.addEventListener('click', () => {
          currentOS = t.dataset.osTab;
          osTabs.forEach((b) => b.classList.toggle('active', b.dataset.osTab === currentOS));
          renderOSSection(currentOS, release);
        });
      });
      renderOSSection(currentOS, release);
    }

    // Populate /downloads/ page
    const dlRoot = document.querySelector('[data-downloads-root]');
    if (dlRoot) {
      if (!release) {
        dlRoot.innerHTML = `<div class="wire"><div class="wire-row"><span class="wire-row-label">Open GitHub Releases directly</span><a class="pill-btn pill-btn-primary" href="${RELEASES_URL}" target="_blank" rel="noopener">View Releases</a></div></div>`;
      } else {
        const os = detectOS();
        const assets = (release.assets || []).map((a) => ({ ...a, info: classifyAsset(a.name) })).filter((a) => a.info);
        const rec = assets.find((a) => a.info.os === os && a.info.priority === 1) || assets[0];
        const groups = { windows: [], macos: [], linux: [] };
        assets.forEach((a) => groups[a.info.os]?.push(a));
        const renderGroup = (title, items) => {
          if (!items.length) return '';
          return `
            <div style="margin-top:24px;">
              <h3 style="margin:0 0 12px;font-size:16px;font-weight:600;">${title}</h3>
              <div class="wire">
                ${items.sort((a, b) => a.info.priority - b.info.priority).map((item) => {
                  const sha = cleanDigest(item);
                  return `
                    <div class="wire-row">
                      <div>
                        <div class="wire-row-label">${item.info.label}</div>
                        <div style="font-size:12.5px;color:var(--muted-fg);margin-top:2px;">${item.info.arch} · ${fmtMB(item.size)} · <code>${item.name}</code></div>
                      </div>
                      <div class="chip-row">
                        ${sha ? `<button type="button" class="chip-btn" data-copy="${sha}">Copy SHA-256</button>` : ''}
                        <a class="pill-btn pill-btn-primary" style="height:32px;padding:0 14px;font-size:12.5px;" href="${item.browser_download_url}">Download</a>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </div>`;
        };
        dlRoot.innerHTML = `
          <div class="wire">
            <div class="wire-row" style="padding:22px 24px;">
              <div>
                <div style="font-family:var(--font-mono);font-size:12.5px;color:var(--muted-fg);">${release.tag_name} · Released ${new Date(release.published_at).toLocaleDateString()}</div>
                <h2 style="margin:6px 0 4px;font-size:24px;letter-spacing:-0.03em;">Recommended for your system</h2>
                ${rec ? `<div style="font-size:13.5px;color:var(--muted-fg);">${rec.info.label} · ${fmtMB(rec.size)}</div>` : ''}
              </div>
              <div class="chip-row">
                ${rec ? `<a class="dl-primary-btn" style="height:44px;padding:0 22px;font-size:14px;" href="${rec.browser_download_url}">Download ${rec.name}</a>` : ''}
              </div>
            </div>
          </div>
          ${renderGroup('Windows', groups.windows)}
          ${renderGroup('macOS', groups.macos)}
          ${renderGroup('Linux', groups.linux)}
        `;
      }
    }

    // Populate /changelog/ page
    const clRoot = document.querySelector('[data-live-releases]');
    if (clRoot) {
      if (!releases.length) {
        clRoot.innerHTML = `<div class="cl-row"><div class="cl-rail">GitHub Releases</div><div class="cl-body"><a href="${RELEASES_URL}" target="_blank" rel="noopener" style="text-decoration:underline;">View tagged releases on GitHub</a></div></div>`;
      } else {
        clRoot.innerHTML = releases.map((r) => `
          <article class="cl-row">
            <div class="cl-rail">
              <a href="${r.html_url}" target="_blank" rel="noopener"><strong>${r.tag_name}</strong></a>
              <small>${new Date(r.published_at).toLocaleDateString()} · ${r.assets?.length || 0} assets</small>
            </div>
            <div class="cl-body">
              <strong style="font-size:16px;">${r.name || r.tag_name}</strong>
              <p style="color:var(--muted-fg);font-size:13.5px;margin:8px 0 10px;">Official build with Windows x64/ARM64 installers, portable builds, macOS DMG, Linux AppImage/Flatpak, and verified <code>SHA256SUMS</code>.</p>
              <a class="chip-btn" href="${r.html_url}" target="_blank" rel="noopener">Inspect Release Notes &amp; Assets</a>
            </div>
          </article>
        `).join('');
      }
    }
  }

  // =========================
  // Interactive 3-Pane AppMock
  // =========================
  const TRACKS = [
    {
      id: 0,
      title: 'Obsidian Prelude',
      artist: 'SWARA Studio',
      album: 'Quiet Hours',
      date: 'Dec 11, 2026',
      dur: 192,
      a: '#a78bfa',
      b: '#36dcc0',
      glow: 'rgba(167, 139, 250, 0.24)',
      notes: [261.63, 329.63, 392.00, 493.88, 523.25],
      lyrics: [
        [0, 'Silence settles over the studio canvas'],
        [4, 'Five frequencies lock into obsidian glass'],
        [9, 'Adaptive light ripples from the album artwork'],
        [15, 'Native DSP shapes every warm harmonic'],
        [22, 'Every sound inside one unified universe'],
      ],
    },
    {
      id: 1,
      title: 'Clair de Lune, L. 75',
      artist: 'Claude Debussy',
      album: 'Suite bergamasque',
      date: 'Dec 9, 2026',
      dur: 273,
      a: '#60a5fa',
      b: '#2dd4bf',
      glow: 'rgba(96, 165, 250, 0.24)',
      notes: [277.18, 349.23, 415.30, 523.25, 622.25],
      lyrics: [
        [0, 'Soft moonlight settles across calm strings'],
        [5, 'Warm 24-bit resonance breathes between bars'],
        [11, 'Word-by-word phrasing drifts cleanly on screen'],
        [18, 'Bit-perfect playback without clutter or noise'],
      ],
    },
    {
      id: 2,
      title: 'Gymnopédie No. 1',
      artist: 'Erik Satie',
      album: 'Trois Gymnopédies',
      date: 'Dec 6, 2026',
      dur: 201,
      a: '#f59e0b',
      b: '#ec4899',
      glow: 'rgba(245, 158, 11, 0.22)',
      notes: [293.66, 369.99, 440.00, 554.37, 587.33],
      lyrics: [
        [0, 'Gentle three-four cadence opens the morning'],
        [5, 'Minimalist keys float across amber velvet'],
        [12, 'Queue stays ready across desktop and speakers'],
        [19, 'Pure acoustic tone calibrated through AutoEQ'],
      ],
    },
    {
      id: 3,
      title: 'Loch Lomond (Studio Mix)',
      artist: 'Traditional',
      album: 'Quiet Hours',
      date: 'Dec 3, 2026',
      dur: 198,
      a: '#34d399',
      b: '#38bdf8',
      glow: 'rgba(52, 211, 153, 0.22)',
      notes: [220.00, 277.18, 329.63, 440.00, 493.88],
      lyrics: [
        [0, "By yon bonnie banks and by yon bonnie braes"],
        [5, "Where the sun shines bright on Loch Lomond"],
        [11, "'Twas there that we parted in yon shady glen"],
        [17, "On the steep, steep side o' Ben Lomond"],
      ],
    },
    {
      id: 4,
      title: 'The Four Seasons: Spring',
      artist: 'Antonio Vivaldi',
      album: 'Il cimento dell’armonia',
      date: 'Nov 29, 2026',
      dur: 227,
      a: '#e879f9',
      b: '#fbbf24',
      glow: 'rgba(232, 121, 249, 0.22)',
      notes: [329.63, 415.30, 493.88, 659.25, 493.88],
      lyrics: [
        [0, 'Spring arrives in crisp strings and bright timbre'],
        [6, 'High-resolution transients spark across the room'],
        [12, 'Seamless gapless transition to the next track'],
        [19, 'Custom themes follow every cover nuance'],
      ],
    },
  ];

  function artSVG(t, size = 122) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g-${t.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${t.a}"/>
          <stop offset="100%" stop-color="${t.b}"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="#0d0f16"/>
      <circle cx="88" cy="34" r="54" fill="url(#g-${t.id})" opacity="0.82"/>
      <circle cx="34" cy="86" r="46" fill="${t.b}" opacity="0.45"/>
      <path d="M24 66Q48 34 72 62T110 48" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="16" fill="#090b10" fill-opacity="0.45" stroke="#ffffff" stroke-opacity="0.35"/>
    </svg>`;
  }

  function initAppMock() {
    const frame = document.querySelector('[data-appmock]');
    if (!frame) return;

    let currentIdx = 0;
    let elapsed = 5;
    let isPlaying = false;
    let shuffle = false;
    let repeat = false;
    let rightPanel = 'lyrics';
    let leftView = 'Quiet Hours';
    let liked = new Set([0, 3]);
    let volume = 0.72;
    let muted = false;

    let audioCtx = null;
    let noteTimer = null;
    let tickTimer = null;
    let step = 0;

    function fmtTime(s) {
      const m = Math.floor(s / 60);
      const r = Math.floor(s % 60);
      return `${m}:${String(r).padStart(2, '0')}`;
    }

    function applyCoverTint(t) {
      document.documentElement.style.setProperty('--adaptive-a', t.a);
      document.documentElement.style.setProperty('--adaptive-b', t.b);
      document.documentElement.style.setProperty('--adaptive-glow', t.glow);
    }

    function playAmbientNote() {
      if (!isPlaying || muted || volume <= 0.01) return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const t = TRACKS[currentIdx];
        const freq = t.notes[step % t.notes.length];
        step++;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.055 * volume, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 1.0);
      } catch {}
    }

    function startLoop() {
      clearInterval(tickTimer);
      clearInterval(noteTimer);
      if (!isPlaying) return;
      playAmbientNote();
      noteTimer = setInterval(playAmbientNote, 900);
      tickTimer = setInterval(() => {
        elapsed++;
        const tr = TRACKS[currentIdx];
        if (elapsed >= tr.dur) {
          elapsed = 0;
          if (!repeat) selectTrack((currentIdx + 1) % TRACKS.length, true);
        }
        renderDynamicTimes();
      }, 1000);
    }

    function selectTrack(idx, autoPlay = true) {
      currentIdx = (idx + TRACKS.length) % TRACKS.length;
      elapsed = 0;
      if (autoPlay) isPlaying = true;
      applyCoverTint(TRACKS[currentIdx]);
      renderAll();
      startLoop();
    }

    function togglePlay() {
      isPlaying = !isPlaying;
      renderAll();
      startLoop();
    }

    function renderDynamicTimes() {
      const tr = TRACKS[currentIdx];
      const elCur = frame.querySelector('[data-m-cur]');
      const elDur = frame.querySelector('[data-m-dur]');
      const elScrub = frame.querySelector('[data-m-scrub]');
      if (elCur) elCur.textContent = fmtTime(elapsed);
      if (elDur) elDur.textContent = fmtTime(tr.dur);
      if (elScrub) {
        elScrub.max = tr.dur;
        elScrub.value = elapsed;
      }
      // Sync active lyric line highlight
      let activeLine = 0;
      tr.lyrics.forEach(([sec], i) => {
        if (elapsed >= sec) activeLine = i;
      });
      frame.querySelectorAll('.m-lyric-line').forEach((btn, i) => {
        btn.classList.toggle('active', i === activeLine);
      });
    }

    function renderAll() {
      const tr = TRACKS[currentIdx];
      // Banner artwork & info
      const bannerArt = frame.querySelector('[data-m-banner-art]');
      const sheetKicker = frame.querySelector('[data-m-kicker]');
      const sheetTitle = frame.querySelector('[data-m-title]');
      const mainPlayBtn = frame.querySelector('[data-m-main-play]');
      if (bannerArt) bannerArt.innerHTML = artSVG(tr, 122);
      if (sheetKicker) sheetKicker.textContent = leftView === 'Quiet Hours' ? 'Playlist' : 'Library Collection';
      if (sheetTitle) sheetTitle.textContent = leftView;
      if (mainPlayBtn) {
        mainPlayBtn.innerHTML = isPlaying
          ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>Pause</span>'
          : '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>Play</span>';
      }

      // Track rows
      const listEl = frame.querySelector('[data-m-tracks]');
      if (listEl) {
        listEl.innerHTML = TRACKS.map((t, i) => `
          <div class="m-track-row ${i === currentIdx ? 'playing' : ''}" data-track-idx="${i}">
            <div style="font-size:12px;color:var(--m-dim);font-variant-numeric:tabular-nums;">${i === currentIdx && isPlaying ? '▶' : i + 1}</div>
            <div class="m-track-main">
              <div class="m-track-thumb">${artSVG(t, 34)}</div>
              <div style="min-width:0;flex:1;">
                <div class="m-track-name">${t.title}</div>
                <div class="m-track-artist">${t.artist}</div>
              </div>
              <button type="button" class="m-like-btn ${liked.has(t.id) ? 'liked' : ''}" data-like-idx="${t.id}" aria-label="Favorite track">♥</button>
            </div>
            <div style="font-size:12px;color:var(--m-dim);">${t.date}</div>
            <div style="font-size:12px;color:var(--m-dim);text-align:right;font-variant-numeric:tabular-nums;">${fmtTime(t.dur)}</div>
          </div>
        `).join('');
      }

      // Right Panel (Lyrics / Queue)
      const rightTitle = frame.querySelector('[data-m-right-title]');
      const rightBody = frame.querySelector('[data-m-right-body]');
      if (rightTitle && rightBody) {
        if (rightPanel === 'lyrics') {
          rightTitle.textContent = 'Lyrics';
          rightBody.innerHTML = tr.lyrics.map(([sec, line], idx) => `
            <button type="button" class="m-lyric-line ${idx === 0 ? 'active' : ''}" data-seek-sec="${sec}">${line}</button>
          `).join('');
        } else {
          rightTitle.textContent = 'Queue';
          rightBody.innerHTML = `
            <div style="font-size:11px;color:var(--m-dim);text-transform:uppercase;letter-spacing:0.05em;">Now playing</div>
            <div class="m-queue-item playing" data-track-idx="${currentIdx}">
              <div class="m-pin-art">${artSVG(tr, 34)}</div>
              <div class="m-pin-meta"><div class="m-pin-title">${tr.title}</div><div class="m-pin-sub">${tr.artist}</div></div>
            </div>
            <div style="font-size:11px;color:var(--m-dim);text-transform:uppercase;letter-spacing:0.05em;margin-top:8px;">Up next</div>
            ${TRACKS.filter((_, i) => i !== currentIdx).map((q) => `
              <div class="m-queue-item" data-track-idx="${q.id}">
                <div class="m-pin-art">${artSVG(q, 34)}</div>
                <div class="m-pin-meta"><div class="m-pin-title">${q.title}</div><div class="m-pin-sub">${q.artist}</div></div>
              </div>
            `).join('')}
          `;
        }
      }

      // Bottom player bar
      const nowArt = frame.querySelector('[data-m-now-art]');
      const nowTitle = frame.querySelector('[data-m-now-title]');
      const nowArtist = frame.querySelector('[data-m-now-artist]');
      const barPlayBtn = frame.querySelector('[data-m-bar-play]');
      if (nowArt) nowArt.innerHTML = artSVG(tr, 40);
      if (nowTitle) nowTitle.textContent = tr.title;
      if (nowArtist) nowArtist.textContent = tr.artist;
      if (barPlayBtn) {
        barPlayBtn.innerHTML = isPlaying
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
      }
      frame.querySelector('[data-m-lyrics-tab]')?.classList.toggle('active', rightPanel === 'lyrics');
      frame.querySelector('[data-m-queue-tab]')?.classList.toggle('active', rightPanel === 'queue');
      renderDynamicTimes();
    }

    // Event Delegation inside AppMock
    frame.addEventListener('click', (e) => {
      const likeBtn = e.target.closest('[data-like-idx]');
      if (likeBtn) {
        e.stopPropagation();
        const id = Number(likeBtn.dataset.likeIdx);
        if (liked.has(id)) liked.delete(id);
        else liked.add(id);
        renderAll();
        return;
      }
      const row = e.target.closest('[data-track-idx]');
      if (row) {
        selectTrack(Number(row.dataset.trackIdx), true);
        return;
      }
      const seekLine = e.target.closest('[data-seek-sec]');
      if (seekLine) {
        elapsed = Number(seekLine.dataset.seekSec);
        if (!isPlaying) {
          isPlaying = true;
          startLoop();
        }
        renderDynamicTimes();
        return;
      }
      const navItem = e.target.closest('[data-m-nav]');
      if (navItem) {
        frame.querySelectorAll('[data-m-nav]').forEach((b) => b.classList.remove('active'));
        navItem.classList.add('active');
        leftView = navItem.dataset.mNav;
        renderAll();
        return;
      }
      if (e.target.closest('[data-m-main-play]') || e.target.closest('[data-m-bar-play]')) {
        togglePlay();
      } else if (e.target.closest('[data-m-prev]')) {
        selectTrack(currentIdx - 1, true);
      } else if (e.target.closest('[data-m-next]')) {
        const nextIdx = shuffle ? Math.floor(Math.random() * TRACKS.length) : currentIdx + 1;
        selectTrack(nextIdx, true);
      } else if (e.target.closest('[data-m-shuffle]')) {
        shuffle = !shuffle;
        e.target.closest('[data-m-shuffle]').classList.toggle('active', shuffle);
      } else if (e.target.closest('[data-m-repeat]')) {
        repeat = !repeat;
        e.target.closest('[data-m-repeat]').classList.toggle('active', repeat);
      } else if (e.target.closest('[data-m-lyrics-tab]')) {
        rightPanel = 'lyrics';
        renderAll();
      } else if (e.target.closest('[data-m-queue-tab]')) {
        rightPanel = 'queue';
        renderAll();
      } else if (e.target.closest('[data-m-toggle-left]')) {
        frame.querySelector('.m-workspace')?.classList.toggle('hide-side-left');
      } else if (e.target.closest('[data-m-toggle-right]')) {
        frame.querySelector('.m-workspace')?.classList.toggle('hide-side-right');
      } else if (e.target.closest('[data-m-sessions-btn]')) {
        frame.querySelector('[data-m-sessions-pop]')?.classList.toggle('open');
      }
    });

    const scrubEl = frame.querySelector('[data-m-scrub]');
    scrubEl?.addEventListener('input', () => {
      elapsed = Number(scrubEl.value);
      renderDynamicTimes();
    });

    const volEl = frame.querySelector('[data-m-vol]');
    volEl?.addEventListener('input', () => {
      volume = Number(volEl.value);
      muted = volume <= 0.01;
    });

    frame.querySelector('[data-m-mute]')?.addEventListener('click', () => {
      muted = !muted;
      window.swaraToast(muted ? 'Muted preview audio' : 'Unmuted preview audio');
    });

    applyCoverTint(TRACKS[currentIdx]);
    renderAll();
  }

  // =========================
  // Themes Gallery (/themes/)
  // =========================
  function initThemesGallery() {
    const grid = document.querySelector('[data-themes-root]');
    if (!grid) return;

    const THEME_GALLERY = [
      { name: 'SWARA Obsidian', scheme: 'adaptive', bg: '#090b10', side: '#11151d', accent: '#a78bfa', accent2: '#36dcc0', text: '#ffffff' },
      { name: 'Dark', scheme: 'dark', bg: '#111113', side: '#0b0b0c', accent: '#f5f5f5', accent2: '#a6adbb', text: '#ffffff' },
      { name: 'Light', scheme: 'light', bg: '#ffffff', side: '#f3f3f4', accent: '#171717', accent2: '#6b7280', text: '#171717' },
      { name: 'Catppuccin Mocha', scheme: 'catppuccin-mocha', bg: '#1e1e2e', side: '#181825', accent: '#cba6f7', accent2: '#94e2d5', text: '#cdd6f4' },
      { name: 'Catppuccin Macchiato', scheme: 'catppuccin-macchiato', bg: '#24273a', side: '#1e2030', accent: '#c6a0f6', accent2: '#8bd5ca', text: '#cad3f5' },
      { name: 'Catppuccin Frappé', scheme: 'catppuccin-frappe', bg: '#303446', side: '#292c3c', accent: '#ca9ee6', accent2: '#81c8be', text: '#c6d0f5' },
      { name: 'Catppuccin Latte', scheme: 'catppuccin-latte', bg: '#eff1f5', side: '#e6e9ef', accent: '#8839ef', accent2: '#179299', text: '#4c4f69' },
      { name: 'Dracula', scheme: 'dracula', bg: '#282a36', side: '#21222c', accent: '#bd93f9', accent2: '#50fa7b', text: '#f8f8f2' },
      { name: 'Gruvbox Dark', scheme: 'gruvbox-dark', bg: '#282828', side: '#1d2021', accent: '#fe8019', accent2: '#b8bb26', text: '#ebdbb2' },
      { name: 'Nord', scheme: 'nord', bg: '#2e3440', side: '#272c36', accent: '#88c0d0', accent2: '#81a1c1', text: '#eceff4' },
      { name: 'Rosé Pine', scheme: 'rose-pine', bg: '#191724', side: '#15131f', accent: '#c4a7e7', accent2: '#9ccfd8', text: '#e0def4' },
      { name: 'Solarized Dark', scheme: 'solarized-dark', bg: '#002b36', side: '#00232c', accent: '#2aa198', accent2: '#268bd2', text: '#eee8d5' },
    ];

    grid.innerHTML = THEME_GALLERY.map((t) => `
      <article class="theme-card" data-filter-item data-filter-text="${t.name} ${t.scheme}">
        <div class="theme-mini" style="background:${t.bg};">
          <div style="background:${t.side};border-radius:5px;padding:6px;display:flex;flex-direction:column;gap:5px;">
            <span style="height:4px;width:72%;background:${t.text};opacity:.25;border-radius:9px;"></span>
            <span style="height:4px;width:54%;background:${t.text};opacity:.18;border-radius:9px;"></span>
            <span style="height:4px;width:62%;background:${t.text};opacity:.18;border-radius:9px;"></span>
          </div>
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
            <div style="height:8px;width:45%;background:${t.text};opacity:.28;border-radius:9px;"></div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
              <div style="aspect-ratio:1;border-radius:5px;background:${t.accent};"></div>
              <div style="aspect-ratio:1;border-radius:5px;background:${t.side};"></div>
              <div style="aspect-ratio:1;border-radius:5px;background:${t.side};"></div>
            </div>
            <div style="height:10px;border-radius:9px;background:${t.side};display:flex;align-items:center;padding:0 5px;">
              <span style="width:5px;height:5px;border-radius:99px;background:${t.accent2};"></span>
            </div>
          </div>
        </div>
        <div class="theme-meta">
          <div>
            <div class="theme-name">${t.name}</div>
            <div class="theme-author">Built-in SWARA preset</div>
          </div>
          <div class="theme-dots">
            <i style="background:${t.bg};"></i>
            <i style="background:${t.accent};"></i>
            <i style="background:${t.accent2};"></i>
          </div>
        </div>
        <div class="theme-actions">
          <button type="button" class="pill-btn pill-btn-primary" data-preview-scheme="${t.scheme}">Preview</button>
          <button type="button" class="pill-btn pill-btn-secondary" data-download-theme="${t.scheme}">Download JSON</button>
        </div>
      </article>
    `).join('');

    grid.addEventListener('click', (e) => {
      const prevBtn = e.target.closest('[data-preview-scheme]');
      if (prevBtn) {
        const s = prevBtn.dataset.previewScheme;
        setScheme(s);
        window.swaraToast(`Previewing ${s}`);
      }
      const dlBtn = e.target.closest('[data-download-theme]');
      if (dlBtn) {
        const item = THEME_GALLERY.find((x) => x.scheme === dlBtn.dataset.downloadTheme);
        if (!item) return;
        const blob = new Blob([JSON.stringify(item, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${item.scheme}-swara-theme.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        window.swaraToast(`Exported ${item.scheme}-swara-theme.json`);
      }
    });
  }

  loadRepoMeta();
  initReleases();
  initAppMock();
  initThemesGallery();
})();
