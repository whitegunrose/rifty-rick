# Feature roadmap user stories

Approved by the owner on 2026-11-30. Personas are the same as in `mvp_user_stories.md`, plus:

| Persona | Description |
|---|---|
| **Maintainer** | The owner as developer: wants the code easy to change, tested, and safe to release. |

## Story summary
| ID | Title | Area | Persona | Priority | Status |
|---|---|---|---|---|---|
| US-14 | Real-amp check and tuning of defaults | Polish | Beginner Player | High | Planned |
| US-15 | Latency calibration by tapping along | Polish | Beginner Player | Medium | Planned |
| US-16 | Reference pitch and alternate tunings | Polish | Beginner Player | Medium | Planned |
| US-25 | Split the app into separate files | Project health | Maintainer | High | ✅ Done |
| US-26 | Go launcher | Project health | Setup-Shy User | High | ✅ Done |
| US-17 | Automated detection tests | Project health | Maintainer | High | Planned |
| US-18 | Continuous integration on GitHub | Project health | Maintainer | Medium | Planned |
| US-19 | Host on GitHub Pages | Project health | Setup-Shy User | High | In progress |
| US-20 | Chord library and chord-change drill | Core feature | Beginner Player | High | Planned |
| US-21 | Scale shapes and play-along check | Core feature | Beginner Player | Medium | Planned |
| US-22 | Practice log and progress | Core feature | Beginner Player | Medium | Planned |
| US-23 | Riff practice with scrolling tab | Larger feature | Beginner Player | Medium | Planned |
| US-24 | RPG practice mode inspired by Riff Shack | Larger feature | Beginner Player | Low | Planned |
| US-27 | Rick, the companion | Larger feature | Beginner Player | Low | Planned |

### US-14 — Real-amp check and tuning of defaults
**As a** Beginner Player **I want** detection tuned on my real guitar and amp **so that** it's accurate when I play.

**Acceptance Criteria**
- ⬜ Record short clips of each open string, a few fretted notes and the six open chords through the Mustang LT25.
- ⬜ Measure note and chord accuracy on those clips and adjust gate, clarity and chord thresholds.
- ⬜ Document recommended amp presets.

### US-15 — Latency calibration by tapping along
**As a** Beginner Player **I want** to calibrate timing by playing along to clicks **so that** "on time" really means on time.

**Acceptance Criteria**
- ⬜ A Calibrate button plays 8 clicks and measures my average offset.
- ⬜ The result sets the latency adjustment and is remembered.

### US-16 — Reference pitch and alternate tunings
**As a** Beginner Player **I want** drop D and other tunings **so that** the tuner and fretboard match songs I learn.

**Acceptance Criteria**
- ⬜ Choose standard, drop D, half-step down or open G; tuner and fretboard follow.
- ⬜ Reference pitch adjustable from 430 to 450 Hz.

### US-25 — Split the app into separate files
**As a** Maintainer **I want** the app split into HTML, CSS and JavaScript files **so that** each part is easy to find and change.

**Acceptance Criteria**
- ✅ `index.html` holds only markup; styles live in `css/style.css`; scripts live in `js/`, one file per area.
- ✅ No build step; detection results identical to the single-file version.

### US-26 — Go launcher
**As a** Setup-Shy User **I want** the launcher to use a small Go server **so that** it starts reliably without Python.

**Acceptance Criteria**
- ✅ `go run ./cmd/rifty` serves the repo on `127.0.0.1`, choosing a free port from 8000, and opens Dia or the default browser.
- ✅ Dotfiles such as `.git` are never served; responses are not cached.
- ✅ Flags: `-port`, `-dir`, `-no-open`.
- ✅ `Start Rifty Rick.command` runs it, and falls back to Python when Go isn't installed.
- ✅ Unit tests pass with `go test ./...`.

### US-17 — Automated detection tests
**As a** Maintainer **I want** tests that check note, chord and onset detection **so that** changes don't break it.

**Acceptance Criteria**
- ⬜ Go code generates synthetic audio fixtures for single notes, chords and strums.
- ⬜ `go test ./...` serves the app, drives headless Chromium with fake audio input (chromedp) and reports note, chord and onset accuracy.
- ⬜ Real-amp clips from US-14 included as fixtures.

### US-18 — Continuous integration on GitHub
**As a** Maintainer **I want** tests to run on every push **so that** I see breakage before using the app.

**Acceptance Criteria**
- ⬜ A GitHub Actions workflow runs `gofmt`, `go vet`, `go test` (including US-17) and a check that the code has no comments.

### US-19 — Host on GitHub Pages
**As a** Setup-Shy User **I want** to open Rifty Rick from a web address **so that** I don't need the launcher or Terminal.

**Acceptance Criteria**
- ✅ A GitHub Actions workflow checks the Go code and publishes `index.html`, `css/` and `js/` on every push to `main`.
- ✅ The app works under the `/rifty-rick/` path.
- ✅ Help and README make the web address the main way in; the launcher stays as an offline option.
- ⬜ Pages source set to GitHub Actions (owner) and the live site verified with the amp at https://whitegunrose.github.io/rifty-rick/.
- ⬜ The repo is public (no GitHub Pro), so Pages can publish it; the site URL is public. Audio never leaves the computer.

### US-20 — Chord library and chord-change drill
**As a** Beginner Player **I want** chord diagrams and a drill for switching chords **so that** I can play songs.

**Acceptance Criteria**
- ⬜ Diagrams for common open chords in the pixel style.
- ⬜ A drill shows two chords and counts clean changes per minute using chord recognition.

### US-21 — Scale shapes and play-along check
**As a** Beginner Player **I want** scale shapes on the fretboard **so that** I can practise lead playing.

**Acceptance Criteria**
- ⬜ Show minor pentatonic and major scale shapes in any key.
- ⬜ Notes I play that are in the scale light up green, others red.

### US-22 — Practice log and progress
**As a** Beginner Player **I want** to see how much and how well I've practised **so that** I stay motivated.

**Acceptance Criteria**
- ⬜ Each session's minutes, drill scores and timing accuracy are saved on this computer.
- ⬜ A progress screen shows daily streaks and trends.

### US-23 — Riff practice with scrolling tab
**As a** Beginner Player **I want** to play short riffs from scrolling tab **so that** I learn melodies and get feedback.

**Acceptance Criteria**
- ⬜ Riffs written in a simple text format, including some original starter riffs.
- ⬜ Tab scrolls at a chosen tempo; each note is marked hit or missed.

### US-24 — RPG practice mode inspired by Riff Shack
**As a** Beginner Player **I want** practice to feel like a retro RPG **so that** I want to come back every day.

**Acceptance Criteria**
- ⬜ An original pixel character earns XP from drills, chords and riffs.
- ⬜ Quests unlock new drills and riffs.
- ⬜ Art, characters and story may come from the owner's own Riff Shack game.

### US-27 — Rick, the companion
**As a** Beginner Player **I want** a companion character named Rick **so that** practice feels like playing with a friend.

**Acceptance Criteria**
- ⬜ Rick is an original pixel-art character designed with the owner.
- ⬜ Rick greets me, gives tips, and reacts to good notes, streaks and misses with short lines and animations.
- ⬜ Rick can be quieted or hidden.
