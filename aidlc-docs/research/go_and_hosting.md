# Go in the project, and hosting

Notes behind the 2026-11-30 decisions.

## Can Go replace JavaScript in the browser?
Only by compiling Go to WebAssembly (the standard `GOOS=js GOARCH=wasm` toolchain or TinyGo). Even then:
- The page, the SVG fretboard and the Web Audio API are reached through JavaScript; Go would call them through `syscall/js`, so JavaScript remains.
- It adds a build step, and a Go WebAssembly binary is several megabytes (TinyGo is smaller but supports less of the standard library).
- Detection runs once per animation frame on a few thousand samples; JavaScript already does this comfortably, and calls between JavaScript and WebAssembly each frame would eat much of any gain.

Decision: Go is used where it is strongest, a single-binary local server (`cmd/rifty`) and developer tools such as the planned detection test harness (US-17, driving Chromium with chromedp). The browser code stays JavaScript.

## GitHub Pages and privacy
- GitHub Free publishes Pages only from public repositories. Publishing from a private repository needs GitHub Pro, Team or Enterprise.
- A Pages site is reachable by anyone with the URL, even when the repository is private. Access-controlled Pages exist only on GitHub Enterprise Cloud.
- Rifty Rick processes audio entirely in the browser and sends nothing to a server, so a public URL exposes the app's code but none of the owner's playing.
- Pages serves over HTTPS, which browsers treat as a secure context, so input device names are visible without the local launcher.
