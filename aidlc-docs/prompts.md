# Prompt log

Every owner prompt in order, with a one-paragraph summary of the response. Append only. Entries 1 to 9 were logged retroactively on 2026-11-30 when the AI-DLC workflow was adopted.

## 1. 2026-11-30 — The idea
> I have an Ibanez Gio guitar and a Fender Mustang LT25 amp that I can plug into my m1 macbook pro. I want you to build an application that I will use to learn the guitar. I am currently a beginner and am looking to improve. [...] Is it possible to create an application that shows what strings im playing, what notes im playing, what frets im hitting, how im strumming, etc? [...] I would like to have a visualization of the 6 strings on a fretboard, and when I play a note on the guitar, I want that note to reflect on the application. What do we need in order to get this setup?

Built a single-file browser app ("Fretboard Live") using the Web Audio API and `getUserMedia` with echo cancellation, noise suppression and auto gain off. It detects single notes with the YIN algorithm (name, octave, cents), shows every matching position on a 6-string, 22-fret fretboard with a best guess, and adds a tuner, chroma-based chord recognition, spectral-flux strum timing with a metronome, and a note drill. Explained that exact string and fret can only be guessed and strum direction can't be detected. Tested with synthetic plucked notes and chords through Chromium's fake audio input.

## 2. 2026-11-30 — Input name correction
> I was mistaken. Discord reads the input device as `Mustang LT 25` but the *Input Profile* reads as `Studio`

Changed the automatic input selection and the instructions to look for "Mustang LT 25" instead of "Studio".

## 3. 2026-11-30 — Input not found
> my macbook is reading `Mustang LT 25` as a `USB Input`, but the HTML file you provided me can't find this input

Matched "Mustang", "LT 25"/"Fender" and "USB" in that order, listed every input in the menu, added a Refresh inputs button, a list of visible inputs in the Help tab, and specific error messages for macOS microphone permission, missing devices and busy devices.

## 4. 2026-11-30 — Browser is Dia
> I'm using the Dia browser which is a Chromium based browser

Made all messages browser-neutral (Dia or Chrome) and added a fallback: serve the folder with `python3 -m http.server` and open it at `localhost`.

## 5. 2026-11-30 — localhost works
> running the server in python and opening the local host shows all my inputs, but downloading the HTML file doesnt

Made `localhost` the main way to run the app: added a double-clickable `.command` launcher that starts a server bound to `127.0.0.1` on the first free port from 8000 and opens the app in Dia. Noted the amp is also the Mac's default input.

## 6. 2026-11-30 — Retro restyle
> I am going to get setup on a github repo so that we don't have to keep downloading like this. Standby for that. In the meantime, I want you to make the UI look as retro as possible with pixel art and that old timey pixelated look. Ask me any clarifying questions you have. I also am going to give this app a name, you'll see it when I make the repo

Started a 16-bit pixel restyle while the owner chose between 8-bit and 16-bit and decided on sound effects.

## 7. 2026-11-30 — 16-bit and chiptune
> let's do a 16 bit look. what is a retro chiptune sound effect? i dont know what that is, but it sounds cool so let's go with that

Explained chiptune sound. Finished the restyle: Press Start 2P and VT323 fonts, a 16-colour palette, notched pixel frames, a pixel-art fretboard and an original pixel guitar sprite, an LED tuner, segmented meters and an optional CRT scanline effect. Added original synthesized chiptune effects (correct-note blip, drill streak fanfare, string-tuned ding, button clicks) with an SFX mute button. Re-ran the detection tests.

## 8. 2026-11-30 — Repo shared
> I believe to have just shared my repo folder with this Claude project, can you check to make sure you can see it please?

Confirmed access to `~/DEV/rifty-rick`.

## 9. 2026-11-30 — Name confirmed
> you are correct on the name. let's get started

