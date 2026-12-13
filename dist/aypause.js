/*! AyPause v1.4.8 | MIT License | https://github.com/aydevix/aypause */
(function(){var s=document.createElement("style");s.textContent=".ayp {\n  --ayp-fg: #ffffff;\n  --ayp-track: rgba(255, 255, 255, 0.22);\n  --ayp-accent: #ffffff;\n  --ayp-live: #ff3040;\n  --ayp-bar-height: 7px;\n  --ayp-bar-gap: 16px;\n  --ayp-pad: 20px;\n  --ayp-icon-size: 26px;\n  --ayp-title-size: 17px;\n  --ayp-radius: 16px;\n  --ayp-btn: 40px;\n  --ayp-scrim: linear-gradient(to top,\n      rgba(0, 0, 0, 0.82) 0%,\n      rgba(0, 0, 0, 0.45) 45%,\n      rgba(0, 0, 0, 0) 100%);\n\n  position: relative;\n  display: block;\n  background: #000;\n  color: var(--ayp-fg);\n  font-family: 'Google Sans', 'Google Sans Text', 'Product Sans', 'Adwaita Sans', 'Inter', system-ui, sans-serif;\n  overflow: hidden;\n  outline: none;\n  border-radius: var(--ayp-radius);\n  isolation: isolate;\n}\n\n.ayp *,\n.ayp *::before,\n.ayp *::after {\n  box-sizing: border-box;\n}\n\n.ayp .material-symbols-rounded {\n  font-size: var(--ayp-icon-size);\n  line-height: 1;\n  font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;\n  color: var(--ayp-fg);\n  user-select: none;\n}\n\n.ayp__media {\n  display: block;\n  width: 100%;\n  max-height: 100%;\n  background: #000;\n}\n\n.ayp--video .ayp__media,\n.ayp--live .ayp__media {\n  height: 100%;\n  object-fit: contain;\n}\n\n.ayp__provider {\n  position: absolute;\n  inset: 0;\n  background: #000;\n}\n\n.ayp__provider iframe {\n  width: 100%;\n  height: 100%;\n  border: 0;\n  display: block;\n}\n\n.ayp__catcher {\n  position: absolute;\n  inset: 0;\n  cursor: pointer;\n  z-index: 1;\n}\n\n.ayp__yt-iframe {\n  position: absolute;\n  left: 0;\n  top: -60px;\n  width: 100%;\n  height: calc(100% + 120px);\n  border: 0;\n  display: block;\n  pointer-events: none;\n}\n\n.ayp__poster {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n  background-color: #000;\n  background-position: center;\n  background-size: cover;\n  background-repeat: no-repeat;\n  transition: opacity 0.45s ease;\n}\n\n.ayp__poster.is-hidden {\n  opacity: 0;\n}\n\n.ayp__loading {\n  position: absolute;\n  inset: 0;\n  z-index: 6;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  transition: opacity 0.4s ease;\n}\n\n.ayp__loading.is-hidden {\n  opacity: 0;\n}\n\n.ayp__error {\n  position: absolute;\n  inset: 0;\n  z-index: 7;\n  display: grid;\n  place-items: center;\n  background: rgba(0, 0, 0, 0.72);\n  backdrop-filter: blur(6px);\n  -webkit-backdrop-filter: blur(6px);\n  animation: ayp-fade 0.3s ease both;\n}\n\n.ayp__error-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 24px;\n  text-align: center;\n  max-width: min(480px, 86%);\n}\n\n.ayp__error-icon .material-symbols-rounded {\n  font-size: 40px;\n  color: #ff5c6c;\n}\n\n.ayp__error-text {\n  color: var(--ayp-fg);\n  font-size: 15px;\n  line-height: 1.45;\n  word-break: break-word;\n}\n\n.ayp__error-link {\n  color: var(--ayp-fg);\n  text-decoration: none;\n  font-size: 14px;\n  font-weight: 500;\n  padding: 8px 20px;\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  border-radius: 999px;\n  transition: background 0.2s ease;\n}\n\n.ayp__error-link:hover {\n  background: rgba(255, 255, 255, 0.14);\n}\n\n.ayp__spinner {\n  width: 46px;\n  height: 46px;\n  border-radius: 50%;\n  border: 3px solid rgba(255, 255, 255, 0.25);\n  border-top-color: #ffffff;\n  animation: ayp-spin 0.9s linear infinite;\n}\n\n@keyframes ayp-spin {\n  to { transform: rotate(360deg); }\n}\n\n.ayp__cover {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n}\n\n.ayp__cover-backdrop {\n  position: absolute;\n  inset: -12%;\n  background-color: #141414;\n  background-position: center;\n  background-size: cover;\n  background-repeat: no-repeat;\n  filter: blur(30px) brightness(0.5) saturate(1.15);\n  transform: scale(1.12);\n}\n\n.ayp__cover-art {\n  position: relative;\n  width: min(44%, 230px);\n  aspect-ratio: 1;\n  border-radius: 18px;\n  background-color: #222;\n  background-position: center;\n  background-size: cover;\n  background-repeat: no-repeat;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.08);\n  animation: ayp-rise 0.6s cubic-bezier(0.33, 1, 0.68, 1) both;\n}\n\n.ayp__ui {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  padding: var(--ayp-pad);\n  gap: var(--ayp-bar-gap);\n  opacity: 1;\n  transform: translateY(0);\n  transition: opacity 0.28s cubic-bezier(0.33, 1, 0.68, 1),\n              transform 0.28s cubic-bezier(0.33, 1, 0.68, 1);\n  pointer-events: none;\n  z-index: 2;\n}\n\n.ayp--overlay .ayp__ui::before {\n  content: '';\n  position: absolute;\n  inset: auto 0 0 0;\n  height: 55%;\n  background: var(--ayp-scrim);\n  pointer-events: none;\n  z-index: -1;\n}\n\n.ayp--static .ayp__ui {\n  position: relative;\n  inset: auto;\n  flex: none;\n  padding: var(--ayp-pad);\n  background: linear-gradient(to top, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0));\n}\n\n.ayp.is-controls-hidden .ayp__ui {\n  opacity: 0;\n  transform: translateY(10px);\n}\n\n.ayp.is-controls-hidden {\n  cursor: none;\n}\n\n.ayp__top {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  pointer-events: none;\n  animation: ayp-rise 0.5s cubic-bezier(0.33, 1, 0.68, 1) both;\n}\n\n.ayp__title {\n  font-size: var(--ayp-title-size);\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  color: var(--ayp-fg);\n  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);\n}\n\n.ayp__live {\n  display: none;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: rgba(0, 0, 0, 0.45);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  color: var(--ayp-fg);\n  flex: none;\n  animation: ayp-rise 0.5s cubic-bezier(0.33, 1, 0.68, 1) both;\n}\n\n.ayp--live .ayp__live,\n.ayp--radio .ayp__live {\n  display: inline-flex;\n}\n\n.ayp__live-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--ayp-live);\n  animation: ayp-pulse 1.6s ease-in-out infinite;\n}\n\n.ayp__live.is-offline .ayp__live-dot {\n  background: #8a8a8a;\n  animation: none;\n}\n\n@keyframes ayp-pulse {\n  0%, 100% {\n    opacity: 1;\n    box-shadow: 0 0 0 0 rgba(255, 48, 64, 0.45);\n  }\n  50% {\n    opacity: 0.55;\n    box-shadow: 0 0 0 7px rgba(255, 48, 64, 0);\n  }\n}\n\n@keyframes ayp-rise {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.ayp__controls {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  pointer-events: auto;\n  animation: ayp-rise 0.5s cubic-bezier(0.33, 1, 0.68, 1) 0.08s both;\n}\n\n.ayp__btn {\n  appearance: none;\n  border: 0;\n  padding: 0;\n  margin: 0;\n  background: transparent;\n  color: var(--ayp-fg);\n  width: var(--ayp-btn);\n  height: var(--ayp-btn);\n  flex: none;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  opacity: 0.95;\n  transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.33, 1, 0.68, 1),\n              background-color 0.18s ease;\n}\n\n.ayp__btn:hover {\n  opacity: 1;\n  transform: scale(1.1);\n  background: rgba(255, 255, 255, 0.16);\n}\n\n.ayp__btn:active {\n  transform: scale(0.94);\n}\n\n.ayp__btn:focus-visible {\n  outline: 2px solid var(--ayp-accent);\n  outline-offset: 2px;\n}\n\n.ayp__btn--speed {\n  width: auto;\n  min-width: 52px;\n  padding: 0 14px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.1);\n  font-family: inherit;\n  font-size: 14px;\n  font-weight: 500;\n  letter-spacing: 0.02em;\n}\n\n.ayp__btn--speed:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.ayp__menu {\n  position: absolute;\n  right: var(--ayp-pad);\n  bottom: calc(var(--ayp-pad) + var(--ayp-btn) + 10px);\n  z-index: 3;\n  display: none;\n  flex-direction: column;\n  padding: 6px;\n  border-radius: 14px;\n  background: rgba(22, 22, 22, 0.92);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.5);\n  pointer-events: auto;\n  animation: ayp-rise 0.18s cubic-bezier(0.33, 1, 0.68, 1) both;\n}\n\n.ayp__menu.is-open {\n  display: flex;\n}\n\n.ayp__menu-item {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--ayp-fg);\n  font-family: inherit;\n  font-size: 14px;\n  font-weight: 500;\n  text-align: left;\n  padding: 9px 14px;\n  border-radius: 9px;\n  cursor: pointer;\n  transition: background-color 0.15s ease, transform 0.15s ease;\n}\n\n.ayp__menu-item:hover {\n  background: rgba(255, 255, 255, 0.12);\n  transform: translateX(2px);\n}\n\n.ayp__menu-item.is-active {\n  background: rgba(255, 255, 255, 0.18);\n  font-weight: 700;\n}\n\n.ayp__seek {\n  position: relative;\n  flex: 1;\n  min-width: 60px;\n  height: 26px;\n  display: flex;\n  align-items: center;\n  cursor: pointer;\n  touch-action: none;\n}\n\n.ayp__seek-track {\n  position: relative;\n  width: 100%;\n  height: var(--ayp-bar-height);\n  border-radius: 999px;\n  background: var(--ayp-track);\n  overflow: visible;\n  transition: height 0.15s ease;\n}\n\n.ayp__seek:hover .ayp__seek-track,\n.ayp__seek.is-scrubbing .ayp__seek-track {\n  height: calc(var(--ayp-bar-height) + 2px);\n}\n\n.ayp__seek-fill {\n  position: relative;\n  height: 100%;\n  width: 0%;\n  border-radius: inherit;\n  background: var(--ayp-accent);\n  overflow: hidden;\n  transition: width 0.12s linear;\n}\n\n.ayp__seek.is-scrubbing .ayp__seek-fill {\n  transition: none;\n}\n\n.ayp__seek-fill::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  width: var(--ayp-buffered, 0%);\n  background: rgba(255, 255, 255, 0.25);\n}\n\n.ayp__seek-thumb {\n  position: absolute;\n  top: 50%;\n  left: 0%;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: var(--ayp-accent);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);\n  transform: translate(-50%, -50%) scale(0);\n  transition: transform 0.16s cubic-bezier(0.33, 1, 0.68, 1),\n              left 0.12s linear;\n  pointer-events: none;\n}\n\n.ayp__seek.is-scrubbing .ayp__seek-thumb {\n  transition: transform 0.16s cubic-bezier(0.33, 1, 0.68, 1);\n}\n\n.ayp__seek:hover .ayp__seek-thumb,\n.ayp__seek.is-scrubbing .ayp__seek-thumb {\n  transform: translate(-50%, -50%) scale(1);\n}\n\n.ayp__seek.is-scrubbing .ayp__seek-thumb {\n  transform: translate(-50%, -50%) scale(1.25);\n}\n\n.ayp__seek-time {\n  position: absolute;\n  bottom: 28px;\n  transform: translateX(-50%);\n  padding: 5px 10px;\n  border-radius: 9px;\n  background: rgba(0, 0, 0, 0.78);\n  backdrop-filter: blur(6px);\n  -webkit-backdrop-filter: blur(6px);\n  color: var(--ayp-fg);\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.15s ease;\n}\n\n.ayp__time {\n  font-size: 14px;\n  font-variant-numeric: tabular-nums;\n  color: var(--ayp-fg);\n  opacity: 0.9;\n  flex: none;\n  white-space: nowrap;\n}\n\n.ayp--static .ayp__media[style*='none'] + .ayp__ui .ayp__top {\n  order: -1;\n}\n\n.ayp.is-fullscreen {\n  border-radius: 0;\n}\n\n.ayp.is-fullscreen .ayp__media {\n  object-fit: contain;\n}\n\n@media (max-width: 480px) {\n  .ayp {\n    --ayp-pad: 14px;\n    --ayp-bar-gap: 12px;\n    --ayp-icon-size: 22px;\n    --ayp-title-size: 14px;\n    --ayp-radius: 12px;\n    --ayp-btn: 36px;\n  }\n\n  .ayp__btn--pip {\n    display: none !important;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .ayp *,\n  .ayp *::before,\n  .ayp *::after {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n";document.head.appendChild(s);})();
/*!
 * AyPause — a minimal video & audio player for the web.
 * Supports HTML5 media, YouTube (videos & live) and Twitch (channels & VODs).
 * MIT License
 */
