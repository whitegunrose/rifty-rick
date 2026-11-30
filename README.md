# rifty-rick
A Guitar Self-Learning Companion. Inspired by my 2D Top Down Retro RPG: Riff Shack!

Rifty Rick listens to your guitar through your amp and shows what you're playing on a 16-bit pixel-art fretboard. It runs in your browser and needs no install.

**Play now:** https://whitegunrose.github.io/rifty-rick/

## What it does
- **Note:** names the note you play, its octave, and how sharp or flat it is.
- **Fretboard (22 frets, standard tuning):** lights up every spot that note can be played. The brightest one is its best guess at where your hand is.
- **Chords (experimental):** set "Show" to *Chords* to name strummed chords and light up their notes.
- **Tuner:** an LED-style tuner for all six strings.
- **Rhythm:** a metronome that marks each strum as early, on time or late.
- **Practice:** a note drill that points to a spot on the neck for you to play.
- Chiptune sound effects (**SFX** button to mute) and an optional **CRT** scanline effect.

It can't tell up strums from down strums, and the exact string and fret are a guess, because the same note exists in several places on the neck.

## Setup (Mac)
1. Plug the guitar into the Fender Mustang LT25 and the amp's USB cable into the Mac. Pick a **clean** preset.
2. Open **https://whitegunrose.github.io/rifty-rick/** in your browser.
   - Offline, or while changing the code, double-click **`Start Rifty Rick.command`** instead. A Terminal window opens, a small Go server starts, and the app opens at `http://localhost:8000/`. Keep that window open while you play. If Go isn't installed it uses Python. The first time, macOS may block it: right-click the file, choose **Open**, then **Open** again.
3. Click **Start listening**, then **Allow** microphone access.
4. Choose **Mustang LT 25** (sometimes shown as **USB Input**) in the **Input** menu. It's usually picked for you.

Use a Chromium browser such as Dia or Chrome. The app must be opened over `https` (the web address) or from `localhost` (the launcher). Opening `index.html` as a file hides the input names in some browsers. Your audio is processed in the browser and never sent anywhere.

If no permission prompt appears, open **System Settings → Privacy & Security → Microphone** and turn on your browser, then quit and reopen it.

### Without the launcher
```sh
cd ~/DEV/rifty-rick
go run ./cmd/rifty
```
Options: `-port 8001` to start on another port, `-no-open` to skip opening the browser. Without Go: `python3 -m http.server 8000` and open http://localhost:8000/.

## Project layout
| Path | What it is |
|---|---|
| `index.html` | Page markup |
| `css/style.css` | Styles |
| `js/` | App scripts, one per area |
| `cmd/rifty/` | Go local server |
| `Start Rifty Rick.command` | Double-click launcher |
| `.github/workflows/pages.yml` | Checks the Go code and publishes the app to GitHub Pages on every push to `main` |

## Development
```sh
gofmt -l .
go vet ./...
go test ./...
```

## Changing the name
The app name lives in `js/config.js`: `const APP_NAME="Rifty Rick";`.

## Project documentation
- `CLAUDE.md`: rules for AI assistants working on this repo.
- `aidlc-docs/`: requirements, architecture, research notes, user stories, the feature roadmap, the prompt log and the current session state. Start with `aidlc-docs/README.md`.
