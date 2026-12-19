/* KEMALZIM sound design — original music and synthesized interaction effects.
   No audio is played before the visitor opts in. No external dependencies. */
(() => {
  'use strict';
  if (document.querySelector('.kz-sound')) return;
  const key = 'kemalzim:audio:v3';
  const base = new URL('.', document.currentScript.src);
  let stored = {};
  try { stored = JSON.parse(sessionStorage.getItem(key) || '{}') || {}; } catch {}
  const music = new Audio();
  music.id = 'kz-music';
  music.preload = 'none';
  music.loop = true;
  music.volume = .32;
  music.setAttribute('aria-hidden', 'true');
  document.body.append(music);
  let wanted = stored.enabled === true;
  let starting = false;
  let token = 0;
  let restored = false;
  let ctx, fxBus;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'kz-sound';
  button.setAttribute('aria-label', 'Portfolio sound');
  button.innerHTML = '<span class="kz-sound-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="kz-sound-label">Sound off</span>';
  document.body.append(button);
  const label = button.querySelector('.kz-sound-label');

  function render(failed = false) {
    const playing = wanted && !music.paused && !starting;
    button.setAttribute('aria-pressed', String(playing));
    const text = failed ? 'Retry sound' : starting ? 'Loading…' : playing ? 'Sound on' : 'Sound off';
    label.textContent = text;
    button.title = playing ? 'Mute the soundtrack and effects' : 'Play Nocturne in Transit and sound effects';
  }
  function save() {
    try {
      sessionStorage.setItem(key, JSON.stringify({
        enabled: wanted,
        time: restored ? music.currentTime || 0 : Number(stored.time) || 0
      }));
    } catch {}
  }
  music.addEventListener('loadedmetadata', () => {
    if (!restored) {
      restored = true;
      const t = Number(stored.time);
      if (Number.isFinite(t) && Number.isFinite(music.duration) && t > 0)
        try { music.currentTime = t % music.duration; } catch {}
    }
  });
  music.addEventListener('timeupdate', save);
  music.addEventListener('playing', () => render());
  music.addEventListener('pause', () => render());
  music.addEventListener('error', () => {
    if (!wanted) return;
    wanted = false; starting = false; token++;
    muteEffects(); save(); render(true);
  });
  function initEffects() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return Promise.resolve(false);
    try {
      if (!ctx) {
        ctx = new AudioContext();
        fxBus = ctx.createGain();
        fxBus.gain.value = .45;
        fxBus.connect(ctx.destination);
      }
      fxBus.gain.cancelScheduledValues(ctx.currentTime);
      fxBus.gain.setValueAtTime(.45, ctx.currentTime);
      return ctx.resume().then(() => ctx.state === 'running', () => false);
    } catch { return Promise.resolve(false); }
  }
  function muteEffects() {
    if (!ctx || !fxBus) return;
    try {
      fxBus.gain.cancelScheduledValues(ctx.currentTime);
      fxBus.gain.setTargetAtTime(0, ctx.currentTime, .015);
    } catch {}
  }
  function canFx() { return wanted && !document.hidden && ctx?.state === 'running'; }
  function tone(freq, end, delay, duration, amp, type = 'sine') {
    if (!canFx()) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(end, start + duration);
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(amp, start + Math.min(.08, duration/4));
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    osc.connect(gain).connect(fxBus);
    osc.start(start); osc.stop(start + duration + .01);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }
  function air(delay, duration, amp, low, high) {
    if (!canFx()) return;
    const start = ctx.currentTime + delay;
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = b.getChannelData(0);
    for (let i=0; i<data.length; i++) data[i] = Math.random()*2-1;
    const source = ctx.createBufferSource(), band = ctx.createBiquadFilter(), gain = ctx.createGain();
    source.buffer = b;
    band.type = 'bandpass'; band.Q.value = .85;
    band.frequency.setValueAtTime(low, start);
    band.frequency.exponentialRampToValueAtTime(high, start + duration);
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(amp, start + duration*.26);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    source.connect(band).connect(gain).connect(fxBus);
    source.start(start); source.stop(start + duration + .01);
    source.onended = () => { source.disconnect(); band.disconnect(); gain.disconnect(); };
  }
  function ident() {
    air(0, 1.25, .065, 380, 2500);
    tone(98, 49, .08, .9, .095);
    tone(293.66, 293.66, .27, 1.28, .06);
    tone(440, 440, .4, 1.14, .04);
    tone(659.25, 659.25, .53, .94, .027);
  }
  function shutter() {
    air(0, .085, .13, 1700, 720);
    air(.045, .075, .07, 2600, 1100);
    tone(500, 180, 0, .10, .023);
  }
  function tick() {
    tone(520, 310, 0, .095, .024);
    air(0, .07, .025, 1800, 1000);
  }
  async function enable(interactive = false) {
    wanted = true; starting = true;
    const id = ++token;
    render();
    // Start both requests directly from the click when activation is required.
    const fxReady = interactive ? initEffects() : Promise.resolve(false);
    if (!music.getAttribute('src')) music.src = new URL('nocturne-in-transit.mp3', base).href;
    else if (music.error) music.load();
    try {
      await music.play();
      if (id !== token) { if (!wanted || document.hidden) music.pause(); return; }
      starting = false;
      save(); render();
      if (interactive && await fxReady && id === token) ident();
    } catch {
      if (id !== token) return;
      wanted = false; starting = false;
      muteEffects(); save(); render(interactive);
    }
  }
  function disable() {
    token++;
    wanted = false; starting = false;
    music.pause(); muteEffects(); save(); render();
  }
  button.addEventListener('click', () => {
    if (wanted) disable();
    else enable(true);
  });
  document.addEventListener('click', e => {
    const el = e.target instanceof Element ? e.target.closest('button, a, summary') : null;
    if (!wanted || !el || el === button) return;
    // Other pages may require a new audio-context gesture while music resumes.
    initEffects().then(ok => {
      if (!ok || !canFx()) return;
      if (el.matches('.replay')) ident();
      else if (el.matches('[data-photo],#prev,#next,#back,#forward,#close')) shutter();
      else if (el.matches('header a, .cta, .filters button, #contents a, summary, .journalnav a')) tick();
    });
  });
  document.addEventListener('keydown', e => {
    if (wanted && ['ArrowLeft','ArrowRight'].includes(e.key) && document.querySelector('dialog[open]'))
      initEffects().then(ok => { if (ok) shutter(); });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      token++; starting = false; save(); music.pause(); muteEffects();
    } else if (wanted) {
      enable(false); if (ctx) initEffects();
    }
  });
  window.addEventListener('pagehide', () => {
    save(); token++; starting = false; music.pause(); muteEffects();
  });
  window.addEventListener('pageshow', e => {
    if (e.persisted && wanted && !document.hidden) enable(false);
  });
  render();
  // Remember consent within this tab only. If the browser blocks playback on
  // a subsequent page, the control returns to off and can be activated again.
  if (wanted && !document.hidden) enable(false);
})();
