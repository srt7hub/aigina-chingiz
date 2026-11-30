// Параметры календаря и контакта. При изменении даты обновите также тексты index.html.
const invitation = {
  year: 2027,
  month: 2,
  day: 5,
  telegram: 'Aigina_arr',
};

const calendar = document.querySelector('.calendar-days');
const firstDay = (new Date(invitation.year, invitation.month - 1, 1).getDay() + 6) % 7;
const days = new Date(invitation.year, invitation.month, 0).getDate();
for (let i = 0; i < firstDay; i++) {
  const empty = document.createElement('span');
  empty.setAttribute('aria-hidden', 'true');
  calendar.append(empty);
}
for (let day = 1; day <= days; day++) {
  const cell = document.createElement('span');
  cell.textContent = day;
  if (day === invitation.day) {
    cell.className = 'selected';
    cell.setAttribute('aria-label', `${day} февраля — наша свадьба`);
  }
  calendar.append(cell);
}

const telegramLink = document.querySelector('#telegram-link');
if (invitation.telegram) {
  telegramLink.href = `https://t.me/${invitation.telegram}`;
  telegramLink.hidden = false;
  document.querySelector('#telegram-pending').hidden = true;
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Отсчёт до 14:00 по времени Башкортостана (UTC+5).
function getCountdown(now = Date.now()) {
  const ceremony = Date.UTC(invitation.year, invitation.month - 1, invitation.day, 9);
  const secondsLeft = Math.max(0, Math.floor((ceremony - now) / 1000));
  return {
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor(secondsLeft / 3600) % 24,
    minutes: Math.floor(secondsLeft / 60) % 60,
    seconds: secondsLeft % 60,
    started: now >= ceremony,
    finished: now >= ceremony + 9 * 3600 * 1000,
  };
}

const countdown = document.querySelector('#countdown');
const digitNodes = [...document.querySelectorAll('[data-count]')];
let countdownTimer;
function updateCountdown() {
  clearTimeout(countdownTimer);
  const value = getCountdown();
  countdown.hidden = false;
  countdown.querySelector('.countdown-digits').hidden = value.started;
  countdown.querySelector('.countdown-title').hidden = value.started;
  const ending = countdown.querySelector('.countdown-end');
  ending.hidden = !value.started;
  if (value.started) {
    ending.textContent = value.finished ? 'Этот день — навсегда в нашем сердце' : 'Наш день настал!';
    countdown.setAttribute('aria-label', ending.textContent);
  } else {
    digitNodes.forEach(node => {
      const next = String(value[node.dataset.count]).padStart(2, '0');
      if (node.textContent !== next) {
        node.textContent = next;
        if (!reducedMotion.matches && node.animate) {
          node.animate([{ opacity: 0.35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 350, easing: 'ease-out' });
        }
      }
    });
    const description = `До свадьбы: ${value.days} дн., ${value.hours} ч., ${value.minutes} мин.`;
    document.querySelector('#countdown-status').textContent = description;
  }
  if (!document.hidden) countdownTimer = setTimeout(updateCountdown, 1000 - Date.now() % 1000);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearTimeout(countdownTimer);
  else updateCountdown();
});
updateCountdown();

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const inView = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
  }, { threshold: 0.05 });
  document.querySelectorAll('.relic-composition, .open-invitation, .reply-envelope').forEach(el => inView.observe(el));

  // Нить прорисовывается по мере чтения программы; один расчёт на кадр.
  const thread = document.querySelector('.timeline-thread path:first-child');
  const timeline = document.querySelector('.timeline-wrap');
  const length = thread.getTotalLength();
  thread.style.strokeDasharray = String(length);
  let queued = false;
  function drawThread() {
    queued = false;
    if (reducedMotion.matches) { thread.style.strokeDashoffset = '0'; return; }
    const rect = timeline.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight * 0.85 - rect.top) / (rect.height * 0.9)));
    thread.style.strokeDashoffset = String(length * (1 - progress));
  }
  function queueThread() {
    if (!queued) { queued = true; requestAnimationFrame(drawThread); }
  }
  addEventListener('scroll', queueThread, { passive: true });
  addEventListener('resize', queueThread, { passive: true });
  reducedMotion.addEventListener('change', () => {
    document.documentElement.classList.toggle('motion-ready', !reducedMotion.matches);
    queueThread();
  });
  drawThread();
}

