# Audio input in the browser on macOS

Findings from getting the Mustang LT25 working, 2026-11-30.

## Device names
- `enumerateDevices()` returns empty labels until the page has been granted audio permission. The app calls `getUserMedia` first and then enumerates.
- On the owner's Mac the amp is listed as **Mustang LT 25** (with a USB id suffix such as `(1ed8:0037)`), sometimes as **USB Input**, and it is the system default input, shown as "Default - Mustang LT 25".
- "Studio" is the name of Discord's input profile, not the device.

## file:// versus localhost
- Opened as a `file://` page in Dia, permission works on the default input but device labels stay hidden, so the input menu shows "name hidden" entries.
- Served from `http://localhost`, which browsers treat as a secure context, every input is listed with its name. This is why the app ships with a local-server launcher.
- Headless Chromium returns `NotSupportedError` for `getUserMedia` on `file://` when no permission UI is available.

## macOS permission
The browser itself needs microphone access in **System Settings → Privacy & Security → Microphone**. Without it, Chromium rejects with `NotAllowedError` and a message mentioning the system. After turning it on the browser must be fully quit and reopened.

## Artifacts
Published claude.ai artifacts cannot request the microphone, so a hosted artifact is not an option for this app. A future HTTPS host (for example GitHub Pages) would work.

## Processing flags
`echoCancellation`, `noiseSuppression` and `autoGainControl` are turned off; they are designed for speech and distort or duck a guitar signal.
