# Feature roadmap plan

**Status: approved by the owner on 2026-11-30.** Roadmap page: https://claude.ai/artifact/95dQ3fLyopAN5fJ8fpswpQ ("Rifty Rick Feature Roadmap"). Work runs one story at a time; each checkbox is ticked when the story ships.

## Context
The MVP (US-01 to US-13) was built on 2026-11-30 from the owner's first request and follow-ups (see `../prompts.md`). This roadmap was drafted from gaps found while building it and from the project's goal of helping a beginner improve. The owner approved every story, added the file split, the Go launcher and Rick the companion, and will keep adding ideas as the project goes.

## Confirmed Decisions
| Decision | Answer | Date |
|---|---|---|
| App name | Rifty Rick | 2026-11-30 |
| Look | 16-bit pixel art, original assets or the owner's own Riff Shack assets | 2026-11-30 |
| Sound effects | Original chiptune, with mute | 2026-11-30 |
| How it runs | Served from localhost; Go server via `Start Rifty Rick.command`, Python as fallback | 2026-11-30 |
| Code comments | None in any code | 2026-11-30 |
| Study guide | Not wanted; documentation is `aidlc-docs/`, README, CLAUDE.md | 2026-11-30 |
| Commits | The owner commits; Claude gives commands | 2026-11-30 |
| Roadmap scope | All stories US-14 to US-24 approved, more to come | 2026-11-30 |
| `aidlc-docs/` | Committed to the repo | 2026-11-30 |
| App structure | Split into `index.html`, `css/`, `js/`; no build step | 2026-11-30 |
| Go | Used for the local server and developer tools; browser code stays JavaScript (no WebAssembly) | 2026-11-30 |
| GitHub Pages | Acceptable even though the site URL is public | 2026-11-30 |
| Riff Shack assets | May be reused; an original companion character named Rick comes later | 2026-11-30 |
| Repo visibility | Public (no GitHub Pro), so GitHub Pages can publish it | 2026-11-30 |
| Rick design | Deferred until later | 2026-11-30 |

## Phases

### Phase 1 — Polish
- [ ] US-14 Real-amp check and tuning of defaults — record clips through the amp, measure accuracy, adjust thresholds.
- [ ] US-15 Latency calibration by tapping along — average offset of 8 played clicks sets the latency adjustment.
- [ ] US-16 Reference pitch and alternate tunings — make `OPEN` and A4 configurable.

### Phase 2 — Project health
- [x] US-25 Split the app into separate files — `index.html`, `css/style.css` and 12 scripts in `js/`, loaded in order.
- [x] US-26 Go launcher — `cmd/rifty` serves the app on `127.0.0.1`, opens Dia, hides dotfiles; unit tests.
- [ ] US-17 Automated detection tests — Go tests generate synthetic audio and drive Chromium with fake audio input through chromedp.
- [ ] US-18 Continuous integration on GitHub — Actions workflow for `gofmt`, `go vet`, `go test` and a no-comments check.
- [ ] US-19 Host on GitHub Pages — workflow built (`.github/workflows/pages.yml`); waiting for the owner to enable Pages and push. Plan: `us19_github_pages_plan.md`.

### Phase 3 — Core new features
- [ ] US-20 Chord library and chord-change drill — builds on chord recognition from US-05 and US-14.
- [ ] US-21 Scale shapes and play-along check — reuses the fretboard highlighting.
- [ ] US-22 Practice log and progress — `localStorage` history and a progress screen.

### Phase 4 — Larger features
- [ ] US-23 Riff practice with scrolling tab — needs a riff format and a note-matching timeline.
- [ ] US-24 RPG practice mode inspired by Riff Shack — XP, quests, art and characters from Riff Shack.
- [ ] US-27 Rick, the companion — an original pixel character who guides and reacts during practice.

## Open Questions
1. ~~Which stories, and features of your own?~~ All of them; more ideas will come.
2. ~~Commit `aidlc-docs/` or ignore it?~~ Commit it.
3. ~~One file or split? Can Go be used?~~ Split it. Go for the launcher and tools; JavaScript stays in the browser.
4. ~~Public GitHub Pages OK?~~ Yes, if needed. A private repo needs GitHub Pro to publish Pages, and the site URL is public either way.
5. ~~Reuse Riff Shack assets?~~ Yes; an original companion named Rick comes later.
6. ~~For US-19, GitHub Pro or a public repo?~~ No GitHub Pro; the owner is making the repo public.
7. For US-27, what is Rick like (look, personality, way of talking), and should Rick appear in the RPG mode as well? Deferred by the owner until later.
