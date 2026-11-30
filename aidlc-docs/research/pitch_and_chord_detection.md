# Pitch and chord detection choices

## Single notes: YIN
YIN (de Cheveigné and Kawahara, 2002) finds the period of a signal from a normalised difference function. It is accurate on guitar notes, cheap enough to run every frame in JavaScript, and less prone to octave errors than plain autocorrelation. A 3072-sample window at 44.1 or 48 kHz covers about four periods of low E (82.4 Hz).

## Chords: chroma templates
A 12-bin chroma vector sums spectral energy by pitch class, and a cosine match against binary chord templates names the chord. It needs no training data and works for open chords strummed cleanly. Single notes look like major chords because of their overtones, so chord recognition is a separate mode.

## Onsets: spectral flux
The sum of positive changes in the dB spectrum between frames rises sharply on a pick or strum. An adaptive threshold (mean + 1.8 standard deviations of recent frames) adapts to playing volume.

## What cannot be detected reliably
- **String and fret:** a pitch can be played in several places, and timbre differences between strings are subtle through an amp model.
- **Strum direction:** up and down strums produce nearly identical spectra at this level of analysis.

## Test method
Synthetic audio: additive plucked tones with decaying, slightly inharmonic overtones, staggered 12 ms per string for strums, fed to Chromium through `--use-file-for-fake-audio-capture`. Results on 2026-11-30: 8 of 8 single notes and 6 of 6 open chords (G, C, Em, D, Am, E) named correctly. Real-amp testing is still to do.
