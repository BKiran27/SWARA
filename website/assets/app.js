(() => {
  const REPO = 'BKiran27/SWARA';
  const API_RELEASES = `https://api.github.com/repos/${REPO}/releases`;
  const RELEASES_URL = `https://github.com/${REPO}/releases`;

  // Mobile nav drawer
  const toggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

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
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  // Copy buttons and color swatches
  document.addEventListener('click', (e) => {
    const copyTarget = e.target.closest('[data-copy]');
    if (copyTarget) {
      const text = copyTarget.getAttribute('data-copy');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => window.swaraToast(`Copied: ${text}`));
      }
    }
    const faqBtn = e.target.closest('.faq-btn');
    if (faqBtn) {
      faqBtn.closest('.faq-item')?.classList.toggle('open');
    }
  });

  // Detect client OS
  function detectOS() {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('win')) return 'windows';
    if (ua.includes('mac')) return 'macos';
    if (ua.includes('linux')) return 'linux';
    return 'windows';
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '—';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function classifyAsset(name) {
    const n = name.toLowerCase();
    if (n.endsWith('.sha256') || n === 'sha256sums') return null;
    if (n.includes('setup') && n.endsWith('.exe')) {
      return { os: 'windows', arch: n.includes('arm64') ? 'ARM64' : 'x64', label: 'Windows Installer (.exe)' };
    }
    if (n.endsWith('.exe')) {
      return { os: 'windows', arch: n.includes('aarch64') ? 'ARM64' : 'x64', label: 'Portable Executable (.exe)' };
    }
    if (n.endsWith('.dmg')) {
      return { os: 'macos', arch: 'Universal (Apple Silicon + Intel)', label: 'macOS Disk Image (.dmg)' };
    }
    if (n.endsWith('.appimage')) {
      return { os: 'linux', arch: n.includes('aarch64') ? 'aarch64' : 'x86_64', label: 'Linux AppImage' };
    }
    if (n.endsWith('.flatpak')) {
      return { os: 'linux', arch: n.includes('aarch64') ? 'aarch64' : 'x86_64', label: 'Flatpak Bundle (.flatpak)' };
    }
    if (n.includes('linux-gnu') && !n.includes('.')) {
      return { os: 'linux', arch: n.includes('aarch64') ? 'aarch64' : 'x86_64', label: 'Linux Binary' };
    }
    return null;
  }

  // Interactive Homepage Preview Tabs
  const previewTabs = document.querySelectorAll('[data-preview-tab]');
  const previewPanels = document.querySelectorAll('[data-preview-panel]');
  previewTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-preview-tab');
      previewTabs.forEach((b) => b.classList.toggle('active', b === btn));
      previewPanels.forEach((p) => {
        p.style.display = p.getAttribute('data-preview-panel') === target ? 'block' : 'none';
      });
    });
  });

  // Interactive EQ Presets on Home / Features
  const PRESETS = {
    'Flat': [50, 50, 50, 50, 50, 50, 50, 50, 50, 50],
    'SWARA Studio': [68, 62, 54, 48, 52, 58, 66, 74, 70, 64],
    'Bass Lift': [86, 82, 72, 58, 50, 48, 50, 54, 56, 58],
    'Vocal Clarity': [40, 44, 48, 62, 76, 82, 78, 65, 52, 48]
  };
  const eqPresetSelect = document.querySelector('[data-eq-preset]');
  const eqBars = document.querySelectorAll('[data-eq-bar]');
  if (eqPresetSelect && eqBars.length === 10) {
    const applyEq = (name) => {
      const vals = PRESETS[name] || PRESETS['SWARA Studio'];
      eqBars.forEach((bar, i) => { bar.style.height = `${vals[i]}%`; });
    };
    eqPresetSelect.addEventListener('change', (e) => applyEq(e.target.value));
    applyEq(eqPresetSelect.value);
  }

  // Live GitHub Releases Hydration (Home CTA + Downloads Page + Changelog)
  async function loadReleases() {
    const heroBtn = document.querySelector('[data-hero-download]');
    const heroNote = document.querySelector('[data-release-status]');
    const downloadsRoot = document.querySelector('[data-downloads-root]');
    const changelogRoot = document.querySelector('[data-live-releases]');

    if (!heroBtn && !downloadsRoot && !changelogRoot) return;

    try {
      const res = await fetch(`${API_RELEASES}?per_page=10`, {
        headers: { 'Accept': 'application/vnd.github+json' }
      });
      if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
      const releases = await res.json();

      if (!Array.isArray(releases) || releases.length === 0) {
        if (heroBtn) {
          heroBtn.textContent = 'View Releases & Build Guide';
          heroBtn.setAttribute('href', RELEASES_URL);
        }
        if (heroNote) {
          heroNote.innerHTML = 'No stable GitHub Release tag has been published yet. Pre-release CI artifacts and Windows build instructions are available in <a href="downloads/" style="color:var(--primary);text-decoration:underline;">Downloads</a>.';
        }
        if (downloadsRoot) renderEmptyDownloads(downloadsRoot);
        if (changelogRoot) {
          changelogRoot.innerHTML = '<div class="card"><h3>No tagged GitHub Releases yet</h3><p>Tagged builds will appear here automatically once published via <code>release.yml</code>.</p></div>';
        }
        return;
      }

      const stable = releases.find((r) => !r.prerelease && !r.draft) || releases[0];
      const os = detectOS();
      const classified = (stable.assets || [])
        .map((a) => ({ asset: a, meta: classifyAsset(a.name) }))
        .filter((x) => x.meta);

      // Update homepage primary download button strictly with real asset if present
      if (heroBtn) {
        const preferred =
          classified.find((x) => x.meta.os === os && x.asset.name.toLowerCase().includes('setup')) ||
          classified.find((x) => x.meta.os === os);
        if (preferred) {
          heroBtn.textContent = `Download ${stable.tag_name} (${preferred.meta.os.toUpperCase()})`;
          heroBtn.setAttribute('href', preferred.asset.browser_download_url);
          if (heroNote) {
            heroNote.textContent = `${preferred.asset.name} • ${formatBytes(preferred.asset.size)} • Published ${new Date(stable.published_at).toLocaleDateString()}`;
          }
        } else {
          heroBtn.textContent = `View ${stable.tag_name} Assets`;
          heroBtn.setAttribute('href', stable.html_url);
          if (heroNote) {
            heroNote.textContent = `Latest tag ${stable.tag_name} does not contain an asset for ${os.toUpperCase()} yet.`;
          }
        }
      }

      if (downloadsRoot) {
        await hydrateDownloadsPage(downloadsRoot, releases, stable);
      }

      if (changelogRoot) {
        changelogRoot.innerHTML = releases.slice(0, 6).map((rel) => `
          <article class="card" style="margin-bottom:1rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:0.5rem;">
              <h3 style="margin:0;">${rel.name || rel.tag_name} ${rel.prerelease ? '<span class="pill pill-teal" style="margin:0 0 0 0.5rem;">Pre-release</span>' : ''}</h3>
              <span style="color:var(--text-muted);font-size:0.86rem;">${new Date(rel.published_at || rel.created_at).toLocaleDateString()}</span>
            </div>
            <p style="white-space:pre-line;">${(rel.body || 'Release published via GitHub Actions.').slice(0, 900)}</p>
            <div style="margin-top:0.8rem;">
              <a class="btn btn-secondary btn-sm" href="${rel.html_url}" target="_blank" rel="noopener">Inspect Release on GitHub</a>
            </div>
          </article>
        `).join('');
      }
    } catch (err) {
      if (heroNote) {
        heroNote.textContent = 'Could not query live GitHub Releases right now — visit GitHub Releases directly.';
      }
      if (downloadsRoot) renderEmptyDownloads(downloadsRoot, true);
    }
  }

  function renderEmptyDownloads(root, networkErr = false) {
    root.innerHTML = `
      <div class="card" style="border-color: var(--border-accent); margin-bottom: 1.5rem;">
        <span class="pill">${networkErr ? 'GitHub API unavailable' : 'Pending First Tagged Release'}</span>
        <h3>${networkErr ? 'Open GitHub Releases Directly' : 'No Tagged Binary Release Published Yet'}</h3>
        <p style="margin-bottom: 1rem;">
          SWARA never displays placeholder download buttons. Official installers (<code>SWARA-Setup.exe</code>, macOS <code>.dmg</code>, and Linux <code>.AppImage</code>/<code>.flatpak</code>) will appear automatically here as soon as a release tag is pushed to <code>BKiran27/SWARA</code>.
        </p>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${RELEASES_URL}" target="_blank" rel="noopener">Open GitHub Releases</a>
          <a class="btn btn-secondary" href="https://github.com/${REPO}/actions/workflows/ci.yml" target="_blank" rel="noopener">View CI Builds</a>
          <a class="btn btn-ghost" href="../docs/">Read Windows Build Guide</a>
        </div>
      </div>
    `;
  }

  async function hydrateDownloadsPage(root, releases, selected) {
    let checksums = {};
    const sumAsset = (selected.assets || []).find((a) => a.name === 'SHA256SUMS');
    if (sumAsset) {
      try {
        const text = await (await fetch(sumAsset.browser_download_url)).text();
        text.split(/\r?\n/).forEach((line) => {
          const m = line.trim().match(/^([a-fA-F0-9]{64})\s+\*?(.+)$/);
          if (m) checksums[m[2].trim()] = m[1];
        });
      } catch (_) {}
    }

    const activeOs = detectOS();
    const renderTable = (os) => {
      const items = (selected.assets || [])
        .map((a) => ({ asset: a, meta: classifyAsset(a.name) }))
        .filter((x) => x.meta && (os === 'all' || x.meta.os === os));

      if (items.length === 0) {
        return `<div class="card"><p>No prebuilt ${os.toUpperCase()} package is attached to <strong>${selected.tag_name}</strong> yet. Check <a href="${selected.html_url}" style="color:var(--primary);text-decoration:underline;">GitHub Releases</a> or build from source.</p></div>`;
      }

      return `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Platform &amp; Type</th>
                <th>Architecture</th>
                <th>File</th>
                <th>Size</th>
                <th>SHA-256</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(({ asset, meta }) => {
                const sha = checksums[asset.name] || 'See SHA256SUMS';
                const shortSha = checksums[asset.name] ? `${checksums[asset.name].slice(0, 14)}…` : sha;
                return `
                  <tr>
                    <td><strong>${meta.label}</strong></td>
                    <td>${meta.arch}</td>
                    <td><code>${asset.name}</code></td>
                    <td>${formatBytes(asset.size)}</td>
                    <td>
                      ${checksums[asset.name]
                        ? `<button class="btn btn-ghost btn-sm" data-copy="${sha}" title="${sha}"><code>${shortSha}</code></button>`
                        : `<span style="color:var(--text-muted);font-size:0.84rem;">${sha}</span>`}
                    </td>
                    <td><a class="btn btn-primary btn-sm" href="${asset.browser_download_url}">Download</a></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    };

    root.innerHTML = `
      <div class="card" style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
          <div>
            <span class="pill pill-teal">${selected.prerelease ? 'Pre-release' : 'Latest Stable Release'}</span>
            <h2 style="margin:0;">SWARA ${selected.tag_name}</h2>
            <p style="margin-top:0.25rem;">Released ${new Date(selected.published_at || selected.created_at).toLocaleDateString()} • Verified via GitHub Releases</p>
          </div>
          <a class="btn btn-secondary" href="${selected.html_url}" target="_blank" rel="noopener">Release Notes on GitHub</a>
        </div>
      </div>

      <div class="os-tabs" role="tablist">
        <button class="os-tab ${activeOs === 'windows' ? 'active' : ''}" data-os-filter="windows">Windows</button>
        <button class="os-tab ${activeOs === 'macos' ? 'active' : ''}" data-os-filter="macos">macOS</button>
        <button class="os-tab ${activeOs === 'linux' ? 'active' : ''}" data-os-filter="linux">Linux</button>
        <button class="os-tab" data-os-filter="all">All Assets</button>
      </div>

      <div data-assets-table>${renderTable(activeOs)}</div>
    `;

    const tableSlot = root.querySelector('[data-assets-table]');
    root.querySelectorAll('[data-os-filter]').forEach((tab) => {
      tab.addEventListener('click', () => {
        root.querySelectorAll('[data-os-filter]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        tableSlot.innerHTML = renderTable(tab.getAttribute('data-os-filter'));
      });
    });
  }

  loadReleases();
})();
