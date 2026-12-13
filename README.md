# AyPause

**AyPause** is a minimal, dependency-free video & audio player for the web.
It gives any `<video>` or `<audio>` element a clean, dark custom UI — a slim rounded
progress bar, a title row, a pulsing LIVE badge, fullscreen and Picture-in-Picture —
in four modes that match its design prototypes:

| Mode | What it looks like | Prototype |
|---|---|---|
| `video` | Standard video player with seek bar, fullscreen, PiP | ![Video prototype](docs/prototypes/aypause.svg) |
| `audio` | Compact audio player with seek bar | ![Audio prototype](docs/prototypes/aypause-audio.svg) |
| `live` | Video stream with a red **LIVE** badge and no seek bar | ![Live prototype](docs/prototypes/aypause-live.svg) |
| `radio` | Internet-radio player with a LIVE badge and no seek bar | ![Radio prototype](docs/prototypes/aypause-radio.svg) |

No frameworks, no build step, no dependencies — just one JS file and one CSS file (~7 KB gzipped together).

## Features

- 🎬 **Four modes** — `video`, `audio`, `live`, `radio` (or let AyPause detect it automatically)
- 📺 **YouTube support** — play any YouTube video or live stream with AyPause's full custom controls (IFrame API, no native YouTube chrome)
- 🟣 **Twitch support** — embed live channels and VODs with AyPause's title, LIVE/OFFLINE badge and fullscreen around Twitch's native player
- 🔴 **LIVE support** — shows the pulsing red LIVE badge, hides seeking; auto-detects live streams (`duration === Infinity`)
- 🎞 **Material design icons** — white Material Symbols **Rounded** icons, loaded automatically from Google Fonts
- 🔤 **Google Sans** UI font (with graceful fallbacks when unavailable)
- ⚡ **Playback speed** — built-in speed menu (0.5×–2×, customizable) for HTML5 and YouTube
- 💾 **Remembered settings** — volume, mute and speed are stored in `localStorage` and restored on the next visit
- 📌 **Persistent controls** — `controls: 'always'` keeps buttons visible at all times, with a black→transparent gradient scrim for readability
- ⏯ **Custom controls** — play/pause, seek bar with buffered indicator and hover time tooltip, mute, Picture-in-Picture, fullscreen
- ⌨️ **Keyboard shortcuts** — space/K, ←/→, ↑/↓, M, F, P
- 🖱 **Click to play/pause, double-click for fullscreen** (video modes)
- 🎨 **Themable** — CSS variables for colors, bar size, padding, fonts
- 📱 **Responsive** — controls adapt on small screens, `playsinline` set for mobile
- 🧩 **Two ways to use** — plain HTML attributes or a small JavaScript API
- 🚫 **Zero dependencies** — vanilla JS, works everywhere modern

## Installation

### Easy install — one tag, no server, no build

Drop a single `<script>` tag in your `<head>` (or anywhere before your media).
That's it — the script injects all styles automatically, so there is no CSS
file to link and nothing to install. Perfect for static sites and GitHub Pages:

```html
<script src="https://cdn.jsdelivr.net/gh/aydevix/aypause@main/dist/aypause.js"></script>

<video data-aypause data-title="My video" src="video.mp4"></video>
<audio data-aypause data-title="My song" src="song.mp3"></audio>
```