(function (global, factory) {
  if (typeof module === 'object' && typeof module.exports === 'object') {
    module.exports = factory();
  } else {
    global.AyPause = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var global = typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : {});

  function icon(name) {
    return '<span class="material-symbols-rounded" aria-hidden="true">' + name + '</span>';
  }

  var ICONS = {
    play: icon('play_arrow'),
    pause: icon('pause'),
    volume: icon('volume_up'),
    muted: icon('volume_off'),
    fullscreen: icon('fullscreen'),
    exitFullscreen: icon('fullscreen_exit'),
    pip: icon('picture_in_picture_alt'),
    quality: icon('hd'),
    error: icon('error')
  };

  var fontsInjected = false;

  function ensureFonts() {
    if (fontsInjected || typeof document === 'undefined') return;
    fontsInjected = true;
    var symbols = document.createElement('link');
    symbols.rel = 'stylesheet';
    symbols.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block';
    document.head.appendChild(symbols);
    var sans = document.createElement('link');
    sans.rel = 'stylesheet';
    sans.href = 'https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap';
    document.head.appendChild(sans);
  }

  var PREFS_KEY = 'aypause:prefs';

  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(PREFS_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function savePrefs(patch) {
    try {
      var prefs = loadPrefs();
      for (var key in patch) prefs[key] = patch[key];
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  var MODES = ['video', 'audio', 'live', 'radio'];
  var idCounter = 0;

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return '0:00';
    var total = Math.floor(seconds);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    if (h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    return m + ':' + String(s).padStart(2, '0');
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function Emitter() {
    this._handlers = {};
  }

  Emitter.prototype.on = function (name, handler) {
    if (!this._handlers[name]) this._handlers[name] = [];
    this._handlers[name].push(handler);
    var self = this;
    return function () {
      var list = self._handlers[name];
      var index = list.indexOf(handler);
      if (index !== -1) list.splice(index, 1);
    };
  };

  Emitter.prototype.emit = function (name, detail) {
    var list = this._handlers[name];
    if (!list) return;
    for (var i = 0; i < list.length; i++) {
      try { list[i](detail); } catch (e) {}
    }
  };

  function loadScript(src, globalKey) {
    if (loadScript._cache[src]) return loadScript._cache[src];
    loadScript._cache[src] = new Promise(function (resolve, reject) {
      if (global[globalKey]) return resolve(global[globalKey]);
      var script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = function () {
        if (global[globalKey]) return resolve(global[globalKey]);
        reject(new Error('AyPause: ' + globalKey + ' failed to load.'));
      };
      script.onerror = function () {
        delete loadScript._cache[src];
        reject(new Error('AyPause: could not load ' + src));
      };
      document.head.appendChild(script);
    });
    return loadScript._cache[src];
  }

  function parseYouTubeId(source) {
    if (/^[\w-]{11}$/.test(source)) return source;
    try {
      var url = new URL(source, location.href);
      var host = url.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') return url.pathname.slice(1).split('/')[0] || null;
      if (host === 'youtube.com' || host === 'm.youtube.com' ||
          host === 'music.youtube.com' || host === 'youtube-nocookie.com' ||
          host.endsWith('.youtube.com')) {
        var v = url.searchParams.get('v');
        if (v) return v;
        var match = url.pathname.match(/\/(embed|live|shorts|v)\/([\w-]{11})/);
        if (match) return match[2];
      }
    } catch (e) {}
    return null;
  }

  function parseTwitchSource(source) {
    try {
      var url = new URL(source, 'https://twitch.tv');
      var host = url.hostname.replace(/^www\./, '');
      if (host === 'player.twitch.tv') {
        var channel = url.searchParams.get('channel');
        var video = url.searchParams.get('video');
        if (video) return { video: video };
        if (channel) return { channel: channel };
        return null;
      }
      if (host === 'twitch.tv' || host.endsWith('.twitch.tv')) {
        var parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] === 'videos' && parts[1]) return { video: parts[1] };
        if (parts[0] === 'videos') return { video: 'v' + (url.pathname.match(/videos\/v?(\d+)/) || [])[1] };
        if (parts[1] === 'videos' && parts[2]) return { video: 'v' + parts[2].replace(/^v/, '') };
        if (parts[1] === 'clip' && parts[2]) return null;
        if (parts[0] === 'video' && parts[1]) return { video: 'v' + parts[1].replace(/^v/, '') };
        if (parts[0] && /^\d+$/.test(parts[0])) return { video: 'v' + parts[0] };
        if (parts[0]) return { channel: parts[0] };
      }
    } catch (e) {}
    if (/^\d+$/.test(source)) return { video: 'v' + source };
    if (/^v\d+$/.test(source)) return { video: source };
    if (/^[A-Za-z0-9_]{3,25}$/.test(source)) return { channel: source };
    return null;
  }

  function Html5Adapter(media) {
    this._isAyPauseAdapter = true;
    this.kind = 'html5';
    this.el = media;
    this.canSeek = true;
    this.canPip = media.tagName.toLowerCase() === 'video';
    this.canClick = true;
    this.canBuffer = true;
    this.canSpeed = true;
    this.suggestedMode = media.tagName.toLowerCase() === 'video' ? 'video' : 'audio';
    this._media = media;
  }

  Html5Adapter.prototype = {
    constructor: Html5Adapter,
    on: function (name, handler) { this._media.addEventListener(name, handler); },
    play: function () {
      var attempt = this._media.play();
      return attempt && attempt.catch ? attempt : Promise.resolve();
    },
    pause: function () { this._media.pause(); },
    paused: function () { return this._media.paused || this._media.ended; },
    duration: function () { return isFinite(this._media.duration) ? this._media.duration : 0; },
    currentTime: function () { return this._media.currentTime || 0; },
    seekTo: function (seconds) {
      if (!isFinite(this._media.duration)) return;
      this._media.currentTime = clamp(seconds, 0, this._media.duration);
    },
    muted: function () { return this._media.muted || this._media.volume === 0; },
    setMuted: function (value) { this._media.muted = !!value; },
    volume: function () { return this._media.volume; },
    setVolume: function (value) { this._media.volume = clamp(value, 0, 1); },
    setLoop: function (value) { this._media.loop = !!value; },
    setPoster: function (value) { this._media.poster = value; },
    setSpeed: function (value) { this._media.playbackRate = clamp(value, 0.25, 4); },
    getSpeed: function () { return this._media.playbackRate || 1; },
    buffered: function () {
      var b = this._media.buffered;
      if (!b || !b.length || !isFinite(this._media.duration)) return 0;
      return (b.end(b.length - 1) / this._media.duration) * 100;
    },
    enterPip: function () { this._media.requestPictureInPicture(); },
    exitPip: function () { return document.exitPictureInPicture(); },
    destroy: function () {}
  };

  var ytApiPromise = null;

  function loadYouTubeApi() {
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise(function (resolve, reject) {
      if (global.YT && global.YT.Player) return resolve(global.YT);
      ['https://www.youtube.com', 'https://i.ytimg.com'].forEach(function (href) {
        if (document.querySelector('link[rel="preconnect"][href="' + href + '"]')) return;
        var link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = href;
        document.head.appendChild(link);
      });
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        ytApiPromise = null;
        reject(new Error('YouTube IFrame API did not load in 12 s — youtube.com may be blocked or throttled on this network. Use AyPause.fromStream() with direct stream URLs (e.g. from yt-dlp) instead.'));
      }, 12000);
      var previous = global.onYouTubeIframeAPIReady;
      global.onYouTubeIframeAPIReady = function () {
        if (previous) previous();
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(global.YT);
      };
      var script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        ytApiPromise = null;
        reject(new Error('AyPause: could not load the YouTube IFrame API — youtube.com may be blocked on this network. Use AyPause.fromStream() with direct stream URLs (e.g. from yt-dlp) instead.'));
      };
      document.head.appendChild(script);
    });
    return ytApiPromise;
  }

  function YouTubeAdapter(videoId, options) {
    this._isAyPauseAdapter = true;
    this.kind = 'youtube';
    this.canSeek = true;
    this.canPip = false;
    this.canClick = true;
    this.canBuffer = false;
    this.canSpeed = true;
    this.suggestedMode = options && options.mode === 'live' ? 'live' : 'video';
    this.isLiveStream = this.suggestedMode === 'live';
    this._state = -1;
    this._ready = false;
    this._pendingSpeed = null;
    this._pendingVolume = null;
    this._pendingMuted = null;
    this._autoplayWanted = !!(options && options.autoplay);
    this._emitter = new Emitter();
    this._duration = this.isLiveStream ? Infinity : 0;
    this.el = el('div', 'ayp__provider ayp__provider--youtube');
    this._containerId = 'ayp-yt-' + (++idCounter) + '-' + Date.now();
    this.el.id = this._containerId;
    this._build(videoId, options || {});
  }

  YouTubeAdapter.prototype._build = function (videoId, options) {
    var self = this;
    var playerVars = {
      autoplay: options.autoplay ? 1 : 0,
      mute: (options.muted || (options.autoplay && options.autoplayMuted)) ? 1 : 0,
      controls: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      disablekb: 1,
      iv_load_policy: 3,
      cc_load_policy: 0,
      fs: 0
    };
    if (options.start != null) playerVars.start = options.start;

    loadYouTubeApi().then(function (YT) {
      if (self._destroyed) return;
      self._player = new YT.Player(self._containerId, {
        videoId: videoId,
        width: '100%',
        height: '100%',
        playerVars: playerVars,
        events: {
          onReady: function () {
            self._ready = true;
            try {
              if (self._player.setOption) self._player.setOption('captions', 'track', {});
            } catch (e) {}
            var iframe = self._player.getIframe ? self._player.getIframe() : null;
            if (iframe) {
              iframe.className = 'ayp__yt-iframe';
              iframe.removeAttribute('width');
              iframe.removeAttribute('height');
            }
            self._poll();
            if (self._pendingSpeed != null) {
              self.setSpeed(self._pendingSpeed);
              self._pendingSpeed = null;
            }
            if (self._pendingVolume != null) self.setVolume(self._pendingVolume);
            if (self._pendingMuted != null) self.setMuted(self._pendingMuted);
            if (self._autoplayWanted) {
              var attempt = self.play();
              if (attempt && attempt.catch) attempt.catch(function () {});
            }
            self._emitter.emit('volumechange');
            self._emitter.emit('durationchange');
            self._emitter.emit('ready');
          },
          onStateChange: function (event) {
            var previous = self._state;
            self._state = event.data;
            if (event.data === 1 && previous !== 1) self._emitter.emit('play');
            if ((event.data === 2 || event.data === 5) && previous === 1) self._emitter.emit('pause');
            if (event.data === 0) self._emitter.emit('ended');
          },
          onError: function (event) {
            var code = event && event.data;
            var codes = {
              2: 'YouTube: invalid video id',
              5: 'YouTube: HTML5 player error',
              100: 'YouTube: video not found or private',
              101: 'YouTube: the owner does not allow embedding this video',
              150: 'YouTube: the owner does not allow embedding this video'
            };
            self._emitter.emit('error', { message: codes[code] || 'YouTube playback error', code: code });
          }
        }
      });
    }).catch(function (error) {
      self._emitter.emit('error', { message: error.message });
    });

    this._pollTimer = setInterval(function () { self._poll(); }, 250);
  };

  YouTubeAdapter.prototype._poll = function () {
    if (!this._player || !this._player.getCurrentTime) return;
    try {
      this._emitter.emit('timeupdate');
      var duration = this.isLiveStream ? Infinity : (this._player.getDuration() || 0);
      if (duration === 0 && this._state === 1 && !this._liveConfirmed) {
        this._liveConfirmed = true;
        this.isLiveStream = true;
        this._duration = Infinity;
        this._emitter.emit('livechange', { live: true });
        this._emitter.emit('durationchange');
        return;
      }
      if (duration !== this._duration) {
        this._duration = duration;
        this._emitter.emit('durationchange');
      }
    } catch (e) {}
  };

  YouTubeAdapter.prototype.on = function (name, handler) { return this._emitter.on(name, handler); };
  YouTubeAdapter.prototype.play = function () {
    if (this._player && this._player.playVideo) this._player.playVideo();
    else this._autoplayWanted = true;
    return Promise.resolve();
  };
  YouTubeAdapter.prototype.pause = function () {
    if (this._player && this._player.pauseVideo) this._player.pauseVideo();
  };
  YouTubeAdapter.prototype.paused = function () {
    return this._state !== 1 && this._state !== 3;
  };
  YouTubeAdapter.prototype.duration = function () {
    if (this.isLiveStream) return Infinity;
    try { return (this._player && this._player.getDuration) ? (this._player.getDuration() || 0) : 0; }
    catch (e) { return 0; }
  };
  YouTubeAdapter.prototype.currentTime = function () {
    try { return (this._player && this._player.getCurrentTime) ? this._player.getCurrentTime() : 0; }
    catch (e) { return 0; }
  };
  YouTubeAdapter.prototype.seekTo = function (seconds) {
    if (this.isLiveStream) return;
    if (this._player && this._player.seekTo) this._player.seekTo(Math.max(0, seconds), true);
  };
  YouTubeAdapter.prototype.muted = function () {
    try { return this._player && this._player.isMuted ? this._player.isMuted() : false; }
    catch (e) { return false; }
  };
  YouTubeAdapter.prototype.setMuted = function (value) {
    if (!this._ready) { this._pendingMuted = !!value; return; }
    if (!this._player) return;
    if (value && this._player.mute) this._player.mute();
    if (!value && this._player.unMute) this._player.unMute();
    this._emitter.emit('volumechange');
  };
  YouTubeAdapter.prototype.volume = function () {
    try { return this._player && this._player.getVolume ? this._player.getVolume() / 100 : 1; }
    catch (e) { return 1; }
  };
  YouTubeAdapter.prototype.setVolume = function (value) {
    var target = clamp(value, 0, 1);
    if (!this._ready) { this._pendingVolume = target; return; }
    if (this._player && this._player.setVolume) {
      this._player.setVolume(Math.round(target * 100));
      if (target > 0 && this._player.isMuted && this._player.isMuted()) this._player.unMute();
      this._emitter.emit('volumechange');
    }
  };
  YouTubeAdapter.prototype.setLoop = function (value) { this._loop = !!value; };
  YouTubeAdapter.prototype.setPoster = function () {};
  YouTubeAdapter.prototype.getQualityLevels = function () {
    try {
      return (this._player && this._player.getAvailableQualityLevels)
        ? (this._player.getAvailableQualityLevels() || [])
        : [];
    } catch (e) { return []; }
  };
  YouTubeAdapter.prototype.setQuality = function (value) {
    try {
      if (this._player && this._player.setPlaybackQuality) this._player.setPlaybackQuality(value);
    } catch (e) {}
  };
  YouTubeAdapter.prototype.setSpeed = function (value) {
    if (!this._ready) { this._pendingSpeed = clamp(value, 0.25, 2); return; }
    try { if (this._player && this._player.setPlaybackRate) this._player.setPlaybackRate(clamp(value, 0.25, 2)); }
    catch (e) {}
  };
  YouTubeAdapter.prototype.getSpeed = function () {
    try { return (this._player && this._player.getPlaybackRate) ? (this._player.getPlaybackRate() || 1) : 1; }
    catch (e) { return 1; }
  };
  YouTubeAdapter.prototype.buffered = function () { return 0; };
  YouTubeAdapter.prototype.destroy = function () {
    this._destroyed = true;
    clearInterval(this._pollTimer);
    try { if (this._player && this._player.destroy) this._player.destroy(); } catch (e) {}
  };

  var twitchEmbedPromise = null;

  function loadTwitchEmbed() {
    if (twitchEmbedPromise) return twitchEmbedPromise;
    twitchEmbedPromise = new Promise(function (resolve, reject) {
      if (global.Twitch && global.Twitch.Embed) return resolve(global.Twitch);
      var script = document.createElement('script');
      script.src = 'https://embed.twitch.tv/embed/v1.js';
      script.async = true;
      script.onload = function () {
        if (global.Twitch && global.Twitch.Embed) return resolve(global.Twitch);
        reject(new Error('AyPause: Twitch Embed API failed to load.'));
      };
      script.onerror = function () {
        twitchEmbedPromise = null;
        reject(new Error('AyPause: could not load the Twitch Embed API.'));
      };
      document.head.appendChild(script);
    });
    return twitchEmbedPromise;
  }

  function TwitchAdapter(source, options) {
    this._isAyPauseAdapter = true;
    this.kind = 'twitch';
    this.canSeek = false;
    this.canPip = false;
    this.canClick = false;
    this.canBuffer = false;
    this.canSpeed = false;
    var target = typeof source === 'string' ? parseTwitchSource(source) : source;
    if (!target) throw new Error('AyPause: could not parse a Twitch channel or video from "' + source + '".');
    this._target = target;
    this.suggestedMode = target.video ? 'video' : 'live';
    this._playing = false;
    this._online = null;
    this._emitter = new Emitter();
    this.el = el('div', 'ayp__provider ayp__provider--twitch');
    this._containerId = 'ayp-tw-' + (++idCounter) + '-' + Date.now();
    this.el.id = this._containerId;
    this._build(options || {});
  }

  TwitchAdapter.prototype._build = function (options) {
    var self = this;
    var embedOptions = {
      width: '100%',
      height: '100%',
      layout: 'video',
      theme: 'dark',
      autoplay: !!options.autoplay,
      muted: !!options.muted,
      parent: [location.hostname || 'localhost']
    };
    if (this._target.channel) embedOptions.channel = this._target.channel;
    if (this._target.video) embedOptions.video = this._target.video;

    loadTwitchEmbed().then(function (Twitch) {
      if (self._destroyed) return;
      self._embed = new Twitch.Embed(self._containerId, embedOptions);
      self._embed.addEventListener(Twitch.Embed.VIDEO_READY, function () {
        self._player = self._embed.getPlayer();
        self._player.addEventListener(Twitch.Player.PLAY, function () {
          self._playing = true;
          self._emitter.emit('play');
        });
        self._player.addEventListener(Twitch.Player.PAUSE, function () {
          self._playing = false;
          self._emitter.emit('pause');
        });
        self._player.addEventListener(Twitch.Player.ONLINE, function () {
          self._online = true;
          self._emitter.emit('livechange', { live: true });
        });
        self._player.addEventListener(Twitch.Player.OFFLINE, function () {
          self._online = false;
          self._playing = false;
          self._emitter.emit('livechange', { live: false });
        });
        self._emitter.emit('volumechange');
        self._emitter.emit('ready');
      });
    }).catch(function (error) {
      self._emitter.emit('error', { message: error.message });
    });
  };

  TwitchAdapter.prototype.on = function (name, handler) { return this._emitter.on(name, handler); };
  TwitchAdapter.prototype.play = function () {
    if (this._player) { this._player.play(); }
    return Promise.resolve();
  };
  TwitchAdapter.prototype.pause = function () {
    if (this._player) this._player.pause();
  };
  TwitchAdapter.prototype.paused = function () { return !this._playing; };
  TwitchAdapter.prototype.duration = function () { return Infinity; };
  TwitchAdapter.prototype.currentTime = function () { return 0; };
  TwitchAdapter.prototype.seekTo = function () {};
  TwitchAdapter.prototype.muted = function () {
    try { return this._player && this._player.getMuted ? this._player.getMuted() : false; }
    catch (e) { return false; }
  };
  TwitchAdapter.prototype.setMuted = function (value) {
    if (this._player) {
      this._player.setMuted(!!value);
      this._emitter.emit('volumechange');
    }
  };
  TwitchAdapter.prototype.volume = function () {
    try { return this._player && this._player.getVolume ? this._player.getVolume() : 1; }
    catch (e) { return 1; }
  };
  TwitchAdapter.prototype.setVolume = function (value) {
    if (this._player) {
      this._player.setVolume(clamp(value, 0, 1));
      this._emitter.emit('volumechange');
    }
  };
  TwitchAdapter.prototype.setLoop = function () {};
  TwitchAdapter.prototype.setPoster = function () {};
  TwitchAdapter.prototype.buffered = function () { return 0; };
  TwitchAdapter.prototype.destroy = function () {
    this._destroyed = true;
    try { if (this._embed && this._embed.getPlayer) { this._embed.getPlayer().pause(); } } catch (e) {}
  };

  var DEFAULTS = {
    mode: 'auto',
    title: '',
    autoplay: false,
    muted: false,
    volume: 1,
    loop: false,
    playsInline: true,
    poster: '',
    start: null,
    hideDelay: 2500,
    showTime: true,
    controls: 'auto',
    remember: true,
    speeds: [0.5, 0.75, 1, 1.25, 1.5, 2],
    pip: true,
    fullscreen: true,
    keyboard: true,
    accent: null
  };

  function AyPause(target, options) {
    if (!(this instanceof AyPause)) return new AyPause(target, options);

    if (target && target._isAyPauseAdapter) {
      this.adapter = target;
    } else if (typeof target === 'string' || (target && (target.tagName === 'VIDEO' || target.tagName === 'AUDIO'))) {
      this.adapter = new Html5Adapter(typeof target === 'string' ? document.querySelector(target) : target);
    } else {
      throw new Error('AyPause: pass a <video>/<audio> element, a CSS selector, or use AyPause.fromYouTube / AyPause.fromTwitch.');
    }
    if (!this.adapter || !this.adapter.el) {
      throw new Error('AyPause: media element not found.');
    }

    this.options = Object.assign({}, DEFAULTS, options || {});
    this._handlers = {};
    this._hideTimer = null;
    this._destroyed = false;
    this._scrubbing = false;
    this.media = this.adapter.kind === 'html5' ? this.adapter.el : null;
    this.provider = this.adapter.kind;

    var requested = this.options.mode;
    this.mode = MODES.indexOf(requested) !== -1 ? requested : this.adapter.suggestedMode;
    this.isLive = this.mode === 'live' || this.mode === 'radio';

    this._build();
    this._applyOptions();
    this._bind();
    this._detectLive();
    this._collectHtml5Sources();
    if (this.provider === 'youtube') {
      var self = this;
      this.adapter.on('ready', function () { self._initYouTubeQuality(); });
    }

    if (this.options.autoplay) {
      var attempt = this.adapter.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
    }
  }

  AyPause.prototype._build = function () {
    var adapter = this.adapter;
    ensureFonts();
    if (!adapter.el.parentNode && typeof document !== 'undefined' && document.body) {
      document.body.appendChild(adapter.el);
    }
    var container = el('div', 'ayp ayp--' + this.mode + ' ayp--' + adapter.kind);
    adapter.el.parentNode.insertBefore(container, adapter.el);
    container.appendChild(adapter.el);
    adapter.el.classList.add('ayp__media');
    if (adapter.kind === 'html5' && adapter.el.tagName.toLowerCase() === 'video') {
      adapter.el.setAttribute('playsinline', '');
    }

    this.container = container;
    this.title = this.options.title || this._defaultTitle();

    var ui = el('div', 'ayp__ui');
    var top = el('div', 'ayp__top');
    this.liveBadge = el('span', 'ayp__live', '<i class="ayp__live-dot"></i><span class="ayp__live-text">LIVE</span>');
    this.titleLabel = el('span', 'ayp__title');
    this.titleLabel.textContent = this.title;
    top.appendChild(this.liveBadge);
    top.appendChild(this.titleLabel);

    var controls = el('div', 'ayp__controls');

    this.playBtn = el('button', 'ayp__btn ayp__btn--play', ICONS.play);
    this.playBtn.type = 'button';
    this.playBtn.setAttribute('aria-label', 'Play');

    this.seek = el('div', 'ayp__seek');
    this.seekTrack = el('div', 'ayp__seek-track');
    this.seekFill = el('div', 'ayp__seek-fill');
    this.seekThumb = el('div', 'ayp__seek-thumb');
    this.seekTrack.appendChild(this.seekFill);
    this.seekTrack.appendChild(this.seekThumb);
    this.seek.appendChild(this.seekTrack);
    this.seek.setAttribute('aria-label', 'Seek');
    this.seekTime = el('span', 'ayp__seek-time', '0:00');

    this.timeLabel = el('span', 'ayp__time');

    this.speedBtn = el('button', 'ayp__btn ayp__btn--speed', '1&#215;');
    this.speedBtn.type = 'button';
    this.speedBtn.setAttribute('aria-label', 'Playback speed');

    this.speedMenu = el('div', 'ayp__menu');
    var speeds = Array.isArray(this.options.speeds) && this.options.speeds.length
      ? this.options.speeds : DEFAULTS.speeds;
    for (var s = 0; s < speeds.length; s++) {
      var rate = speeds[s];
      var item = el('button', 'ayp__menu-item', rate + '&#215;');
      item.type = 'button';
      item.dataset.rate = rate;
      this.speedMenu.appendChild(item);
    }

    this.muteBtn = el('button', 'ayp__btn ayp__btn--mute', ICONS.volume);
    this.muteBtn.type = 'button';
    this.muteBtn.setAttribute('aria-label', 'Mute');

    this.qualityBtn = el('button', 'ayp__btn ayp__btn--quality', ICONS.quality);
    this.qualityBtn.type = 'button';
    this.qualityBtn.setAttribute('aria-label', 'Quality');
    this.qualityBtn.style.display = 'none';

    this.qualityMenu = el('div', 'ayp__menu');

    this.pipBtn = el('button', 'ayp__btn ayp__btn--pip', ICONS.pip);
    this.pipBtn.type = 'button';
    this.pipBtn.setAttribute('aria-label', 'Picture in picture');

    this.fsBtn = el('button', 'ayp__btn ayp__btn--fs', ICONS.fullscreen);
    this.fsBtn.type = 'button';
    this.fsBtn.setAttribute('aria-label', 'Fullscreen');

    controls.appendChild(this.playBtn);
    controls.appendChild(this.seek);
    controls.appendChild(this.timeLabel);
    controls.appendChild(this.muteBtn);
    controls.appendChild(this.qualityBtn);
    controls.appendChild(this.speedBtn);
    controls.appendChild(this.pipBtn);
    controls.appendChild(this.fsBtn);

    ui.appendChild(top);
    ui.appendChild(controls);
    container.appendChild(ui);
    this.ui = ui;
    container.appendChild(this.speedMenu);
    container.appendChild(this.qualityMenu);

    if (adapter.kind === 'youtube') {
      this.catcher = el('div', 'ayp__catcher');
      container.insertBefore(this.catcher, ui);
    }
  };

  AyPause.prototype._defaultTitle = function () {
    if (this.provider === 'youtube') return 'YouTube video';
    if (this.provider === 'twitch') {
      return this.adapter._target && this.adapter._target.channel
        ? this.adapter._target.channel
        : 'Twitch video';
    }
    var source = (this.media && (this.media.currentSrc || this.media.src)) || '';
    if (!source) return this.mode === 'radio' ? 'Radio' : 'Media';
    try {
      var path = decodeURIComponent(source.split('?')[0].split('#')[0]);
      return path.substring(path.lastIndexOf('/') + 1) || 'Media';
    } catch (e) {
      return 'Media';
    }
  };

  AyPause.prototype._applyOptions = function () {
    var adapter = this.adapter;
    var o = this.options;

    if (o.poster) this.setPoster(o.poster);
    adapter.setLoop && adapter.setLoop(o.loop);
    if (o.muted) adapter.setMuted(true);
    else adapter.setVolume(clamp(o.volume, 0, 1));
    if (o.accent) this.container.style.setProperty('--ayp-accent', o.accent);

    var showSeek = !this.isLive && adapter.canSeek;
    this.seek.style.display = showSeek ? '' : 'none';
    this.liveBadge.style.display = this.isLive ? '' : 'none';

    this.pipBtn.style.display =
      o.pip && adapter.canPip && ('pictureInPictureEnabled' in document) ? '' : 'none';

    this.fsBtn.style.display = o.fullscreen && ('fullscreenEnabled' in document) ? '' : 'none';
    this.timeLabel.style.display = o.showTime && !this.isLive ? '' : 'none';

    var canSpeed = adapter.canSpeed !== false;
    this.speedBtn.style.display = canSpeed && (this.mode !== 'radio') ? '' : 'none';
    if (canSpeed && o.remember) {
      var prefs = loadPrefs();
      if (typeof prefs.speed === 'number') this.setSpeed(prefs.speed);
    }

    if (adapter.kind === 'twitch') {
      this.playBtn.style.display = 'none';
      this.muteBtn.style.display = 'none';
      this.timeLabel.style.display = 'none';
    }

    if (o.remember) {
      var stored = loadPrefs();
      if (typeof stored.volume === 'number' && !o.muted) adapter.setVolume(clamp(stored.volume, 0, 1));
      if (typeof stored.muted === 'boolean') adapter.setMuted(stored.muted);
    }

    if (this.mode === 'audio' || this.mode === 'radio') {
      if (adapter.kind === 'html5' && adapter.el.tagName.toLowerCase() === 'video') {
        adapter.el.style.display = 'none';
      }
      this.container.classList.add('ayp--no-video');
    }

    if (this.mode === 'video' || this.mode === 'live') {
      this.container.classList.add('ayp--overlay');
    } else {
      this.container.classList.add('ayp--static');
    }
  };

  AyPause.prototype._detectLive = function () {
    var self = this;
    if (this.isLive) return;
    this.adapter.on('durationchange', function () {
      if (self._destroyed) return;
      var duration = self.adapter.duration();
      if (duration === Infinity && !self.isLive) {
        self._switchToLive();
      }
    });
    this.adapter.on('livechange', function (detail) {
      if (self._destroyed) return;
      if (detail && detail.live === false) {
        self.liveBadge.classList.add('is-offline');
        var text = self.liveBadge.querySelector('.ayp__live-text');
        if (text) text.textContent = 'OFFLINE';
      } else {
        self.liveBadge.classList.remove('is-offline');
        var label = self.liveBadge.querySelector('.ayp__live-text');
        if (label) label.textContent = 'LIVE';
      }
    });
    if (this.adapter.kind === 'html5') {
      this.adapter.on('durationchange', function () {
        if (self.adapter._media.duration === Infinity && !self.isLive) self._switchToLive();
      });
    }
  };

  AyPause.prototype._switchToLive = function () {
    this.isLive = true;
    this.container.classList.remove('ayp--video', 'ayp--audio');
    this.container.classList.add('ayp--live');
    this.seek.style.display = 'none';
    this.liveBadge.style.display = '';
    this.timeLabel.style.display = 'none';
    this._emit('modechange', { mode: 'live' });
  };

  AyPause.prototype._bind = function () {
    var self = this;
    var adapter = this.adapter;
    var container = this.container;

    if (typeof adapter.on === 'function') {
      adapter.on('error', function (err) {
        var link = self.provider === 'youtube' ? (self._youtubeWatchUrl || null) : null;
        self.showError(err && err.message ? err.message : 'Playback error', link);
      });
    }

    this._on(this.playBtn, 'click', function (event) {
      event.stopPropagation();
      self.togglePlay();
    });
    this._on(this.muteBtn, 'click', function (event) {
      event.stopPropagation();
      self.toggleMute();
    });
    this._on(this.speedBtn, 'click', function (event) {
      event.stopPropagation();
      self.toggleSpeedMenu();
    });
    this._on(this.speedMenu, 'click', function (event) {
      var item = event.target.closest ? event.target.closest('.ayp__menu-item') : null;
      if (!item) return;
      event.stopPropagation();
      self.setSpeed(parseFloat(item.dataset.rate));
      self._toggleMenu(self.speedMenu, false);
    });
    this._on(this.qualityBtn, 'click', function (event) {
      event.stopPropagation();
      self.toggleQualityMenu();
    });
    this._on(this.qualityMenu, 'click', function (event) {
      var item = event.target.closest ? event.target.closest('.ayp__menu-item') : null;
      if (!item) return;
      event.stopPropagation();
      var index = Array.prototype.indexOf.call(self.qualityMenu.children, item);
      var quality = self._qualities && self._qualities[index];
      if (quality) self.setQuality(quality);
      self._toggleMenu(self.qualityMenu, false);
    });
    this._on(document, 'click', function (event) {
      if (self._openMenu && !self._openMenu.contains(event.target) &&
          event.target !== self.speedBtn && event.target !== self.qualityBtn) {
        self._openMenu.classList.remove('is-open');
        self._openMenu = null;
        self.container.classList.remove('is-menu-open');
      }
    });
    this._on(this.pipBtn, 'click', function (event) {
      event.stopPropagation();
      self.togglePip();
    });
    this._on(this.fsBtn, 'click', function (event) {
      event.stopPropagation();
      self.toggleFullscreen();
    });

    this._on(this.seek, 'pointerdown', function (event) {
      if (self.isLive || !adapter.canSeek) return;
      self._scrubbing = true;
      self.seek.classList.add('is-scrubbing');
      self.seek.setPointerCapture(event.pointerId);
      self._seekFromPointer(event);
    });
    this._on(this.seek, 'pointermove', function (event) {
      if (self._scrubbing) self._seekFromPointer(event);
      else self._previewFromPointer(event);
    });
    this._on(this.seek, 'pointerup', function (event) {
      self._scrubbing = false;
      self.seek.classList.remove('is-scrubbing');
      self._seekFromPointer(event);
    });
    this._on(this.seek, 'pointerleave', function () {
      self.seekTime.style.opacity = '';
    });

    adapter.on('play', function () {
      if (self.posterOverlay) self.posterOverlay.classList.add('is-hidden');
      self._syncPlaying();
    });
    adapter.on('pause', function () { self._syncPlaying(); });
    adapter.on('ended', function () {
      if (self.provider === 'youtube' && self.posterOverlay) {
        self.posterOverlay.classList.remove('is-hidden');
      }
      self._syncPlaying();
      self._showControls();
    });
    adapter.on('timeupdate', function () { self._syncTime(); });
    adapter.on('volumechange', function () { self._syncVolume(); });

    var stage = this.catcher || adapter.el;
    if (this.mode === 'video' || this.mode === 'live') {
      this._on(stage, 'click', function () {
        if (adapter.canClick) self.togglePlay();
      });
      this._on(stage, 'dblclick', function () {
        if (adapter.canClick && self.options.fullscreen) self.toggleFullscreen();
      });
    }

    this._on(container, 'mousemove', function () {
      if (self.mode === 'video' || self.mode === 'live') self._showControls();
    });
    this._on(container, 'mouseleave', function () {
      if ((self.mode === 'video' || self.mode === 'live') && !adapter.paused()) self._scheduleHide();
    });

    document.addEventListener('fullscreenchange', this._fsChange = function () {
      var active = document.fullscreenElement === self.container;
      self.container.classList.toggle('is-fullscreen', active);
      self.fsBtn.innerHTML = active ? ICONS.exitFullscreen : ICONS.fullscreen;
      self.fsBtn.setAttribute('aria-label', active ? 'Exit fullscreen' : 'Fullscreen');
      self._emit('fullscreenchange', { fullscreen: active });
    });

    document.addEventListener('pictureinpicturechange', this._pipChange = function (event) {
      var active = self.media && event.pictureInPictureElement === self.media;
      self.container.classList.toggle('is-pip', active);
      self._emit('pipchange', { pip: active });
    });

    if (this.options.keyboard) {
      this._on(document, 'keydown', function (event) {
        if (!container.contains(document.activeElement) && document.activeElement !== document.body) return;
        self._handleKey(event);
      });
      container.setAttribute('tabindex', '0');
    }

    this._syncPlaying();
    this._syncVolume();
    this._syncTime();
  };

  AyPause.prototype._handleKey = function (event) {
    var adapter = this.adapter;
    switch (event.key) {
      case ' ':
      case 'k':
      case 'K':
        event.preventDefault();
        this.togglePlay();
        break;
      case 'ArrowRight':
        if (!this.isLive && adapter.canSeek) { event.preventDefault(); this.seekBy(5); }
        break;
      case 'ArrowLeft':
        if (!this.isLive && adapter.canSeek) { event.preventDefault(); this.seekBy(-5); }
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.setVolume(clamp(adapter.volume() + 0.1, 0, 1));
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.setVolume(clamp(adapter.volume() - 0.1, 0, 1));
        break;
      case 'm':
      case 'M':
        this.toggleMute();
        break;
      case 'f':
      case 'F':
        if (this.options.fullscreen) this.toggleFullscreen();
        break;
      case 'p':
      case 'P':
        if (this.options.pip && adapter.canPip) this.togglePip();
        break;
    }
  };

  AyPause.prototype._seekFromPointer = function (event) {
    if (!this.adapter.canSeek) return;
    var rect = this.seekTrack.getBoundingClientRect();
    var ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    var duration = this.adapter.duration();
    if (isFinite(duration) && duration > 0) {
      this.adapter.seekTo(ratio * duration);
      this.seekFill.style.width = (ratio * 100) + '%';
      this.seekThumb.style.left = (ratio * 100) + '%';
    }
  };

  AyPause.prototype._previewFromPointer = function (event) {
    var rect = this.seekTrack.getBoundingClientRect();
    var ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    this.seekTime.textContent = formatTime(ratio * (this.adapter.duration() || 0));
    this.seekTime.style.left = (ratio * rect.width) + 'px';
    this.seekTime.style.opacity = '1';
  };

  AyPause.prototype._syncPlaying = function () {
    var playing = !this.adapter.paused();
    this.container.classList.toggle('is-playing', playing);
    this.playBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
    this.playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    if (playing && (this.mode === 'video' || this.mode === 'live')) {
      this._scheduleHide();
    } else {
      this._showControls();
    }
  };

  AyPause.prototype._syncTime = function () {
    if (this.isLive || !this.adapter.canSeek) return;
    var current = this.adapter.currentTime();
    var duration = this.adapter.duration();
    var pct = duration > 0 ? (current / duration) * 100 : 0;
    this.seekFill.style.width = pct + '%';
    this.seekThumb.style.left = pct + '%';
    this.timeLabel.textContent = formatTime(current) + ' / ' + formatTime(duration);
    if (this.adapter.canBuffer) {
      this.seekFill.style.setProperty('--ayp-buffered', this.adapter.buffered() + '%');
    }
  };

  AyPause.prototype._syncVolume = function () {
    var muted = this.adapter.muted() || this.adapter.volume() === 0;
    this.muteBtn.innerHTML = muted ? ICONS.muted : ICONS.volume;
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
    this.container.classList.toggle('is-muted', muted);
    if (this.options.remember) savePrefs({ volume: this.adapter.volume(), muted: muted });
  };

  AyPause.prototype._showControls = function () {
    if (this._hideTimer) {
      clearTimeout(this._hideTimer);
      this._hideTimer = null;
    }
    this.container.classList.remove('is-controls-hidden');
  };

  AyPause.prototype._scheduleHide = function () {
    if (this.options.controls === 'always' || this._menuOpen) return;
    var self = this;
    this._showControls();
    this._hideTimer = setTimeout(function () {
      self.container.classList.add('is-controls-hidden');
    }, this.options.hideDelay);
  };

  AyPause.prototype._on = function (target, type, handler) {
    target.addEventListener(type, handler);
    if (!this._bound) this._bound = [];
    this._bound.push([target, type, handler]);
  };

  AyPause.prototype._emit = function (name, detail) {
    var list = this._handlers[name];
    if (!list) return;
    for (var i = 0; i < list.length; i++) {
      try { list[i](detail); } catch (e) {}
    }
  };

  AyPause.prototype.on = function (name, handler) {
    if (!this._handlers[name]) this._handlers[name] = [];
    this._handlers[name].push(handler);
    var self = this;
    return function () {
      var list = self._handlers[name];
      var index = list.indexOf(handler);
      if (index !== -1) list.splice(index, 1);
    };
  };

  AyPause.prototype.play = function () {
    var attempt = this.adapter.play();
    if (attempt && attempt.catch) return attempt;
    return Promise.resolve();
  };

  AyPause.prototype.pause = function () {
    this.adapter.pause();
  };

  AyPause.prototype.togglePlay = function () {
    if (this.adapter.paused()) return this.play();
    this.pause();
  };

  AyPause.prototype.seekTo = function (seconds) {
    if (this.isLive || !this.adapter.canSeek) return;
    this.adapter.seekTo(seconds);
  };

  AyPause.prototype.seekBy = function (delta) {
    this.seekTo(this.adapter.currentTime() + delta);
  };

  AyPause.prototype.setVolume = function (value) {
    this.adapter.setVolume(clamp(value, 0, 1));
  };

  AyPause.prototype.setMuted = function (muted) {
    this.adapter.setMuted(!!muted);
  };

  AyPause.prototype.toggleMute = function () {
    this.setMuted(!this.adapter.muted());
  };

  AyPause.prototype.setSpeed = function (rate) {
    if (this.adapter.canSpeed === false) return;
    var value = clamp(rate, 0.25, 4);
    this.adapter.setSpeed(value);
    this._updateSpeedLabel(value);
    if (this.options.remember) savePrefs({ speed: value });
  };

  AyPause.prototype.getSpeed = function () {
    return this.adapter.canSpeed === false ? 1 : (this.adapter.getSpeed ? this.adapter.getSpeed() : 1);
  };

  AyPause.prototype._updateSpeedLabel = function (rate) {
    this.speedBtn.innerHTML = rate + '&#215;';
    var items = this.speedMenu.children;
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle('is-active',
        Math.abs(parseFloat(items[i].dataset.rate) - rate) < 0.01);
    }
  };

  AyPause.prototype._toggleSpeedMenu = function (open) {
    this._toggleMenu(this.speedMenu, open);
  };

  AyPause.prototype.toggleSpeedMenu = function () {
    this._toggleMenu(this.speedMenu);
  };

  AyPause.prototype._toggleMenu = function (menu, open) {
    var target = open != null ? open : this._openMenu !== menu;
    if (this._openMenu && this._openMenu !== menu) this._openMenu.classList.remove('is-open');
    this._openMenu = target ? menu : null;
    menu.classList.toggle('is-open', target);
    this.container.classList.toggle('is-menu-open', target);
  };

  AyPause.prototype.toggleQualityMenu = function () {
    this._toggleMenu(this.qualityMenu);
  };

  function youTubeQualityLabel(code) {
    var map = {
      highres: '2160p',
      hd2160: '2160p',
      hd1440: '1440p',
      hd1080: '1080p',
      hd720: '720p',
      large: '480p',
      medium: '360p',
      small: '240p',
      tiny: '144p'
    };
    return map[code] || code;
  }

  AyPause.prototype._fillQualityMenu = function () {
    var items = this.qualityMenu.children;
    while (items.length) this.qualityMenu.removeChild(items[0]);
    for (var i = 0; i < this._qualities.length; i++) {
      var item = el('button', 'ayp__menu-item', this._qualities[i].label);
      item.type = 'button';
      this.qualityMenu.appendChild(item);
    }
    this._markActiveQuality();
  };

  AyPause.prototype._markActiveQuality = function () {
    var items = this.qualityMenu.children;
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle('is-active',
        !!(this._activeQuality && items[i].textContent === this._activeQuality.label));
    }
  };

  AyPause.prototype.setQuality = function (quality) {
    if (!quality) return;
    this._activeQuality = quality;
    this._markActiveQuality();
    if (this.provider === 'youtube') {
      if (this.adapter.setQuality) this.adapter.setQuality(quality.value);
    } else if (quality.url) {
      this._switchHtml5Source(quality.url);
    }
  };

  AyPause.prototype.getQuality = function () {
    return this._activeQuality ? this._activeQuality.label : 'Auto';
  };

  AyPause.prototype._switchHtml5Source = function (url) {
    var media = this.media;
    if (!media || media.getAttribute('src') === url) return;
    var time = media.currentTime || 0;
    var wasPlaying = !media.paused && !media.ended;
    var rate = media.playbackRate;
    var volume = media.volume;
    var muted = media.muted;
    media.src = url;
    var restore = function () {
      media.removeEventListener('loadedmetadata', restore);
      try { media.currentTime = time; } catch (e) {}
      media.playbackRate = rate;
      media.volume = volume;
      media.muted = muted;
      if (wasPlaying) {
        var attempt = media.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
      }
    };
    media.addEventListener('loadedmetadata', restore);
    media.load();
  };

  AyPause.prototype._collectHtml5Sources = function () {
    if (this.provider !== 'html5' || !this.media || !this.qualityBtn) return;
    var entries = [];
    if (Array.isArray(this.options.sources)) {
      entries = this.options.sources;
    } else {
      var nodes = this.media.querySelectorAll('source[data-label]');
      for (var i = 0; i < nodes.length; i++) {
        entries.push({ label: nodes[i].getAttribute('data-label'), url: nodes[i].getAttribute('src') });
      }
    }
    var qualities = [];
    for (var j = 0; j < entries.length; j++) {
      if (entries[j] && entries[j].url && entries[j].label) {
        qualities.push({ label: String(entries[j].label), value: String(entries[j].label), url: entries[j].url });
      }
    }
    if (qualities.length < 2) return;
    this._qualities = qualities;
    this._fillQualityMenu();
    this.qualityBtn.style.display = '';
  };

  AyPause.prototype._initYouTubeQuality = function () {
    if (this.provider !== 'youtube' || !this.qualityBtn) return;
    var levels = this.adapter.getQualityLevels ? this.adapter.getQualityLevels() : [];
    var qualities = [];
    for (var i = 0; i < levels.length; i++) {
      if (levels[i] === 'auto') continue;
      qualities.push({ label: youTubeQualityLabel(levels[i]), value: levels[i] });
    }
    if (!qualities.length) return;
    qualities.push({ label: 'Auto', value: 'auto' });
    this._qualities = qualities;
    this._fillQualityMenu();
    this.qualityBtn.style.display = '';
  };

  AyPause.prototype.toggleFullscreen = function () {
    if (document.fullscreenElement === this.container) {
      document.exitFullscreen();
    } else if (this.container.requestFullscreen) {
      this.container.requestFullscreen();
    }
  };

  AyPause.prototype.togglePip = function () {
    if (!this.adapter.canPip) return;
    if (document.pictureInPictureElement === this.media) {
      this.adapter.exitPip();
    } else if (this.media && this.media.requestPictureInPicture) {
      this.adapter.enterPip();
    }
  };

  AyPause.prototype.setTitle = function (title) {
    this.title = title;
    this.titleLabel.textContent = title;
  };

  AyPause.prototype.setPoster = function (url) {
    this.options.poster = url;
    if (this.adapter.setPoster) this.adapter.setPoster(url);
    if (!url) return;
    if (this.mode === 'audio' || this.mode === 'radio') {
      if (!this.cover) this._buildCover();
      var image = 'url("' + url + '")';
      this.coverBackdrop.style.backgroundImage = image;
      this.coverArt.style.backgroundImage = image;
    } else if (this.provider !== 'html5') {
      if (!this.posterOverlay) this._buildPosterOverlay();
      this.posterOverlay.style.backgroundImage = 'url("' + url + '")';
    }
  };

  AyPause.prototype._buildCover = function () {
    this.cover = el('div', 'ayp__cover');
    this.coverBackdrop = el('div', 'ayp__cover-backdrop');
    this.coverArt = el('div', 'ayp__cover-art');
    this.cover.appendChild(this.coverBackdrop);
    this.cover.appendChild(this.coverArt);
    this.container.insertBefore(this.cover, this.ui);
  };

  AyPause.prototype._buildPosterOverlay = function () {
    this.posterOverlay = el('div', 'ayp__poster');
    var anchor = this.catcher || this.ui;
    this.container.insertBefore(this.posterOverlay, anchor);
  };

  AyPause.prototype.showError = function (message, linkUrl) {
    if (!this.container) return;
    if (this.errorOverlay) {
      this.errorText.textContent = message || 'Playback error';
      if (linkUrl) {
        this.errorLink.href = linkUrl;
        this.errorLink.style.display = '';
      } else {
        this.errorLink.style.display = 'none';
      }
      this.errorOverlay.classList.remove('is-hidden');
      return;
    }
    var overlay = el('div', 'ayp__error');
    var box = el('div', 'ayp__error-box');
    var iconWrap = el('span', 'ayp__error-icon');
    iconWrap.innerHTML = ICONS.error;
    var text = el('span', 'ayp__error-text');
    text.textContent = message || 'Playback error';
    var link = el('a', 'ayp__error-link', 'Open on YouTube');
    link.target = '_blank';
    link.rel = 'noopener';
    if (!linkUrl) link.style.display = 'none';
    box.appendChild(iconWrap);
    box.appendChild(text);
    box.appendChild(link);
    overlay.appendChild(box);
    this.container.appendChild(overlay);
    this.errorOverlay = overlay;
    this.errorText = text;
    this.errorLink = link;
  };

  AyPause.prototype.destroy = function () {
    if (this._destroyed) return;
    this._destroyed = true;
    if (this._hideTimer) clearTimeout(this._hideTimer);
    if (this._bound) {
      for (var i = 0; i < this._bound.length; i++) {
        this._bound[i][0].removeEventListener(this._bound[i][1], this._bound[i][2]);
      }
    }
    document.removeEventListener('fullscreenchange', this._fsChange);
    document.removeEventListener('pictureinpicturechange', this._pipChange);
    this.adapter.destroy();
    var container = this.container;
    var stage = this.adapter.el;
    if (this.adapter.kind === 'html5') {
      container.parentNode.insertBefore(stage, container);
      stage.classList.remove('ayp__media');
      stage.removeAttribute('playsinline');
      stage.style.display = '';
    }
    if (container.parentNode) container.parentNode.removeChild(container);
    this._emit('destroy');
    this._handlers = {};
  };

  AyPause.create = function (target, options) {
    return new AyPause(target, options);
  };

  function resolveMount(mount) {
    if (typeof mount === 'string') return document.querySelector(mount);
    return mount && typeof mount.appendChild === 'function' ? mount : null;
  }

  function mountAdapter(adapter, options) {
    var mount = resolveMount(options && options.mount) || document.body;
    mount.appendChild(adapter.el);
  }

  function addLoadingOverlay(player, adapter) {
    var overlay = el('div', 'ayp__loading');
    overlay.innerHTML = '<span class="ayp__spinner"></span>';
    player.container.appendChild(overlay);
    var done = false;
    var hide = function () {
      if (done) return;
      done = true;
      overlay.classList.add('is-hidden');
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 450);
    };
    adapter.on('ready', hide);
    adapter.on('error', hide);
  }

  AyPause.fromSrc = function (src, options) {
    options = options || {};
    var mode = options.mode;
    var tag = (mode === 'video' || mode === 'live') ? 'video' : 'audio';
    var media = document.createElement(tag);
    media.src = src;
    media.preload = 'metadata';
    mountAdapter({ el: media }, options);
    return new AyPause(media, options);
  };

  function youTubeThumbnail(videoId, callback) {
    var high = 'https://i.ytimg.com/vi/' + videoId + '/maxresdefault.jpg';
    var safe = 'https://i.ytimg.com/vi/' + videoId + '/mqdefault.jpg';
    var img = new Image();
    img.onload = function () { callback(img.naturalWidth > 200 ? high : safe); };
    img.onerror = function () { callback(safe); };
    img.src = high;
  }

  AyPause.fromYouTube = function (source, options) {
    var videoId = parseYouTubeId(source);
    if (!videoId) {
      throw new Error('AyPause: could not parse a YouTube video id from "' + source + '".');
    }
    options = Object.assign({}, options);
    var adapter = new YouTubeAdapter(videoId, options);
    mountAdapter(adapter, options);
    var player = new AyPause(adapter, options);
    player.container.style.aspectRatio = '16 / 9';
    player._youtubeWatchUrl = 'https://www.youtube.com/watch?v=' + videoId;
    addLoadingOverlay(player, adapter);
    if (!options.poster) {
      player.setPoster('https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg');
      youTubeThumbnail(videoId, function (url) { player.setPoster(url); });
    }
    return player;
  };

  AyPause.fromTwitch = function (source, options) {
    options = Object.assign({}, options);
    var adapter = new TwitchAdapter(source, options);
    mountAdapter(adapter, options);
    var player = new AyPause(adapter, options);
    player.container.style.aspectRatio = '16 / 9';
    addLoadingOverlay(player, adapter);
    return player;
  };

  function attachExternalAudio(player, video, audioUrl) {
    var audio = document.createElement('audio');
    audio.src = audioUrl;
    audio.preload = 'auto';
    audio.volume = video.volume;
    audio.muted = video.muted;
    var sync = function () {
      if (!isFinite(video.duration)) return;
      if (Math.abs(audio.currentTime - video.currentTime) > 0.35) {
        try { audio.currentTime = video.currentTime; } catch (e) {}
      }
    };
    video.addEventListener('play', function () {
      sync();
      audio.playbackRate = video.playbackRate;
      var attempt = audio.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
    });
    video.addEventListener('playing', sync);
    video.addEventListener('pause', function () { audio.pause(); });
    video.addEventListener('seeked', function () {
      try { audio.currentTime = video.currentTime; } catch (e) {}
    });
    video.addEventListener('ratechange', function () { audio.playbackRate = video.playbackRate; });
    video.addEventListener('volumechange', function () {
      audio.volume = video.volume;
      audio.muted = video.muted;
    });
    video.addEventListener('ended', function () { audio.pause(); });
    var timer = setInterval(function () {
      if (!video.paused && !video.ended) sync();
    }, 2500);
    var destroy = player.destroy.bind(player);
    player.destroy = function () {
      clearInterval(timer);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      destroy();
    };
  }

  AyPause.fromStream = function (videoUrl, options) {
    options = Object.assign({}, options);
    if (!videoUrl) throw new Error('AyPause.fromStream: pass a direct video URL (e.g. from yt-dlp).');
    var video = document.createElement('video');
    video.src = videoUrl;
    video.preload = 'metadata';
    video.setAttribute('playsinline', '');
    if (options.crossOrigin) video.setAttribute('crossorigin', options.crossOrigin);
    var player = new AyPause(video, options);
    if (options.mount) {
      var mount = resolveMount(options.mount) || document.body;
      mount.appendChild(player.container);
    }
    if (options.audioUrl) attachExternalAudio(player, video, options.audioUrl);
    return player;
  };

  AyPause.parseYouTubeId = parseYouTubeId;
  AyPause.parseTwitchSource = parseTwitchSource;

  AyPause.autoInit = function (root) {
    var nodes = (root || document).querySelectorAll('[data-aypause]');
    var players = [];
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node._aypause) continue;
      var options = {};
      if (node.dataset.mode) options.mode = node.dataset.mode;
      if (node.dataset.title) options.title = node.dataset.title;
      if (node.dataset.poster) options.poster = node.dataset.poster;
      if ('autoplay' in node.dataset) options.autoplay = true;
      if ('muted' in node.dataset) options.muted = true;
      if ('loop' in node.dataset) options.loop = true;
      if (node.dataset.volume != null) options.volume = parseFloat(node.dataset.volume);
      node._aypause = new AyPause(node, options);
      players.push(node._aypause);
    }
    return players;
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { AyPause.autoInit(); });
    } else {
      AyPause.autoInit();
    }
  }

  return AyPause;
});
