# MVP user stories

## Personas
| Persona | Description |
|---|---|
| **Beginner Player** | Teaching themselves guitar at home. Knows few note names, plays through the Mustang LT25 into a MacBook, wants to see what they're playing and get better through short practice sessions. |
| **Setup-Shy User** | Comfortable with apps but not with audio settings, permissions or the Terminal. Needs the app to find the amp and explain any problem in plain words. |

## Story summary
| ID | Title | Area | Persona | Priority | Status |
|---|---|---|---|---|---|
| US-01 | Connect the amp | Input | Setup-Shy User | High | ✅ Done |
| US-02 | See the note I play | Detection | Beginner Player | High | ✅ Done |
| US-03 | See the note on the fretboard | Fretboard | Beginner Player | High | ✅ Done |
| US-04 | Tune my guitar | Tuner | Beginner Player | High | ✅ Done |
| US-05 | Recognise my chords | Detection | Beginner Player | Medium | ✅ Done |
| US-06 | Check my timing | Rhythm | Beginner Player | Medium | ✅ Done |
| US-07 | Drill notes on the neck | Practice | Beginner Player | Medium | ✅ Done |
| US-08 | See what I just played | Detection | Beginner Player | Low | ✅ Done |
| US-09 | Get help when audio fails | Input | Setup-Shy User | High | ✅ Done |
| US-10 | Start with one double-click | Launch | Setup-Shy User | High | ✅ Done |
| US-11 | 16-bit retro look | Style | Beginner Player | Medium | ✅ Done |
| US-12 | Chiptune sound effects | Style | Beginner Player | Low | ✅ Done |
| US-13 | Rename the app in one place | Project | Beginner Player | Low | ✅ Done |

### US-01 — Connect the amp
**As a** Setup-Shy User **I want** the app to find my Mustang LT25 by itself **so that** I don't have to understand audio settings.

**Acceptance Criteria**
- ✅ Start listening asks for audio permission once.
- ✅ The amp is selected automatically when its name contains "Mustang", "LT 25", "Fender" or "USB".
- ✅ The Input menu lists every input so I can choose by hand, and my choice is remembered.
- ✅ Refresh inputs finds an amp plugged in after the page loaded.
- ✅ Echo cancellation, noise suppression and auto gain are off, and the guitar is not played back through the speakers.

### US-02 — See the note I play
**As a** Beginner Player **I want** to see the name of the note I pluck **so that** I learn the notes on my guitar.

**Acceptance Criteria**
- ✅ Shows note name, octave and frequency within about 100 ms.
- ✅ Shows how many cents sharp or flat, with "In tune" within 5 cents.
- ✅ A Gate slider ignores hum and noise below the chosen level.

### US-03 — See the note on the fretboard
**As a** Beginner Player **I want** the note lit up on a fretboard **so that** I see where it lives on the neck.

**Acceptance Criteria**
- ✅ 6 strings, open plus 22 frets, standard tuning, high E on top like tab.
- ✅ Every position of the note lights up; the most likely one is brighter.
- ✅ The guess follows where my hand has been playing and returns to open position after a pause.
- ✅ Fret markers at 3, 5, 7, 9, 12, 15, 17, 19, 21.

### US-04 — Tune my guitar
**As a** Beginner Player **I want** a tuner **so that** my guitar sounds right before I practise.

**Acceptance Criteria**
- ✅ Detects which open string I'm closest to and shows cents on an LED bar.
- ✅ Tells me to tighten or loosen.
- ✅ Each string's box turns green once it has been in tune, with a sound effect.

### US-05 — Recognise my chords
**As a** Beginner Player **I want** the app to name the chord I strum **so that** I know I'm fingering it right.

**Acceptance Criteria**
- ✅ Chords mode names major, minor, 7, m7, maj7, power, sus2 and sus4 chords on any root.
- ✅ Shows the chord's notes and a 12-note bar chart of what it hears.
- ✅ Lights up the chord tones in open position on the fretboard.
- ⬜ Verified with the real amp (only synthetic audio so far).

### US-06 — Check my timing
**As a** Beginner Player **I want** a metronome that checks my strums **so that** I learn to keep time.

**Acceptance Criteria**
- ✅ Tempo 30–240 BPM, beats per bar, accented first beat.
- ✅ Each strum shows on a timeline, coloured on time, a bit off or well off.
- ✅ Shows last hit, average offset, percentage on time and my own tempo.
- ✅ A latency adjustment lines hits up with beats.
- ⬜ Latency default verified on the owner's Mac.

### US-07 — Drill notes on the neck
**As a** Beginner Player **I want** a drill that asks me to play notes **so that** I memorise the fretboard.

**Acceptance Criteria**
- ✅ Picks a random string and fret within my chosen frets and strings; the target blinks on the neck.
- ✅ Counts it when I hold the right note for 0.3 s, then moves on.
- ✅ Tells me to go higher or lower when I play a different note.
- ✅ Quiz mode hides the note name.
- ✅ Shows correct count, streak and average time, with a fanfare every 5 in a row.

### US-08 — See what I just played
**As a** Beginner Player **I want** a list of recent notes and chords **so that** I can check a phrase I just played.

**Acceptance Criteria**
- ✅ Shows the last 24 notes or chords, newest first; chords are highlighted.

### US-09 — Get help when audio fails
**As a** Setup-Shy User **I want** clear instructions when the app can't hear me **so that** I can fix it myself.

**Acceptance Criteria**
- ✅ Specific messages for blocked permission, macOS blocking the browser, no input, busy input and unsupported pages.
- ✅ Messages mention Dia and Chrome and the exact System Settings path.
- ✅ The Help tab lists setup steps, troubleshooting and every input the browser can see.

### US-10 — Start with one double-click
**As a** Setup-Shy User **I want** to start the app by double-clicking a file **so that** I don't have to type Terminal commands.

**Acceptance Criteria**
- ✅ `Start Rifty Rick.command` starts a local server on `127.0.0.1`, choosing a free port from 8000 (Go since US-26, Python before).
- ✅ Opens the app in Dia, or the default browser if Dia isn't installed.
- ✅ Closing the Terminal window stops the server.
- ✅ Explains how to install `python3` if it's missing.

### US-11 — 16-bit retro look
**As a** Beginner Player **I want** the app to look like a 16-bit game **so that** practising feels fun.

**Acceptance Criteria**
- ✅ Pixel fonts, a 16-colour palette, notched pixel frames.
- ✅ Pixel-art fretboard, dots, meters and an original pixel guitar logo.
- ✅ Optional CRT scanlines, remembered between visits.

### US-12 — Chiptune sound effects
**As a** Beginner Player **I want** retro sound effects **so that** getting things right feels rewarding.

**Acceptance Criteria**
- ✅ Original square and triangle wave effects for start, stop, clicks, tabs, correct notes, misses, tuned strings and streaks.
- ✅ An SFX button mutes them, remembered between visits.
- ✅ Effects never register as played notes.

### US-13 — Rename the app in one place
**As a** Beginner Player **I want** the app name set in one place **so that** I can rename it easily.

**Acceptance Criteria**
- ✅ `APP_NAME` at the top of the script sets the header and tab title.