Renamed the app to Rifty Rick and wrote `index.html`, `Start Rifty Rick.command` and an expanded `README.md` (keeping the owner's description) into the repo. Nothing was committed.

## 10. 2026-11-30 — Workflow, no comments, CLAUDE.md, .gitignore
> make sure you read the /anthropic-skills:aidlc-project-workflow skill for working on this project with me. We can ignore the whole "textbook" section. All I would like for you to do with this project is write proper documentation. Also, make sure you leave out comments in code, I don't want you writing any comments in code for this app. Please put these instructions in a CLAUDE.md file for this repo. Also, can we put anything in the .gitignore?

Wrote `CLAUDE.md` with the rules (AI-DLC workflow without the study guide, no code comments, owner commits, plan before work, prompt log, roadmap sync, original art only) and project facts. Added a `.gitignore` for macOS files, editor folders, logs, `node_modules`, env files, test output and generated test audio. Removed every comment from `index.html` and the launcher and re-ran the detection tests. Set up `aidlc-docs/` with this log, session state, MVP requirements, architecture, research notes, MVP user stories, and a draft feature roadmap plan and stories for review.

## 11. 2026-11-30 — Roadmap answers
> 1. I want all of those stories. I will be thinking of features to add as we go along, there will be more.
> 2. it's okay to have `aidlc-docs` committed to repo
> 3. split the app into separate files, please. is it possible to use Go anywhere here for this website? maybe instead of javascript? let me know please.
> 4. Ideally I would like this to be an app that only I can use, but if the repo has to be public in order for me to make it on GitHub pages, then yes, that is fine
> 5. Yes, Rifty Rick can reuse art/characters from Riff Shack. Later down the line, I would like Rifty Rick to have an original character named Rick to be our companion in this application

Recorded the answers in the roadmap plan and approved every story. Explained that Go can only run in a browser as WebAssembly, which still needs JavaScript for the screen and audio, and asked where to use Go. Noted that GitHub Pages from a private repo needs GitHub Pro and the site URL is public either way. Added US-25 (split files), US-26 (Go launcher) and US-27 (Rick, the companion).

## 12. 2026-11-30 — Go decision
> Chose "Go for the launcher and tools" on the decision card asking "Where should Go be used in Rifty Rick?"

Split the app into `index.html`, `css/style.css` and 12 classic scripts in `js/` with identical detection results. Wrote `cmd/rifty`, a standard-library Go server bound to `127.0.0.1` that finds a free port, hides dotfiles, disables caching and opens Dia, with unit tests; the launcher runs it and falls back to Python. Updated CLAUDE.md, README, architecture, stories and session state, and built the Rifty Rick Feature Roadmap page.

## 13. 2026-11-30 — Repo visibility and Rick
> I do not have GitHub pro, so I will make my repo public right now and update you when that is done. Don't worry about Rick for now, we can worry about him later

Recorded that the repo will be public so GitHub Pages can publish it (US-19), and that Rick's design (US-27) is deferred. Updated the roadmap plan, stories, roadmap page and session state.

## 14. 2026-11-30 — Pushing safely
> can you make sure the state of my git status is okay to push?

Checked the repo: the owner's commit held all app and doc files, was authored only by the owner, kept the launcher executable and contained no secrets; five doc edits made after the commit were still unstaged. Gave commands to include them.

## 15. 2026-11-30 — Undoing the commit
> I just ran a `git reset` to undo that commit you're talking about that I did because I didn't know you were going to make changes as I was committing. so its still good? i dont think that commit should be there anymore

Explained that a plain `git reset` only unstages and the commit was still there, and gave `git reset --soft HEAD~1` commands to fold everything into one commit. Agreed not to touch files meanwhile.

## 16. 2026-11-30 — Repo public
> https://github.com/whitegunrose/rifty-rick
> repo is now public

Wrote the US-19 plan (`plans/us19_github_pages_plan.md`): a GitHub Actions workflow that runs the Go checks and publishes only the app files, with the web address as the main way to open the app. Asked for approval.

## 17. 2026-11-30 — US-19 approved
> Chose "Approve as written" on the decision card asking "Approve the GitHub Pages hosting plan for Rifty Rick?"

Added `.github/workflows/pages.yml`, made the web address the main way in across Help, error messages and README, and tested the built site under `/rifty-rick/` with the detection tests. Updated the plan, stories, roadmap, CLAUDE.md, architecture and session state. The owner needs to set the Pages source to GitHub Actions and push.
