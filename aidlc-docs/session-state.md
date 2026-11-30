# Session state

Last updated: 2026-11-30.

## Project summary
Rifty Rick is a browser app for a beginner guitarist. It listens to an Ibanez GIO through a Fender Mustang LT25 connected to an M1 MacBook Pro over USB and shows notes, fretboard positions, chords, tuning and timing in a 16-bit pixel-art style with chiptune sound effects. A small Go server runs it locally. The name and idea are inspired by the owner's retro RPG, Riff Shack.

## Codebase structure
| Path | Purpose |
|---|---|
| `index.html` | Markup; loads the stylesheet and scripts |
| `css/style.css` | Styles |
| `js/` | 12 classic scripts sharing global scope, in load order: config, music, fretboard, ui, controls, sprite, sfx, audio, analysis, tuner, rhythm, practice |
| `cmd/rifty/` | Go local server and unit tests |
| `go.mod` | Go module |
| `.github/workflows/pages.yml` | Go checks and GitHub Pages deploy |
| `Start Rifty Rick.command` | macOS launcher (Go, Python fallback) |
| `README.md`, `CLAUDE.md`, `.gitignore` | Docs, assistant rules, ignored files |
| `aidlc-docs/` | Planning and documentation (committed) |

## Completed work
- MVP stories US-01 to US-13.
- Repo rules, `.gitignore`, comment removal and AI-DLC documentation.
- Roadmap approved; US-25 (split files) and US-26 (Go launcher) done.
- Roadmap page published: https://claude.ai/artifact/95dQ3fLyopAN5fJ8fpswpQ (source: `plans/roadmap-page.html`).

## Decisions
See the Confirmed Decisions table in `plans/feature_roadmap_plan.md`.

## Known gaps
- Never tested with the real amp; only synthetic audio.
- Rhythm latency default not verified on the owner's Mac.
- Detection tests are manual until US-17; no CI until US-18.
- Not yet confirmed that Go is installed on the owner's Mac (the launcher falls back to Python).
- Nothing committed yet. The owner commits.

## Next steps
1. Owner tests the app with the guitar and the Go launcher, and commits.
2. Phase 1: US-14 real-amp check (needs short recordings from the owner), then US-15 and US-16.
3. US-19: owner sets Settings → Pages → Source to GitHub Actions and pushes; then verify the live site with the amp. Rick's design (US-27) is deferred.

## Session rules
See `../CLAUDE.md`.
