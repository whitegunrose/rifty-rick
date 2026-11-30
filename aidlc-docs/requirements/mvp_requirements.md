# MVP requirements

Status: delivered 2026-11-30. Stories: `../story-artifacts/mvp_user_stories.md` (US-01 to US-13).

## Goal
A beginner guitarist plugs an Ibanez GIO into a Fender Mustang LT25, connects the amp to an M1 MacBook Pro over USB, and sees in real time what they are playing on a fretboard, so they can learn the neck, tune, keep time and practise.

## Environment
| Item | Requirement |
|---|---|
| Computer | macOS on Apple silicon (M1 MacBook Pro) |
| Browser | Chromium-based: Dia (owner's browser) or Google Chrome |
| Audio input | Mustang LT25 USB audio, listed as "Mustang LT 25" or "USB Input" |
| Install | Go (preferred) or macOS's `python3` for the local server |
| Network | Only to load two Google Fonts; the app works with fallback fonts offline |

## Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | Ask for audio input permission, list every audio input, and select the amp automatically when its name matches "Mustang", then "LT 25"/"Fender", then "USB". |
| FR-02 | Open the input with echo cancellation, noise suppression and auto gain control off. Never route the guitar to the speakers. |
| FR-03 | Detect the pitch of a single note between about 70 Hz and 1400 Hz and show note name, octave, frequency and cents off. |
| FR-04 | Show a 6-string, 22-fret fretboard in standard tuning (E A D G B E), high E on top like tablature, and highlight every position of the detected note, with one marked as most likely. |
| FR-05 | Provide a tuner for the six open strings that shows how far the nearest string is from pitch and marks strings that have been within 5 cents. |
| FR-06 | In Chords mode, recognise major, minor, dominant 7, minor 7, major 7, power, sus2 and sus4 chords on all 12 roots and highlight chord tones in open position. |
| FR-07 | Detect strum and pick onsets, and with the metronome on, report each hit as early, on time or late in milliseconds, with a latency adjustment. |
| FR-08 | Offer a note drill with a chosen fret range and string set, an optional quiz mode that hides the note name, and score, streak and average time. |
| FR-09 | Show recently played notes and chords. |
| FR-10 | Explain setup and every input error in plain language, including macOS microphone permission for the browser. |
| FR-11 | Start from a double-clickable launcher that serves the app on `localhost` and opens it in the browser. |
| FR-12 | Use a 16-bit pixel-art style and original chiptune sound effects that can be muted. |
| FR-13 | Let the app name be changed in one place. |

## Non-functional requirements
| ID | Requirement |
|---|---|
| NFR-01 | Visual response to a plucked note within about 100 ms. |
| NFR-02 | Static files, no build step, no frameworks. (Single file in the MVP; split into `css/` and `js/` by US-25.) |
| NFR-03 | No audio or data leaves the computer. The launcher's server binds to `127.0.0.1` only. |
| NFR-04 | Per-viewer settings (gate, mode, input, latency, mute, CRT) persist in `localStorage`, and the app still works when storage is blocked. |
| NFR-05 | No comments in code; documentation lives in `aidlc-docs/`, `README.md` and `CLAUDE.md`. |

## Out of scope (MVP)
- Telling up strums from down strums.
- Knowing for certain which string and fret produced a note.
- Alternate tunings, left-handed layout, songs and lessons (see the roadmap).
