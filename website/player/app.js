(() => {
  const audio = document.querySelector('#audio');
  const fileInput = document.querySelector('#audio-files');
  const trackList = document.querySelector('#track-list');
  const emptyLibrary = document.querySelector('#empty-library');
  const searchInput = document.querySelector('#search-tracks');
  const status = document.querySelector('#player-status');
  const seek = document.querySelector('#seek');
  const volume = document.querySelector('#volume');
  const playButton = document.querySelector('#play-pause');
  const tracks = [];
  let currentIndex = -1;
  let shuffleEnabled = false;
  let repeatMode = 'off';
  let installPrompt;

  const byId = (id) => document.getElementById(id);
  const canPlayFile = (file) => file.type.startsWith('audio/') || /\.(mp3|flac|wav|m4a|aac|ogg|opus|aiff?|ape|wv)$/i.test(file.name);
  const titleFromFile = (file) => {
    const name = file.name.replace(/\.[^.]+$/, '');
    const separator = name.match(/\s[-–—]\s/);
    if (!separator) return { title: name, artist: 'Local audio' };
    const [artist, ...rest] = name.split(/\s[-–—]\s/);
    return { title: rest.join(' - '), artist };
  };
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };
  const setStatus = (message) => { status.textContent = message; };
  const currentTrack = () => tracks[currentIndex] || null;

  function updateRange(input, fraction) {
    input.style.setProperty('--range-progress', `${Math.max(0, Math.min(100, fraction * 100))}%`);
  }

  function updateControls() {
    const hasTracks = tracks.length > 0;
    const hasCurrent = currentIndex >= 0;
    [byId('clear-library'), byId('previous'), playButton, byId('next'), byId('shuffle'), byId('repeat')].forEach((button) => {
      button.disabled = !hasTracks;
    });
    seek.disabled = !hasCurrent || !Number.isFinite(audio.duration);
    searchInput.disabled = !hasTracks;
    byId('track-count').textContent = `${tracks.length} ${tracks.length === 1 ? 'track' : 'tracks'}`;
    emptyLibrary.hidden = hasTracks;
    playButton.setAttribute('aria-label', audio.paused ? 'Play' : 'Pause');
    playButton.textContent = audio.paused ? '▶' : 'Ⅱ';
    byId('shuffle').setAttribute('aria-pressed', String(shuffleEnabled));
    byId('shuffle').setAttribute('aria-label', `Shuffle ${shuffleEnabled ? 'on' : 'off'}`);
    byId('repeat').setAttribute('aria-pressed', String(repeatMode !== 'off'));
    byId('repeat').setAttribute('aria-label', `Repeat ${repeatMode}`);
    byId('repeat').textContent = repeatMode === 'one' ? '↻₁' : '↻';
    byId('cover-art').classList.toggle('is-playing', !audio.paused && hasCurrent);
  }

  function renderTracks() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    trackList.replaceChildren();
    let visibleCount = 0;
    tracks.forEach((track, index) => {
      if (query && !`${track.title} ${track.artist}`.toLocaleLowerCase().includes(query)) return;
      visibleCount += 1;
      const row = document.createElement('li');
      row.className = `track-row${index === currentIndex ? ' current' : ''}`;
      const select = document.createElement('button');
      select.type = 'button';
      select.className = 'track-select';
      select.setAttribute('aria-label', `Play ${track.title} by ${track.artist}`);
      const art = document.createElement('span');
      art.className = 'track-art';
      art.setAttribute('aria-hidden', 'true');
      art.textContent = track.title.trim().charAt(0).toUpperCase() || '♫';
      const copy = document.createElement('span');
      copy.className = 'track-copy';
      const title = document.createElement('span');
      title.className = 'track-title';
      title.textContent = track.title;
      const artist = document.createElement('span');
      artist.className = 'track-artist';
      artist.textContent = track.artist;
      copy.append(title, artist);
      const duration = document.createElement('span');
      duration.className = 'track-duration';
      duration.textContent = track.duration ? formatTime(track.duration) : '—';
      select.append(art, copy, duration);
      select.addEventListener('click', () => selectTrack(index, true));

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove-track';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `Remove ${track.title}`);
      remove.addEventListener('click', () => removeTrack(index));
      row.append(select, remove);
      trackList.append(row);
    });
    if (tracks.length && !visibleCount) {
      const noMatches = document.createElement('li');
      noMatches.className = 'status-message';
      noMatches.textContent = 'No tracks match your search.';
      trackList.append(noMatches);
    }
    updateControls();
  }

  function updateNowPlaying() {
    const track = currentTrack();
    byId('now-title').textContent = track?.title || 'Nothing playing';
    byId('now-artist').textContent = track?.artist || 'Add audio from your device';
    byId('cover-letter').textContent = track?.title.trim().charAt(0).toUpperCase() || 'S';
    byId('duration-time').textContent = formatTime(audio.duration || track?.duration || 0);
    byId('elapsed-time').textContent = formatTime(audio.currentTime);
    seek.max = Number.isFinite(audio.duration) ? String(audio.duration) : '0';
    seek.value = String(audio.currentTime || 0);
    updateRange(seek, audio.duration ? audio.currentTime / audio.duration : 0);
    updateControls();
  }

  async function playAudio() {
    const track = currentTrack();
    if (!track) {
      setStatus('Choose audio files before starting playback.');
      return;
    }
    try {
      await audio.play();
      setStatus(`Playing ${track.title}`);
    } catch (error) {
      setStatus(`Could not play ${track.title}. This browser may not support its audio format.`);
      console.error('SWARA could not start audio playback:', error);
    }
    updateControls();
  }

  function selectTrack(index, autoplay) {
    const track = tracks[index];
    if (!track) return;
    currentIndex = index;
    audio.pause();
    audio.src = track.url;
    audio.load();
    updateNowPlaying();
    renderTracks();
    setStatus(`Ready to play ${track.title}`);
    if (autoplay) void playAudio();
  }

  function nextTrack(fromEnd = false) {
    if (!tracks.length) return;
    if (repeatMode === 'one' && fromEnd) {
      audio.currentTime = 0;
      void playAudio();
      return;
    }
    let nextIndex = currentIndex + 1;
    if (shuffleEnabled && tracks.length > 1) {
      do { nextIndex = Math.floor(Math.random() * tracks.length); } while (nextIndex === currentIndex);
    } else if (nextIndex >= tracks.length) {
      if (repeatMode !== 'all') {
        if (fromEnd) setStatus('Queue finished.');
        return;
      }
      nextIndex = 0;
    }
    selectTrack(nextIndex, true);
  }

  function previousTrack() {
    if (!tracks.length) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    selectTrack(Math.max(0, currentIndex - 1), true);
  }

  function removeTrack(index) {
    const wasCurrent = index === currentIndex;
    const [removed] = tracks.splice(index, 1);
    if (wasCurrent) {
      currentIndex = -1;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } else if (index < currentIndex) {
      currentIndex -= 1;
    }
    URL.revokeObjectURL(removed.url);
    if (wasCurrent && tracks.length) selectTrack(Math.min(index, tracks.length - 1), false);
    else if (!tracks.length) updateNowPlaying();
    renderTracks();
    if (!tracks.length) setStatus('Library cleared. Add audio files to continue.');
    else setStatus(`Removed ${removed.title}`);
  }

  function addFiles(fileList) {
    const selected = Array.from(fileList);
    const accepted = selected.filter(canPlayFile);
    const rejectedCount = selected.length - accepted.length;
    for (const file of accepted) {
      const meta = titleFromFile(file);
      tracks.push({
        file,
        url: URL.createObjectURL(file),
        title: meta.title,
        artist: meta.artist,
        duration: 0,
      });
    }
    if (currentIndex === -1 && tracks.length) selectTrack(0, false);
    else renderTracks();
    if (accepted.length && rejectedCount) setStatus(`Added ${accepted.length} ${accepted.length === 1 ? 'track' : 'tracks'}; skipped ${rejectedCount} unsupported file${rejectedCount === 1 ? '' : 's'}.`);
    else if (accepted.length) setStatus(`Added ${accepted.length} ${accepted.length === 1 ? 'track' : 'tracks'} to your local library.`);
    else if (rejectedCount) setStatus('No supported audio files were selected.');
  }

  fileInput.addEventListener('change', () => {
    addFiles(fileInput.files);
    fileInput.value = '';
  });
  byId('clear-library').addEventListener('click', () => {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    tracks.forEach((track) => URL.revokeObjectURL(track.url));
    tracks.length = 0;
    currentIndex = -1;
    renderTracks();
    updateNowPlaying();
    setStatus('Library cleared. Add audio files to continue.');
  });
  searchInput.addEventListener('input', renderTracks);
  byId('play-pause').addEventListener('click', () => audio.paused ? void playAudio() : audio.pause());
  byId('next').addEventListener('click', () => nextTrack());
  byId('previous').addEventListener('click', previousTrack);
  byId('shuffle').addEventListener('click', () => {
    shuffleEnabled = !shuffleEnabled;
    updateControls();
  });
  byId('repeat').addEventListener('click', () => {
    repeatMode = ({ off: 'all', all: 'one', one: 'off' })[repeatMode];
    updateControls();
  });
  seek.addEventListener('input', () => {
    const position = Number(seek.value);
    updateRange(seek, Number(seek.max) ? position / Number(seek.max) : 0);
    byId('elapsed-time').textContent = formatTime(position);
    if (Number.isFinite(audio.duration)) audio.currentTime = position;
  });
  volume.addEventListener('input', () => {
    audio.volume = Number(volume.value);
    updateRange(volume, audio.volume);
  });
  audio.volume = Number(volume.value);
  updateRange(volume, audio.volume);
  audio.addEventListener('loadedmetadata', () => {
    const track = currentTrack();
    if (track) track.duration = audio.duration || 0;
    updateNowPlaying();
    renderTracks();
  });
  audio.addEventListener('timeupdate', updateNowPlaying);
  audio.addEventListener('play', updateControls);
  audio.addEventListener('pause', updateControls);
  audio.addEventListener('ended', () => nextTrack(true));
  audio.addEventListener('error', () => {
    if (currentTrack()) setStatus(`Could not decode ${currentTrack().title}. Try another audio format.`);
    updateControls();
  });

  const dropZone = byId('drop-zone');
  dropZone.addEventListener('dragover', (event) => {
    event.preventDefault();
    dropZone.classList.add('drag-over');
  });
  dropZone.addEventListener('dragleave', (event) => {
    if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove('drag-over');
  });
  dropZone.addEventListener('drop', (event) => {
    event.preventDefault();
    dropZone.classList.remove('drag-over');
    addFiles(event.dataTransfer.files);
  });

  window.addEventListener('keydown', (event) => {
    if (event.code !== 'Space' || event.repeat || /INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)) return;
    event.preventDefault();
    if (currentTrack()) audio.paused ? void playAudio() : audio.pause();
  });
  window.addEventListener('pagehide', () => tracks.forEach((track) => URL.revokeObjectURL(track.url)));

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    byId('install-app').hidden = false;
  });
  byId('install-app').addEventListener('click', async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    installPrompt = null;
    byId('install-app').hidden = true;
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.error('SWARA offline support could not be initialized:', error);
    });
  }

  renderTracks();
  updateNowPlaying();
})();
