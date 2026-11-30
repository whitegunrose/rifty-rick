# Architecture

## Overview
Rifty Rick is a static web app (HTML, CSS and JavaScript, no build step) served from `localhost` by a small Go program. The browser captures the amp's USB audio, a Web Audio `AnalyserNode` exposes time-domain and frequency data, and a `requestAnimationFrame` loop analyses each frame and redraws the screen.

```
Guitar → Mustang LT25 → USB → macOS input "Mustang LT 25"
      → getUserMedia (no echo cancellation / noise suppression / AGC)
      → MediaStreamSource → AnalyserNode (fftSize 8192)       (not connected to speakers)
      → frame loop (~60 fps)
          ├─ level (RMS dBFS) → meter, noise gate
          ├─ spectral flux → onset → rhythm timeline and stats
          ├─ YIN on last 3072 samples → median of 5 → note, cents, fretboard, tuner, drill
          └─ chroma (Chords mode) → smoothed → template match → chord, fretboard, history
```

## Files
| File | Responsibility |
|---|---|
| `index.html` | Markup only: header controls, cards, fretboard SVG host, tabs; loads the stylesheet and scripts in order |
| `css/style.css` | 16-colour palette, pixel frames, layout, meters, CRT overlay |
| `js/config.js` | `APP_NAME` |
| `js/music.js` | Note names, tuning, MIDI helpers, YIN pitch detection, chroma and chord templates |
| `js/fretboard.js` | Pixel fretboard SVG, note dots, `renderBoard()`, likely-position guess |
| `js/ui.js` | DOM helpers, `localStorage` wrappers, header controls |
| `js/controls.js` | Tabs, tuner string boxes and LED bar |
| `js/sprite.js` | Pixel guitar sprite and app name in the header |
| `js/sfx.js` | Chiptune sound effects, SFX and CRT toggles |
| `js/audio.js` | Input permission, device list, amp matching, error messages, `AnalyserNode` setup |
| `js/analysis.js` | Frame loop: level, onsets, pitch, chords, readouts |
| `js/tuner.js` | Tuner readout |
| `js/rhythm.js` | Metronome, onset timing, timeline canvas, stats |
| `js/practice.js` | Note drill, test hook `window.__fbl` |
| `cmd/rifty/` | Go local server and its tests |
| `Start Rifty Rick.command` | Runs the Go server, or a Python server if Go is missing |

The scripts are classic scripts, not ES modules. They share one global scope and load in the order above, so a file may only use, at load time, what earlier files define; functions are called across files only after load.

## Serving
Browsers only expose input device names to secure contexts that have been granted permission. Dia hides them for `file://` pages, so the app is served from `localhost`.

`cmd/rifty` (Go, standard library only):
- finds the site folder by walking up from the current folder (or the executable's folder) to one that holds `index.html` and `js/`, or uses `-dir`;
- listens on `127.0.0.1`, trying ports from `-port` (8000) upward;
- serves files with `Cache-Control: no-store` so edits show on reload, and returns 404 for any path segment starting with `.` (such as `.git`);
- opens Dia if `/Applications/Dia.app` exists, otherwise the default browser (`-no-open` skips this);
- shuts down cleanly on Ctrl+C, SIGTERM or the Terminal window closing.

`go:embed` is not used because its directive is written as a comment, which the repo's no-comments rule forbids. `Start Rifty Rick.command` runs `go run ./cmd/rifty`, and falls back to `python3 -m http.server --bind 127.0.0.1` when Go is not installed.

Go is not used inside the browser. It could only run there as WebAssembly, which still needs JavaScript for the DOM and Web Audio, adds a build step and a multi-megabyte download, and would not speed up detection noticeably.

## Hosting
`.github/workflows/pages.yml` runs on every push to `main` and on demand. Job `check` runs `gofmt`, `go vet` and `go test`; job `deploy` (only if `check` passes) copies `index.html`, `css/` and `js/` into `site/` and publishes it with GitHub's Pages actions to https://whitegunrose.github.io/rifty-rick/. All asset paths are relative, so the app works under the `/rifty-rick/` path. HTTPS makes the page a secure context, so input names are visible as on `localhost`. The repo's Pages source must be set to **GitHub Actions**.

## Audio input
- `start()` opens the default input first, which unlocks device labels, then lists inputs and switches to the amp if it is not already selected.
- `findAmp()` matches labels in priority order: `/mustang/`, then `/lt 25|fender/`, then `/usb/`, preferring real devices over the "default" alias.
- `getStream()` retries with fewer constraints if the device rejects the first set.
- `explainError()` maps `NotAllowedError`, `NotFoundError`, `NotReadableError`, `NotSupportedError` and `SecurityError` to setup instructions.
- A `devicechange` listener refreshes the list and switches to the amp when it is plugged in.

## Analysis
| Part | Method | Key numbers |
|---|---|---|
| Noise gate | RMS of the analysis window in dBFS | default −55 dB, adjustable −80 to −20 |
| Pitch | YIN with cumulative-mean normalised difference and parabolic interpolation | threshold 0.12, clarity > 0.82, 70–1400 Hz, median of the last 5 frames, 3 must agree within half a semitone |
| Position guess | Score each matching string/fret by distance from a running "hand position"; open strings favoured low on the neck; frets above 12 penalised | hand position drifts back to fret 2 after 3 s of silence |
| Chords | Chroma from FFT bins 75–1400 Hz near semitone centres, smoothed and reset on each onset, cosine match against 96 templates (8 qualities × 12 roots) weighted toward triads | score > 0.80, margin > 0.01, at least 3 active pitch classes, 4 of the last 6 frames agree |
| Onsets | Positive spectral flux up to 5 kHz against mean + 1.8 standard deviations of the last 40 frames | at least 90 ms apart |
| Rhythm | Metronome clicks scheduled on the audio clock; each onset compared with the nearest beat after subtracting output latency + base latency + 20 ms + manual adjustment | on time within ±40 ms |

Chord recognition only runs in Chords mode because a single note's overtones (octave, fifth, major third) look like a major chord.

## Display
- **Fretboard:** SVG built once at load. Fret spacing blends real (logarithmic) and even spacing so high frets stay readable. Every string/fret has a pre-built dot group; `renderBoard()` only changes fill and opacity. All geometry snaps to 4 px "pixels"; dots are stepped pixel circles; the practice target is a blinking pixel ring.
- **Style:** 16 colours in CSS variables `--c0`…`--c15`, Press Start 2P for headings and readouts, VT323 for text, notched-corner `clip-path` frames, segmented meters made with CSS masks, an optional CRT scanline overlay.
- **Sprite:** the header guitar is a 32 × 12 character map drawn to a canvas at 4 px per pixel.

## Sound effects
Synthesized with square and triangle oscillators through short gain envelopes: start, stop, button click, tab switch, correct note, miss, string tuned, and a fanfare every 5-note streak in the drill. They play through the Mac's speakers, which are not connected to the amp's USB input, so they cannot be detected as notes. The metronome uses its own sine clicks scheduled ahead on the audio clock.

## State
| Kept in `localStorage` (key prefix `fbl_`) | gate, mode, device, latency, mute, crt |
|---|---|

Everything else lives in memory for the session.

## Known limits
- String and fret are a guess; the same pitch exists in up to five places.
- Strum direction is not detected.
- The lowest note of a strummed chord can read an octave low.
- Chord recognition is tuned on synthetic audio and needs checking with the real amp.
