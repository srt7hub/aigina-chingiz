// Регрессия логики музыки без браузера. Реальные ограничения iOS требуют проверки на устройстве.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const code = app.slice(app.indexOf('// iOS/WebView:'), app.indexOf('// Видеофон:'));
const tick = () => new Promise(resolve => setImmediate(resolve));
function setup() {
  const handlers = new Map();
  const listeners = target => {
    target.addEventListener = (name, fn) => {
      const key = `${target.id}:${name}`;
      handlers.set(key, [...(handlers.get(key) || []), fn]);
    };
    target.emit = (name, event = {}) => (handlers.get(`${target.id}:${name}`) || []).forEach(fn => fn({ type: name, ...event }));
    return target;
  };
  let activated = false;
  const audio = listeners({ id: 'audio', paused: true, error: null, calls: 0,
    play() {
      this.calls++;
      if (!activated) return Promise.reject(Object.assign(new Error('Gesture required'), { name: 'NotAllowedError' }));
      this.paused = false;
      this.emit('playing');
      return Promise.resolve();
    },
    pause() { this.paused = true; this.emit('pause'); },
    load() { this.error = null; },
  });
  const label = { textContent: '' };
  const attrs = new Map();
  const button = listeners({ id: 'button', querySelector: () => label, setAttribute: (key, value) => attrs.set(key, value), classList: { toggle() {} } });
  const doc = listeners({ id: 'document', hidden: false, querySelector: selector => selector === '#background-music' ? audio : button });
  const storage = new Map();
  vm.runInNewContext(code, { document: doc, sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) } });
  function gesture(name, target = doc) {
    activated = true;
    target.emit(name, { target: { closest: () => target === button ? button : null } });
    activated = false;
  }
  return { audio, button, doc, attrs, label, storage, gesture };
}
const state = setup();
await tick();
assert.equal(state.audio.paused, true, 'Autoplay can be blocked');
assert.equal(state.label.textContent, 'Включить');
state.gesture('click');
assert.equal(state.audio.paused, false, 'Tap retries after blocked autoplay');
assert.equal(state.attrs.get('aria-pressed'), 'true');
state.gesture('click', state.button);
assert.equal(state.audio.paused, true, 'Music button pauses');
state.gesture('click');
assert.equal(state.audio.paused, true, 'Other taps respect manual mute');
state.gesture('click', state.button);
assert.equal(state.audio.paused, false, 'Music button resumes');
state.doc.hidden = true;
state.doc.emit('visibilitychange');
assert.equal(state.audio.paused, true, 'Hidden page pauses audio');
assert.equal(state.storage.get('nikah-music'), 'on', 'Visibility pause does not save mute');
state.doc.hidden = false;
state.doc.emit('visibilitychange');
await tick();
state.gesture('click');
assert.equal(state.audio.paused, false, 'Gesture retries after blocked visibility resume');
const touch = setup();
await tick();
touch.gesture('touchend');
assert.equal(touch.audio.paused, false, 'Touch completion unlocks audio');
console.log('Музыка: блокировка автозапуска, click/touchend, ручное выключение, повторный запуск и смена видимости проверены.');