// iOS/WebView: play() вызывается синхронно из click/touchend, без таймера или await.
const backgroundMusic = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const musicLabel = musicToggle.querySelector('.music-label');
let musicWanted = true;
let musicPending = false;
let musicPlaying = false;
let musicAttempt = 0;
try { musicWanted = sessionStorage.getItem('nikah-music') !== 'off'; } catch {}
backgroundMusic.volume = 0.22;
musicToggle.hidden = false;
function updateMusicButton() {
  const playing = musicPlaying && !backgroundMusic.paused && !backgroundMusic.error;
  const label = playing ? 'Выключить музыку' : musicPending ? 'Остановить загрузку музыки' : 'Включить музыку';
  musicToggle.classList.toggle('is-playing', playing);
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', label);
  musicToggle.setAttribute('aria-busy', String(musicPending));
  musicToggle.title = label;
  musicLabel.textContent = playing ? 'Музыка' : musicPending ? 'Загрузка…' : 'Включить';
}
function startMusic() {
  if (!musicWanted || document.hidden || (musicPlaying && !backgroundMusic.paused)) return;
  const attempt = ++musicAttempt;
  if (backgroundMusic.error) backgroundMusic.load();
  musicPending = true;
  updateMusicButton();
  const failed = () => {
    if (attempt !== musicAttempt) return;
    musicPending = false;
    musicPlaying = false;
    updateMusicButton();
  };
  try { backgroundMusic.play()?.catch(failed); } catch { failed(); }
}
function pauseMusic() {
  ++musicAttempt;
  musicPending = false;
  musicPlaying = false;
  backgroundMusic.pause();
  updateMusicButton();
}
backgroundMusic.addEventListener('playing', () => {
  musicPending = false;
  musicPlaying = true;
  updateMusicButton();
});
for (const event of ['pause', 'error']) backgroundMusic.addEventListener(event, () => {
  musicPending = false;
  musicPlaying = false;
  updateMusicButton();
});
musicToggle.addEventListener('click', () => {
  musicWanted = !(musicPending || (musicPlaying && !backgroundMusic.paused));
  try { sessionStorage.setItem('nikah-music', musicWanted ? 'on' : 'off'); } catch {}
  if (musicWanted) startMusic();
  else pauseMusic();
});
function unlockMusic(event) {
  if (event.target.closest?.('#music-toggle')) return;
  if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
  startMusic();
}
document.addEventListener('click', unlockMusic);
document.addEventListener('touchend', unlockMusic, { passive: true });
document.addEventListener('keydown', unlockMusic);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseMusic();
  else startMusic();
});
startMusic();

// Видеофон: загрузка при разрешённых анимациях и выключенной экономии трафика.
const silkVideo = document.querySelector('#silk-video');
const connection = navigator.connection;
let videoVisible = true;
function syncSilkVideo() {
  if (reducedMotion.matches || connection?.saveData || document.hidden || !videoVisible) {
    silkVideo.pause();
    if (reducedMotion.matches || connection?.saveData) {
      silkVideo.classList.remove('is-playing');
      document.body.classList.remove('video-playing');
    }
    return;
  }
  const source = silkVideo.querySelector('source');
  if (!source.src) { source.src = source.dataset.src; silkVideo.load(); }
  silkVideo.muted = true;
  const playback = silkVideo.play();
  playback?.catch(() => {
    silkVideo.classList.remove('is-playing');
    document.body.classList.remove('video-playing');
  });
}
silkVideo.addEventListener('playing', () => {
  silkVideo.classList.add('is-playing');
  document.body.classList.add('video-playing');
});
silkVideo.addEventListener('error', () => {
  silkVideo.classList.remove('is-playing');
  document.body.classList.remove('video-playing');
});
document.addEventListener('visibilitychange', syncSilkVideo);
reducedMotion.addEventListener('change', syncSilkVideo);
connection?.addEventListener('change', syncSilkVideo);
if ('IntersectionObserver' in window) {
  const fabricObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.target.id === 'home') fabricVisible.hero = entry.isIntersecting;
      if (entry.target.id === 'rsvp') fabricVisible.reply = entry.isIntersecting;
    });
    videoVisible = fabricVisible.hero || fabricVisible.reply || !entrance.hidden;
    syncSilkVideo();
  });
  const fabricVisible = { hero: true, reply: false };
  fabricObserver.observe(document.querySelector('#home'));
  fabricObserver.observe(document.querySelector('#rsvp'));
}

