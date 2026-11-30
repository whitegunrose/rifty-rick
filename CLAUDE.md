# CLAUDE.md

Guidance for Claude (and any AI assistant) working on **Rifty Rick**, a browser app that listens to a guitar through a Fender Mustang LT25 over USB and shows what is being played on a 16-bit pixel-art fretboard.

## Rules for this repo

1. **No comments in code.** Do not write comments in any code file of this app: no `//` or `/* */` in JavaScript, CSS or Go, no `<!-- -->` in HTML, and no `#` lines in shell scripts (other than the `#!` shebang) or YAML files. This includes Go directives written as comments, such as `//go:embed`. Remove any you find. Explanations belong in the documentation, not in the code.
2. **Follow the AI-DLC project workflow** (the `aidlc-project-workflow` skill), **except the study-guide part**: do not create or maintain a "How Rifty Rick Works" textbook, chapters, appendices or quizzes. The documentation work for this project is the `aidlc-docs/` folder, `README.md` and this file.
3. **The owner commits, Claude never does.** Never run `git commit`, `git push`, `git tag`, merges/rebases onto shared branches, or open pull requests unless the owner explicitly asks in that message. Finish work by giving the exact `git add` / `git commit` / `git push` commands. Suggested commit messages carry no `Co-Authored-By` trailer and no "Generated with" line. Read-only git (`status`, `log`, `diff`, `show`) is fine.
4. **Plan before work.** For anything beyond a small, clearly scoped fix, write a plan in `aidlc-docs/plans/` with a checkbox per step, list the questions that need the owner's decision, and wait for approval. Record confirmed decisions in the plan's **Confirmed Decisions** table.
5. **Log prompts.** Append every owner prompt, with a one-paragraph summary of the response, to `aidlc-docs/prompts.md`. Never rewrite earlier entries.
6. **Save progress** to `aidlc-docs/session-state.md` when asked, so a new session can resume.
7. **Keep the roadmap in sync.** When a story starts, finishes, is deferred or re-scoped, update `aidlc-docs/plans/feature_roadmap_plan.md`, the story files in `aidlc-docs/story-artifacts/`, and the roadmap page (https://claude.ai/artifact/95dQ3fLyopAN5fJ8fpswpQ, source kept in `aidlc-docs/plans/roadmap-page.html`).
8. **Original art and sound only.** Pixel art and chiptune effects are drawn and synthesized from scratch. Never copy or imitate assets from existing games.

## Project facts

- **Stack:** static web app (`index.html`, `css/style.css`, classic scripts in `js/`) using the Web Audio API and `getUserMedia`, with no build step and no dependencies besides two Google Fonts (Press Start 2P, VT323) with monospace fallbacks. A Go program in `cmd/rifty` (standard library only) serves it locally. Go stays out of the browser: no WebAssembly.
- **Run it:** open https://whitegunrose.github.io/rifty-rick/ (published by `.github/workflows/pages.yml` on every push to `main`, app files only, after the Go checks). Locally: double-click `Start Rifty Rick.command`, or run `go run ./cmd/rifty` in the repo (flags: `-port`, `-dir`, `-no-open`). It must be served from `localhost` or `https`. Opened as a `file://` page, the owner's browser (Dia, Chromium-based) hides the input device names.
- **Scripts share one global scope** and load in the order listed in `index.html`. A file may only use, at load time, what earlier files define.
- **Audio input:** the amp appears as **Mustang LT 25** (sometimes **USB Input**). It is also the Mac's default input. Echo cancellation, noise suppression and auto gain are turned off.
- **App name:** set by `APP_NAME` in `js/config.js`, plus the `<title>` and the `<h1 id="appName">` fallback text in `index.html`.
- **Look:** 16-bit pixel style. Colours come only from the 16 CSS variables `--c0` to `--c15`. Frames use the notched `clip-path` pattern; the fretboard is SVG with `shape-rendering: crispEdges` and 4 px pixel units.
- **Owner's setup:** M1 MacBook Pro, Ibanez GIO, Fender Mustang LT25, Dia browser. The owner is a beginner guitarist.

## Where things are

| Path | What it is |
|---|---|
| `index.html` | Markup; loads `css/style.css` and the scripts in `js/` |
| `css/style.css` | All styles |
| `js/` | App scripts, one per area (see `aidlc-docs/design-artifacts/architecture.md`) |
| `cmd/rifty/` | Go local server and its tests |
| `go.mod` | Go module `github.com/whitegunrose/rifty-rick` |
| `Start Rifty Rick.command` | macOS launcher: runs the Go server, or Python if Go is missing |
| `.github/workflows/pages.yml` | Go checks, then deploys `index.html`, `css/`, `js/` to GitHub Pages |
| `README.md` | User-facing overview and setup |
| `aidlc-docs/` | Plans, requirements, design, user stories, research, prompt log and session state |

## Checks

- Go: `gofmt -l .` (must print nothing), `go vet ./...`, `go test ./...`.
- No comments: `grep -rnE '//|/\*|<!--' --include='*.js' --include='*.css' --include='*.html' --include='*.go' . | grep -vE 'https?://'` must print nothing.
- Detection: there is no automated suite yet (US-17). Until there is, serve the app and play notes, or drive Chromium with fake audio (`--use-fake-device-for-media-stream --use-fake-ui-for-media-stream --use-file-for-fake-audio-capture=<wav>`) fed with synthetic plucked notes and chords.
