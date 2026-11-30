# Split files and Go launcher plan

Stories US-25 and US-26. Approved by the owner on 2026-11-30 (roadmap answers and the Go decision card).

- [x] Move styles to `css/style.css`.
- [x] Split the script into classic scripts in `js/`, loaded in dependency order, sharing global scope as before.
- [x] Re-run the synthetic detection tests and compare with the single-file results (identical).
- [x] Write `cmd/rifty`: finds the repo folder, binds `127.0.0.1` on the first free port from 8000, serves files with `Cache-Control: no-store`, returns 404 for dotfiles, opens Dia or the default browser, shuts down on Ctrl+C.
- [x] Unit tests for serving, dotfile blocking, folder discovery and port fallback; `gofmt`, `go vet`, `go test` clean.
- [x] Launcher runs `go run ./cmd/rifty`, falling back to Python when Go is missing.
- [x] Update CLAUDE.md, README, architecture, stories and session state.

## Confirmed Decisions
| Decision | Answer |
|---|---|
| Module system | Classic scripts, not ES modules, so the split changes no behaviour |
| `go:embed` | Not used, because its directive is written as a comment; the server reads files from disk |
| Go module path | `github.com/whitegunrose/rifty-rick` |