// Конверт открывается один раз за вкладку; повтор доступен в подвале.
const entrance = document.querySelector('#entrance');
const openEnvelope = document.querySelector('#open-envelope');
const skipEntrance = document.querySelector('#skip-entrance');
const replayInvitation = document.querySelector('#replay-invitation');
const pageSurfaces = [...document.querySelectorAll('body > header, body > main, body > footer, body > .skip-link')];
let entranceOpening = false;
let entranceTimer;
function showEntrance() {
  entranceOpening = false;
  clearTimeout(entranceTimer);
  entrance.classList.remove('is-opening', 'is-leaving');
  document.documentElement.classList.remove('intro-opening');
  entrance.hidden = false;
  entrance.append(musicToggle);
  document.documentElement.classList.add('intro-active');
  // Сбрасываем прокрутку за закрытой обложкой, до появления содержимого.
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  pageSurfaces.forEach(el => { el.inert = true; });
  openEnvelope.disabled = false;
  videoVisible = true;
  syncSilkVideo();
  openEnvelope.focus({ preventScroll: true });
}
function finishEntrance() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.body.append(musicToggle);
  entrance.hidden = true;
  entrance.classList.remove('is-opening', 'is-leaving');
  document.documentElement.classList.remove('intro-active', 'intro-opening');
  pageSurfaces.forEach(el => { el.inert = false; });
  try { sessionStorage.setItem('nikah-cover-opened', '1'); } catch { /* Недоступное хранилище не мешает чтению. */ }
  const title = document.querySelector('#names');
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
  syncSilkVideo();
}
function openEntrance(instant = false) {
  if (entranceOpening) return;
  entranceOpening = true;
  if (instant || reducedMotion.matches) { finishEntrance(); return; }
  // Браузер мог восстановить позицию после загрузки — повторяем перед раскрытием.
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.classList.add('intro-opening');
  entrance.classList.add('is-opening');
  entranceTimer = setTimeout(() => {
    entrance.classList.add('is-leaving');
    entranceTimer = setTimeout(finishEntrance, 650);
  }, 1250);
}
openEnvelope.addEventListener('click', () => {
  startMusic();
  openEntrance();
});
skipEntrance.addEventListener('click', () => {
  startMusic();
  clearTimeout(entranceTimer);
  finishEntrance();
});
entrance.addEventListener('keydown', event => {
  if (event.key === 'Escape') { event.preventDefault(); clearTimeout(entranceTimer); finishEntrance(); }
  if (event.key === 'Tab') {
    const controls = [openEnvelope, skipEntrance, musicToggle];
    const index = controls.indexOf(document.activeElement);
    event.preventDefault();
    controls[(index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length].focus();
  }
});
replayInvitation.hidden = false;
replayInvitation.addEventListener('click', showEntrance);
let envelopeWasOpened = false;
try { envelopeWasOpened = sessionStorage.getItem('nikah-cover-opened') === '1'; } catch {}
if (!envelopeWasOpened && (!location.hash || location.hash === '#home')) showEntrance();
else syncSilkVideo();
