# US-19 GitHub Pages hosting plan

**Status: approved 2026-11-30; built and tested locally, waiting for the owner to enable Pages and push.** The repo became public on 2026-11-30 (https://github.com/whitegunrose/rifty-rick).

## Goal
Open Rifty Rick from **https://whitegunrose.github.io/rifty-rick/** in Dia with no launcher or Terminal. HTTPS is a secure context, so the amp's input name shows just like on `localhost`. All audio stays in the browser.

## Approach
Publish with a GitHub Actions workflow that uploads only the app files (`index.html`, `css/`, `js/`), after the Go checks pass. Docs, Go code and the launcher stay in the repo but are not part of the website.

## Steps
- [x] 1. Add `.github/workflows/pages.yml`: on every push to `main` (and on demand), run `gofmt`, `go vet` and `go test`, copy `index.html`, `css/` and `js/` into a `site/` folder, and deploy it with GitHub's official Pages actions. No comments in the file.
- [ ] 2. **Owner step:** in the repo, open **Settings → Pages** and set **Source** to **GitHub Actions** (one click; this can't be done from the repo files).
- [x] 3. Update the in-app Help and the README so the web address is the main way to open the app, with the launcher as the offline option. Keep the `file://` warning.
- [x] 4. Make the app work under the `/rifty-rick/` path (it already uses relative paths; check fonts, scripts and styles load there).
- [x] 5. Test locally by serving the built `site/` folder under a `/rifty-rick/` path in Chromium with fake audio, and re-run the detection tests.
- [ ] 6. Owner commits and pushes; check the workflow run and open the live site. First visit asks for microphone access once.
- [x] 7. Update stories, roadmap plan and page, CLAUDE.md, architecture, prompt log and session state.

## Confirmed Decisions
| Decision | Answer | Date |
|---|---|---|
| Repo visibility | Public | 2026-11-30 |
| Publishing | GitHub Actions workflow, app files only, after Go checks | 2026-11-30 |
| Main way to open | The web address; launcher for offline use | 2026-11-30 |

## Open Questions
1. ~~Approve publishing with a GitHub Actions workflow that deploys only the app files? (Recommended. The alternative, "Deploy from a branch", needs no workflow but publishes the whole repo, including docs and Go code, as the website.)~~ Approved.
2. ~~Should the web address become the main way to open the app in the README and Help, with the launcher kept as the offline option? (Recommended.)~~ Approved.

## Test results
Built `site/` the same way the workflow does and served it under `/rifty-rick/` with Chromium's fake audio input: styles and scripts load, and all 8 notes and 6 chords are detected as before. `gofmt`, `go vet` and `go test` pass. The workflow YAML parses.