Any element with `data-aypause` becomes a player automatically — see
[HTML-only usage](#html-only-easiest) below for all attributes.
YouTube and Twitch work the same way, from a plain `<script>` in your page:

```html
<script src="https://cdn.jsdelivr.net/gh/aydevix/aypause@main/dist/aypause.js"></script>
<script>
  AyPause.fromYouTube('https://youtu.be/dQw4w9WgXcQ', { title: 'My video' });
  AyPause.fromTwitch('twitchgaming', { mode: 'live', title: 'Twitch Gaming' });
</script>
```

The `dist/aypause.js` URL works from jsDelivr (shown above), from
`https://aydevix.github.io/aypause/dist/aypause.js` if you enable GitHub Pages,
or from any path on your own static host — it is fully self-contained.

For self-hosting, copy `dist/aypause.js` next to your HTML and reference it
relatively: `<script src="aypause.js"></script>`.

### Option 1 — npm

```bash
npm install aypause
```

```js
import 'aypause/src/aypause.css';
import AyPause from 'aypause';
```

### Option 2 — CDN (jsDelivr, source files)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/aypause/src/aypause.css">
<script src="https://cdn.jsdelivr.net/npm/aypause/src/aypause.js"></script>
```

> Prefer the [one-tag easy install](#easy-install--one-tag-no-server-no-build) —
> it loads a single file with styles included.

### Option 3 — download

Copy `src/aypause.js` and `src/aypause.css` into your project and include them:

```html
<link rel="stylesheet" href="aypause.css">
<script src="aypause.js" defer></script>
```

## Quick start

### HTML-only (easiest)

Add `data-aypause` to any `<video>` or `<audio>` element. AyPause initializes itself automatically on page load.

```html
<link rel="stylesheet" href="aypause.css">
<script src="aypause.js" defer></script>

<video data-aypause data-mode="video" data-title="My video"
       src="movie.mp4" playsinline></video>

<audio data-aypause data-mode="audio" data-title="My song"
       src="song.mp3"></audio>
```

Supported data attributes:

| Attribute | Meaning |
|---|---|
| `data-aypause` | Enables the player (required) |
| `data-mode` | `video`, `audio`, `live` or `radio` |
| `data-title` | Title shown above the controls |
| `data-poster` | Poster image URL (video modes) |
| `data-volume` | Initial volume, `0`–`1` |
| `autoplay`, `muted`, `loop` | Boolean flags |

### JavaScript API

```html
<video id="player" src="movie.mp4"></video>

<script src="aypause.js"></script>
<script>
  const player = new AyPause('#player', {
    mode: 'video',        // 'video' | 'audio' | 'live' | 'radio' | 'auto'
    title: 'My video',
    autoplay: false,
    muted: false,
    volume: 1,
    loop: false,
    hideDelay: 2500,      // ms before controls fade out
    controls: 'auto',     // 'auto' hides while playing; 'always' keeps buttons visible
    remember: true,       // restore volume / mute / speed from localStorage
    speeds: [0.5, 0.75, 1, 1.25, 1.5, 2],  // options in the speed menu
    showTime: true,       // show "0:12 / 3:45" next to the seek bar
    pip: true,            // Picture-in-Picture button (HTML5 video only)
    fullscreen: true,
    keyboard: true,
    accent: '#ffffff'     // progress-bar color
  });

  player.setSpeed(1.5);   // also available: getSpeed(), toggleSpeedMenu()
</script>
```

You can also create a player from a plain media URL:

```js
const radio = AyPause.fromSrc('https://example.com/stream', {
  mode: 'radio',
  title: 'Radio name',
  mount: document.querySelector('#sidebar')
});
```

## Modes

### `video` — standard playback

```js
new AyPause('#video', { mode: 'video', title: 'Videoname' });
```

Seek bar, mute, PiP and fullscreen. Controls overlay the video and auto-hide
while playing; click toggles play, double-click toggles fullscreen.

### `audio` — music / podcasts

```js
new AyPause('#audio', { mode: 'audio', title: 'Audioname' });
```

A compact black panel with play, seek bar and mute. Controls stay visible.

### `live` — live video streams

```js
new AyPause('#stream', { mode: 'live', title: 'Live stream name' });
```

Shows the red pulsing **LIVE** badge and hides the seek bar. Use with any
live source (HLS via [hls.js](https://github.com/video-dev/hls.js), DASH via dash.js, or a native stream):

```js
const hls = new Hls();
hls.loadSource('https://example.com/stream.m3u8');
hls.attachMedia(document.querySelector('#stream'));
new AyPause('#stream', { mode: 'live', title: 'Live stream name' });
```

If you omit `mode`, AyPause auto-detects live streams when the media reports
`duration === Infinity` and switches itself into live layout.

### `radio` — internet radio

```js
new AyPause('#radio', { mode: 'radio', title: 'Radio name' });
```

Like `audio`, but with the LIVE badge and no seek bar — just play/pause and mute.

## Covers & posters

Every mode supports a cover image via the `poster` option or the `data-poster`
attribute:

| Mode | How the cover is shown |
|---|---|
| `video` / `live` (HTML5) | Native poster frame of the `<video>` element |
| `audio` / `radio` | Cover panel: blurred backdrop + rounded artwork card |
| **YouTube** | **Automatic** — the video's thumbnail is fetched from `i.ytimg.com` (max-res with a safe fallback) and shown until playback starts; override with your own `poster` |
| **Twitch** | Poster overlay above the embed until playback starts |

```html
<video data-aypause data-poster="cover.jpg" src="movie.mp4"></video>
<audio data-aypause data-mode="audio" data-poster="album-art.jpg" src="song.mp3"></audio>
```

```js
AyPause.fromYouTube('UBSc_hYE9ms', { poster: 'my-cover.jpg' });  // optional
```

For YouTube and Twitch the poster overlay fades out automatically on the first
`play` event. You can also change the cover at any time with `player.setPoster(url)`.

## YouTube & Twitch

AyPause ships two built-in providers on top of plain HTML5 media. Use them
through the same API — options, methods, events and theming all work the same.

### YouTube

`AyPause.fromYouTube(source, options)` plays YouTube videos **and live streams**
with the full AyPause control bar (play/pause, seek bar, time, mute, fullscreen —
the native YouTube UI is hidden).

`source` can be a video ID or any common URL form:

- `dQw4w9WgXcQ` (bare ID)
- `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- `https://youtu.be/dQw4w9WgXcQ`
- `https://www.youtube.com/live/dQw4w9WgXcQ` (live stream)
- `https://www.youtube.com/shorts/dQw4w9WgXcQ`

```js
const player = AyPause.fromYouTube('https://youtu.be/dQw4w9WgXcQ', {
  mode: 'video',        // 'live' for a live stream
  title: 'My video',
  showTime: true,
  autoplay: false,
  start: 30,            // start at 30 s
  mount: document.querySelector('#player-slot')
});

player.on('play', () => console.log('playing'));
player.seekTo(120);      // works for VODs
```

YouTube live: pass `mode: 'live'` (or a `/live/` URL — AyPause suggests it
automatically). The seek bar is hidden and the LIVE badge shown, matching the
live prototype.

Under the hood this uses the official [YouTube IFrame API](https://developers.google.com/youtube/iframe_api_reference),
loaded lazily from `https://www.youtube.com/iframe_api` on first use. If the
API cannot load, the player shows a readable error instead of a blank box.

### Direct streams (`AyPause.fromStream`)

For environments where the YouTube IFrame API is unavailable or unwanted
(native webviews, kiosks, offline builds), run `yt-dlp` yourself and feed the
direct stream URLs to AyPause — no third-party embed, just plain `<video>`:

```bash
# 720p muxed (video + audio in one file)
yt-dlp -f "best[height<=720]" -g "https://www.youtube.com/watch?v=UBSc_hYE9ms"

# 1080p: YouTube serves video and audio separately — grab both
yt-dlp -f "bestvideo[height<=1080]" -g "URL"   # video-only stream
yt-dlp -f "bestaudio" -g "URL"                 # audio-only stream
```

```js
// Single muxed stream
AyPause.fromStream('https://.../videoplayback?...', { title: 'My video' });

// 1080p with separate audio: AyPause keeps both in sync (drift < 0.35 s)
AyPause.fromStream(videoOnlyUrl, {
  audioUrl: audioOnlyUrl,
  title: '1080p with sound'
});
```

The same works for any direct media URL — MP4, HLS* (browser-dependent), or
your own CDN. Options are identical to the HTML5 player.

\* HLS needs native browser support (Safari) or an external muxing step.

### Quality selection

The control bar shows an **HD button** whenever more than one quality is
available.

**YouTube** — the menu lists the quality levels reported by the IFrame API
(2160p … 144p plus `Auto`). Selection is passed to `setPlaybackQuality`, which
YouTube treats as a hint — the player may still auto-adjust. For guaranteed
per-level quality control, use direct streams (below).

**Direct streams / HTML5** — pass several sources and switch between them
seamlessly: position, playing state, speed and volume are preserved.

```js
AyPause.fromStream(videoUrl, {
  audioUrl: audioOnlyUrl,          // optional separate audio (1080p)
  sources: [
    { label: '1080p', url: url1080 },
    { label: '720p',  url: url720 },
    { label: '480p',  url: url480 }
  ]
});
```

Or declaratively, right in the markup:

```html
<video data-aypause>
  <source src="video-1080.mp4" data-label="1080p">
  <source src="video-720.mp4" data-label="720p">
</video>
```

### CDN alternatives

`dist/aypause.js` is a single static file — any static CDN that serves GitHub
files works:

- jsDelivr: `https://cdn.jsdelivr.net/gh/aydevix/aypause@v1.4.6/dist/aypause.js`
- Statically: `https://cdn.statically.io/gh/aydevix/aypause/v1.4.6/dist/aypause.js`
- Raw githack: `https://raw.githack.com/aydevix/aypause/v1.4.6/dist/aypause.js`


### Twitch

`AyPause.fromTwitch(source, options)` embeds Twitch live channels and VODs.
The AyPause frame adds the dark theme, title row, a pulsing **LIVE** badge that
switches to gray **OFFLINE** when the channel is not broadcasting, and a
fullscreen button. Playback controls (play, seek, volume, quality) come from
Twitch's native player, which keeps scrubbing working for VODs.

`source` can be a channel name, a VOD id, or a URL:

- `twitchgaming` (channel → live mode)
- `https://www.twitch.tv/twitchgaming` (live)
- `https://www.twitch.tv/videos/123456789` (VOD → video mode)
- `123456789` (bare VOD id)

```js
const stream = AyPause.fromTwitch('https://www.twitch.tv/twitchgaming', {
  mode: 'live',         // 'video' for a VOD
  title: 'Twitch Gaming',
  muted: false,
  mount: document.querySelector('#stream-slot')
});

stream.on('fullscreenchange', ({ fullscreen }) => console.log(fullscreen));
```

> Twitch embeds require the page to be served over `http(s)` (not `file://`)
> — the Twitch Embed API validates the `parent` domain. This uses the official
> [Twitch Embed & Player API](https://dev.twitch.tv/docs/embed/), loaded lazily
> from `https://embed.twitch.tv/embed/v1.js`.

### What works per provider

| Capability | HTML5 | YouTube | Twitch |
|---|---|---|---|
| Play / pause | ✅ | ✅ | ✅ |
| Seek bar + time | ✅ | ✅ (VODs) | Twitch native controls |
| Volume / mute | ✅ | ✅ | ✅ |
| Fullscreen | ✅ | ✅ | ✅ |
| Picture-in-Picture | ✅ | ❌ (iframe limit) | ❌ (iframe limit) |
| LIVE badge | auto-detected | `mode: 'live'` or `/live/` URL | automatic, LIVE/OFFLINE |
| Keyboard shortcuts | ✅ | ✅ | ✅ (fullscreen, volume) |

## Providers vs. modes

`mode` (`video` / `audio` / `live` / `radio`) controls the **layout**;
the provider (HTML5, YouTube, Twitch) controls the **source**. They combine freely:

| | `video` mode | `live` mode |
|---|---|---|
| HTML5 | `<video>` + seek bar | `<video>` + LIVE badge |
| YouTube | custom controls + seek | custom controls + LIVE badge |
| Twitch | VOD + native controls | channel + native controls + LIVE/OFFLINE |

## API reference

### Methods

| Method | Description |
|---|---|
| `play()` / `pause()` / `togglePlay()` | Playback control |
| `seekTo(seconds)` / `seekBy(delta)` | Seek (disabled in live/radio modes) |
| `setVolume(0..1)` | Set volume |
| `setMuted(bool)` / `toggleMute()` | Mute control |
| `setSpeed(rate)` / `getSpeed()` | Playback speed (HTML5 & YouTube; hidden for Twitch) |
| `toggleSpeedMenu()` | Open / close the speed menu |
| `toggleFullscreen()` | Fullscreen on the player container |
| `togglePip()` | Picture-in-Picture (HTML5 video only) |
| `setTitle(text)` | Change the title text |
| `destroy()` | Remove the UI and restore the original media element |
| `on(event, handler)` | Subscribe to an event; returns an unsubscribe function |
| `AyPause.fromYouTube(source, options)` | Create a player from a YouTube ID/URL |
| `AyPause.fromTwitch(source, options)` | Create a player from a Twitch channel/VOD |
| `AyPause.parseYouTubeId(source)` / `AyPause.parseTwitchSource(source)` | URL/ID parsing helpers |

### Events

`play`, `pause`, `ended`, `timeupdate`, `volumechange`, `fullscreenchange`, `pipchange`, `modechange`, `ready`* (providers), `livechange`* (Twitch), `destroy`

*`ready` fires when the YouTube/Twitch player API finishes initializing; `livechange` receives `{ live: true/false }` from Twitch when the channel goes online/offline. `fullscreenchange` and `pipchange` receive `{ fullscreen: true/false }` / `{ pip: true/false }` details.

```js
player.on('play', () => console.log('playing'));
```

### Keyboard shortcuts

| Key | Action |
|---|---|
| `Space` / `K` | Play / pause |
| `←` / `→` | Seek ∓5 s |
| `↑` / `↓` | Volume ±10% |
| `M` | Mute |
| `F` | Fullscreen |
| `P` | Picture-in-Picture |

## Theming

Every visual knob is a CSS variable scoped to the `.ayp` container:

```css
.ayp {
  --ayp-fg: #ffffff;                       /* icon & text color            */
  --ayp-track: rgba(255, 255, 255, 0.22);  /* unfilled seek-bar background */
  --ayp-accent: #ffffff;                   /* progress fill & thumb color  */
  --ayp-live: #ff3040;                     /* LIVE dot color               */
  --ayp-bar-height: 7px;                   /* seek-bar thickness           */
  --ayp-pad: 20px;                         /* UI padding                   */
  --ayp-icon-size: 26px;                   /* control icon size            */
  --ayp-title-size: 17px;                  /* title font size              */
  --ayp-radius: 16px;                      /* player corner rounding       */
  --ayp-btn: 40px;                         /* control button size          */
  --ayp-scrim: linear-gradient(to top,     /* controls backdrop gradient   */
      rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0.45) 45%, rgba(0, 0, 0, 0) 100%);
}
```

Set them globally, per player, or via the `accent` option.

### Fonts & icons

The UI uses **Google Sans** and **Material Symbols Rounded** icons (white).
AyPause injects both Google Fonts stylesheets automatically on first player
creation — no extra `<link>` tags needed. Offline, icons fall back to the
system font stack and the player keeps working.

## Running the examples

The [`examples/`](examples/) folder has one page per mode:

```bash
git clone https://github.com/<you>/aypause.git
cd aypause
npm start          # serves the folder on http://localhost:8080
```

Then open `http://localhost:8080/examples/video.html` — or `audio.html`,
`live.html`, `radio.html`, `youtube.html`, `twitch.html` for the other demos.

## Browser support

All evergreen browsers (Chrome, Edge, Firefox, Safari). Fullscreen requires the
Fullscreen API and PiP requires the Picture-in-Picture API — buttons are hidden
automatically where a feature is unavailable.

## Contributing

Bug reports and pull requests are welcome! For small tweaks, open an issue first
to discuss the change. Please keep the zero-dependency, no-build philosophy.

## License

[MIT](LICENSE) © aydevix
