(() => {
  const REPO = 'BKiran27/SWARA';
  const API_RELEASES = `https://api.github.com/repos/${REPO}/releases`;
  const RELEASES_URL = `https://github.com/${REPO}/releases`;

  const toggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  const downloadsLink = navLinks && [...navLinks.querySelectorAll('a')].find((link) => link.getAttribute('href').endsWith('downloads/'));
  if (downloadsLink && !navLinks.querySelector('[data-player-link]')) {
    const playerLink = document.createElement('a');
    playerLink.href = downloadsLink.getAttribute('href').replace(/downloads\/$/, 'player/');
    playerLink.textContent = 'Web Player';
    playerLink.dataset.playerLink = '';
    downloadsLink.insertAdjacentElement('beforebegin', playerLink);
  }
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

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

  function detectOS() {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('win')) return 'windows';
    if (ua.includes('mac')) return 'macos';
    if (ua.includes('linux')) return 'linux';
    return 'windows';
  }

  function osDisplay(os) {
    return { windows: 'Windows', macos: 'macOS', linux: 'Linux' }[os] || 'Windows';
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '—';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function classifyAsset(name) {
    const n = name.toLowerCase();
    if (n.endsWith('.sha256') || n.endsWith('.zsync') || n === 'sha256sums' || n.endsWith('.tar.gz')) return null;
    if (n.includes('setup') && n.endsWith('.exe')) {
      const arm = n.includes('arm64');
      return {
        os: 'windows',
        arch: arm ? 'ARM64' : 'x64 (64-bit)',
        label: arm ? 'Windows ARM64 Installer' : 'Windows x64 Installer',
        desc: 'Recommended standard installer (.exe)',
        priority: arm ? 2 : 1,
      };
    }
    if (n.endsWith('.exe')) {
      const arm = n.includes('aarch64') || n.includes('arm64');
      return {
        os: 'windows',
        arch: arm ? 'ARM64' : 'x64 (64-bit)',
        label: arm ? 'Windows ARM64 Portable' : 'Windows x64 Portable',
        desc: 'Standalone executable — no install required',
        priority: arm ? 4 : 3,
      };
    }
    if (n.endsWith('.dmg')) {
      return {
        os: 'macos',
        arch: 'Universal (Apple Silicon + Intel)',
        label: 'macOS Disk Image (.dmg)',
        desc: 'Drag SWARA.app into Applications',
        priority: 1,
      };
    }
    if (n.endsWith('.appimage')) {
      return {
        os: 'linux',
        arch: n.includes('aarch64') ? 'aarch64' : 'x86_64',
        label: `Linux AppImage (${n.includes('aarch64') ? 'ARM64' : 'x64'})`,
        desc: 'Portable bundle — chmod +x and run',
        priority: n.includes('aarch64') ? 2 : 1,
      };
    }
    if (n.endsWith('.flatpak')) {
      return {
        os: 'linux',
        arch: n.includes('aarch64') ? 'aarch64' : 'x86_64',
        label: `Flatpak Package (${n.includes('aarch64') ? 'ARM64' : 'x64'})`,
        desc: 'Sandboxed Linux package',
        priority: 3,
      };
    }
    if (n.includes('linux-gnu') && !n.includes('.')) {
      return {
        os: 'linux',
        arch: n.includes('aarch64') ? 'aarch64' : 'x86_64',
        label: `Linux Raw Binary (${n.includes('aarch64') ? 'ARM64' : 'x64'})`,
        desc: 'Direct ELF binary',
        priority: 4,
      };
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
          heroBtn.textContent = 'Get SWARA (Downloads & Build)';
          heroBtn.setAttribute('href', 'downloads/');
        }
        if (heroNote) {
          heroNote.innerHTML = 'First official release is currently building on GitHub Actions. Check <a href="downloads/" style="color:var(--primary);text-decoration:underline;">Downloads</a> or <a href="https://github.com/BKiran27/SWARA/actions" target="_blank" rel="noopener" style="color:var(--secondary);text-decoration:underline;">Live Build Status</a>.';
        }
        if (downloadsRoot) renderEmptyDownloads(downloadsRoot);
        if (changelogRoot) {
          changelogRoot.innerHTML = '<div class="card"><h3>No tagged GitHub Releases yet</h3><p>Tagged builds appear here automatically once published on GitHub Releases.</p></div>';
        }
        return;
      }

      const preferredRelease = releases.find((r) => !r.prerelease && !r.draft) || releases[0];
      const os = detectOS();
      const classified = (preferredRelease.assets || [])
        .map((a) => ({ asset: a, meta: classifyAsset(a.name) }))
        .filter((x) => x.meta)
        .sort((a, b) => a.meta.priority - b.meta.priority);

      if (heroBtn) {
        const match = classified.find((x) => x.meta.os === os) || classified[0];
        if (match) {
          heroBtn.textContent = `Download for ${osDisplay(match.meta.os)} (${preferredRelease.tag_name})`;
          heroBtn.setAttribute('href', match.asset.browser_download_url);
          if (heroNote) {
            heroNote.textContent = `${match.meta.label} • ${formatBytes(match.asset.size)} • Verified GitHub Release`;
          }
        } else {
          heroBtn.textContent = `View ${preferredRelease.tag_name} on GitHub`;
          heroBtn.setAttribute('href', preferredRelease.html_url);
          if (heroNote) {
            heroNote.textContent = `Release ${preferredRelease.tag_name} assets are currently uploading…`;
          }
        }
      }

      if (downloadsRoot) {
        await hydrateDownloadsPage(downloadsRoot, releases, preferredRelease);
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
        heroNote.textContent = 'Visit GitHub Releases directly for installers and checksums.';
      }
      if (downloadsRoot) renderEmptyDownloads(downloadsRoot, true);
    }
  }

  function renderEmptyDownloads(root, networkErr = false) {
    root.innerHTML = `
      <div class="card" style="border-color: var(--border-accent); margin-bottom: 1.5rem; padding: 1.8rem;">
        <span class="pill pill-teal">${networkErr ? 'Direct GitHub Fallback' : 'Release Build In Progress'}</span>
        <h2 style="margin: 0.3rem 0 0.6rem;">${networkErr ? 'Open GitHub Releases' : 'Preparing Your Official Windows Installer'}</h2>
        <p style="margin-bottom: 1.25rem; max-width: 680px;">
          Our automated GitHub Actions pipeline is compiling SWARA and packaging <code>SWARA-Setup.exe</code> directly onto GitHub Releases. Refresh in a few minutes or open GitHub Releases to download as soon as the build completes.
        </p>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${RELEASES_URL}" target="_blank" rel="noopener">Open GitHub Releases</a>
          <a class="btn btn-secondary" href="https://github.com/${REPO}/actions/workflows/release.yml" target="_blank" rel="noopener">Check Release Build Progress</a>
          <button class="btn btn-ghost" type="button" onclick="location.reload()">Refresh Page</button>
        </div>
      </div>
    `;
  }

  async function hydrateDownloadsPage(root, releases, selected) {
    const checksums = {};
    (selected.assets || []).forEach((a) => {
      if (a.digest && typeof a.digest === 'string' && a.digest.startsWith('sha256:')) {
        checksums[a.name] = a.digest.slice('sha256:'.length);
      }
    });
    const sumAsset = (selected.assets || []).find((a) => a.name === 'SHA256SUMS');

    const activeOs = detectOS();
    const classifiedAll = (selected.assets || [])
      .map((a) => ({ asset: a, meta: classifyAsset(a.name) }))
      .filter((x) => x.meta)
      .sort((a, b) => a.meta.priority - b.meta.priority);

    const recommended = classifiedAll.find((x) => x.meta.os === activeOs) || classifiedAll[0];
    const portableWin = classifiedAll.find((x) => x.meta.os === 'windows' && x.meta.priority === 3);

    const renderOsCards = (os) => {
      const items = classifiedAll.filter((x) => os === 'all' || x.meta.os === os);
      if (items.length === 0) {
        return `<div class="card"><p>No ${osDisplay(os)} package is attached to <strong>${selected.tag_name}</strong> yet. Check <a href="${selected.html_url}" style="color:var(--primary);text-decoration:underline;">GitHub Releases</a> for updates.</p></div>`;
      }

      return `
        <div class="grid-2" style="margin-bottom:1.5rem;">
          ${items.map(({ asset, meta }) => {
            const sha = checksums[asset.name];
            return `
              <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
                    <span class="pill" style="margin:0;">${meta.arch}</span>
                    <span style="font-size:0.84rem;color:var(--text-muted);">${formatBytes(asset.size)}</span>
                  </div>
                  <h3 style="margin:0.35rem 0 0.25rem;">${meta.label}</h3>
                  <p style="font-size:0.88rem;margin-bottom:0.4rem;">${meta.desc}</p>
                  <div style="font-size:0.8rem;color:var(--text-subtle);"><code>${asset.name}</code></div>
                </div>
                <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;">
                  <a class="btn btn-primary" href="${asset.browser_download_url}" style="flex:1;">Download (${formatBytes(asset.size)})</a>
                  ${sha ? `<button class="btn btn-ghost btn-sm" type="button" data-copy="${sha}" title="${sha}">Copy SHA-256</button>` : (sumAsset ? `<a class="btn btn-ghost btn-sm" href="${sumAsset.browser_download_url}">SHA256SUMS</a>` : '')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    };

    root.innerHTML = `
      ${recommended ? `
      <div class="card" style="border-color: var(--primary); background: linear-gradient(135deg, rgba(167,139,250,0.12), rgba(25,31,42,0.95)); margin-bottom: 1.8rem; padding: 1.8rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1.5rem;flex-wrap:wrap;">
          <div>
            <span class="pill pill-teal">${selected.prerelease ? 'Pre-release Ready' : 'Latest Stable'} • Recommended for ${osDisplay(recommended.meta.os)}</span>
            <h2 style="margin:0.2rem 0 0.4rem;font-size:clamp(1.5rem,3vw,2.1rem);">SWARA ${selected.tag_name}</h2>
            <p style="margin:0;">${recommended.meta.label} (${recommended.meta.arch}) • ${formatBytes(recommended.asset.size)} • Released ${new Date(selected.published_at || selected.created_at).toLocaleDateString()}</p>
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a class="btn btn-primary" href="${recommended.asset.browser_download_url}">Download ${recommended.meta.label}</a>
            ${portableWin && recommended.asset.name !== portableWin.asset.name ? `<a class="btn btn-secondary" href="${portableWin.asset.browser_download_url}">Portable (.exe)</a>` : ''}
          </div>
        </div>
      </div>` : ''}

      <div class="os-tabs" role="tablist">
        <button class="os-tab ${activeOs === 'windows' ? 'active' : ''}" data-os-filter="windows">Windows</button>
        <button class="os-tab ${activeOs === 'macos' ? 'active' : ''}" data-os-filter="macos">macOS</button>
        <button class="os-tab ${activeOs === 'linux' ? 'active' : ''}" data-os-filter="linux">Linux</button>
        <button class="os-tab" data-os-filter="all">All Platforms (${classifiedAll.length})</button>
      </div>

      <div data-assets-grid>${renderOsCards(activeOs)}</div>
    `;

    const gridSlot = root.querySelector('[data-assets-grid]');
    root.querySelectorAll('[data-os-filter]').forEach((tab) => {
      tab.addEventListener('click', () => {
        root.querySelectorAll('[data-os-filter]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        gridSlot.innerHTML = renderOsCards(tab.getAttribute('data-os-filter'));
      });
    });
  }

  loadReleases();
})();
