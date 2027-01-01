# The documents of the new repository

2026-12-31, branch `documents`, from `main` (`068c1bf`). **Merged on 2027-01-01.** The trial of the install waits for your word.

- **Accepted** (2027-01-01), all five answers yes. Since then `main` was rewritten twice more, so every commit id here is the new one. What changed
  after the yes: 12 checks in `pi.test.mjs` are skipped on Linux, not six; `THIRD_PARTY_NOTICES.md` is corrected; `CREDITS.md` and
  [how it was built](../how-it-was-built/README.md) are new; section 2 and the questions are as you read them.
- **The working clone** is `~/Documents/Ladoa-repo`. `~/Documents/Roamies-mini` and the fork are as they were.
- **No guarantee's words changed:** that section of `CLAUDE.md` is the same, character for character.
- **The app changes in one line:** the address Claude is told. The local model's and Venice's prompts are the same.

## 1. The first commits

| | Done |
|---|---|
| The pull requests | All 8 closed, their branches deleted |
| `8a5794b` | The LESSONS line: merge on this Mac |
| `0656863` | Dependabot's settings file is gone |
| `f67bd85` | On Linux that test's `sandbox-exec` part is skipped and says why. The rest of the test runs there |
| `d8bcbc1` | On Linux a failed test no longer stops the steps after it, so one run shows everything. The job still ends red |

**What else Linux shows:**

| | On Linux (CI, `33f736e`) |
|---|---|
| The sidecar's tests | **Stop at `pi.test.mjs`**, the 78th of 173: it expects pi's macOS sandbox, which Linux doesn't have. The app itself says so there, rightly (BROKEN M90) |
| The 95 tests after it | Not reached by CI. All pass in a run on this Mac standing in for Linux, which stopped at the same line as CI |
| The build | Passes |
| The shell's own tests | 45 of 45 |
| The voice helper's tests | 16 of 16 |
| The app started on a made-up screen | It starts its sidecar and shows itself |

macOS passes whole. CI runs through a draft pull request (number 9), opened only for that; it won't be merged there. Since 2027-01-01
CI runs on a push to any branch, so none is needed.

## 2. Old and new, document by document

### README.md

| Old (the original's, 241 lines) | New (64 lines) |
|---|---|
| "A little buddy that lives on your screen and keeps you on track." | "A private, local-first voice butler for macOS." |
| Badges for downloads, stars, YouTube and Skool; "give it a star" | None. The icon stays |
| "JARVIS", Roamie, Anime Girl, Sarah, Adrian to pick from | None. The persona is a setting |
| Spoken replies through Fish Audio, with your key | A voice made on this Mac |
| Sign in with Claude or ChatGPT, or a key for Gemini, Grok, Kimi | Claude, the local model, or Venice while it is on. No other |
| "Updates itself" | "It never downloads or installs a new version of itself" |
| Windows, Linux (beta) and macOS, with downloads | macOS; "Linux: not supported yet"; built by hand from `INSTALL.md` |
| Uninstall: delete `~/Roamies` and the Fish Audio key | A link to `INSTALL.md` |
| The framework, the community, the star history | Gone |
| No credit line (it was the original) | **"Based on Roamies by Ken Kai, AGPL-3.0."**, the link, and that it is changed |

### INSTALL.md

| Old | New |
|---|---|
| None. The nearest was `T4-his-mac.md`, for the Air, from `~/Documents/Roamies`, with "tell the chat" | 19 steps, each with its command, what you should see, the undo, and what to do if it stops |

- **It opens with the looks back:** step 1 lists private notes with a long header or an odd mark; step 2 lists the hooks in each project handed to pi, and the
  settings in its `.git` that can start a program. Step 3 is pi's version, 0.79 or later.
- Step 2 runs no `git`, since git could start what it looks for. Both looks were tried on a made-up home only.
- **Two ways in:** A, Ladoa starts empty (your choice for the Air); B, everything moves.

### The uninstall text (in INSTALL.md)

| Old (README) | New |
|---|---|
| Drag the app to the Trash | The uninstall's dry run, then the uninstall, then the Trash |
| Delete `~/Roamies`: settings, memory, conversations, vault and records | Notes, memory and settings are **kept**; how to delete them too is one line |
| Delete the Fish Audio key by hand | The Venice key and the four permissions are taken off by the script |
| Steps for Windows and Linux | Gone |

### PRIVACY.md

| Old | New |
|---|---|
| "The AI provider you sign in to (Anthropic …, OpenAI/ChatGPT, or a provider you add …)" | Anthropic; Venice while it is on. Each with what goes and when |
| Fish Audio, GitHub for updates, Hugging Face, Wikipedia, any website | Gone: none is contacted. The two downloads that need your yes are listed |
| "Everything lives in `~/.gg`" | `~/Ladoa`, folder by folder, and what is outside it |
| "Children" | Gone |
| "Email" the original's author, or open an issue on his repository | No contact: one person's build, and it collects nothing |

### LOCAL-ONLY.md (shipped in the app)

| Old (4,119 lines) | New (68 lines) |
|---|---|
| "This copy of Roamies is patched so that …" | "What this build of Ladoa does", in short: what it does itself, who answers, what leaves the Mac, pi, the settings files |

The long one is whole in `docs/archive/`. The sentence on what isn't counted is kept word for word.

### CLAUDE.md, outside the guarantees

| Where | Old | New |
|---|---|---|
| Opening | "This is a personal fork of KenKaiii/Roamies … `local-only` holds what has passed a round's live test by the owner, `next` what is finished and waiting for it" | "Ladoa is a private, local-first voice butler for macOS … Based on Roamies by Ken Kai, AGPL-3.0 …, and changed. All work happens in `tamagnoP/Ladoa`, where `main` is always the current build" |
| How to make a change | "Update `ROADMAP.md` in the same commit as any change of status" | "Update `docs/DECISIONS.md` … as anything decided or reversed, … and `docs/BROKEN.md`" |
| The cap of 40 requests | names `docs/ROUND-4.md` | names `docs/archive/ROUND-4.md` |
| Git, branches | Off `next`; `next` into `local-only` after a live test | Off `main`, named for the work |
| Git, merges | "a fast-forward when it can be" | On this Mac, `git merge --no-ff`, on your word, never on GitHub's website |
| Git, name and address | not said | `tamagnoP` and the no-reply address, checked before the first commit in a clone |
| Git, reports | `~/Documents/roamies-reports` | `docs/reports/` |
| Git, rounds and `TESTS.md` | A spoken test script at each round's end | The checks only you can do are listed in each report, the spoken ones first |
| Git, never push to | `KenKaiii/Roamies` | the same, and nothing more to the fork |

Kept as they were: lessons first, plan first, one commit per change, every step ends pushed, no force-push, `test:all` and your yes before a merge.

### The others

| | Old | New |
|---|---|---|
| `AGENTS.md` | "Roamies: a Tauri 2 desktop app"; Linux (beta); releases | Ladoa; Linux not supported yet; points to `CLAUDE.md` first |
| `CONTRIBUTING.md` | "Bug reports, ideas and pull requests are all welcome"; the original's address | How to work on it; Ladoa's address |
| `docs/DECISIONS.md` | none | What is decided, one line each, dated |
| `docs/ROUND-5.md`, `docs/MINI-1.md` | the two Macs' queues | One note at the top of each: where work goes now. Nothing else changed |
| `docs/BROKEN.md` | 38, 39 and M37 open | Fixed. M90 entered (Linux) |
| Claude is told | "Downloads and source: github.com/tamagnoP/Roamies." | "Downloads and source: github.com/tamagnoP/Ladoa." |
| `Cargo.toml` | "Ladoa: AI desktop companions" | "Ladoa: a private, local-first voice butler for macOS. Based on Roamies by Ken Kai (AGPL-3.0)." |
| `Cargo.toml`, `package.json`, `bench/record.mjs` | the fork's address, the old folder | Ladoa's |

### Moved, and removed

- **To `docs/archive/`, nothing lost:** `ROADMAP.md`, `TESTS.md`, the long `LOCAL-ONLY.md`, `ROUND-4.md`, `DAILY-JOBS.md`. New beside them: `commit-map.txt` (861 old and new
  commits), `branches.md` (the fork's 123 branches), and the three branches never merged, as patches. Neither your real address nor the wrong-number one is in any of them.
- **Removed, one commit of its own (`74a5a64`), the list you were to see (T5, Q18):** `SECURITY.md` and the three issue forms in `.github/ISSUE_TEMPLATE/`. All four
  were the original's; the forms and the policy sent people to him.

## 3. What the trial on this Mac would touch

It follows `INSTALL.md` through the signed build, and runs the setup, the move and the uninstall in a **made-up home**. Ladoa is not put in Applications and not
opened.

**What you do yourself, once**

- **Make the certificate `Ladoa Local`** in Keychain Access (`INSTALL.md`, step 5). It stays in your login keychain. This Mac has no signing identity now.
- **At the build,** type your login password and press **Always Allow** when codesign asks.

**Folders and files made**

| Where | What | Afterwards |
|---|---|---|
| `~/Documents/Ladoa-trial` | A fresh clone of what you accept (`main` once this is merged, else this branch), its packages (0.9 GB) and the build (about 4 GB) | Deleted when you say |
| `~/Documents/Ladoa-trial-home` | The made-up home: a made-up `~/Roamies`, then `~/Ladoa`, its notes, its Python, the move's backup | Deleted when you say |
| The system's temporary folder | The scripts' working files; for the uninstall it is a folder inside the made-up home | Removed by the scripts |

This Mac has 49 GB free.

**Downloads**

| From | What |
|---|---|
| github.com | The clone |
| registry.npmjs.org | The packages not already in `~/.npm` |
| nodejs.org | Node 24.22.2, put inside the app |
| files.pythonhosted.org, github.com | The Python packages, 303 MB. **Only if you say yes** (question 1) |

The Rust packages are here already. No model is downloaded.

**In your real home and system**

- **`~/.npm` and `~/.cargo`:** the package caches may grow.
- **The keychain:** the certificate you make, and codesign's right to use it. Nothing else in it is read: with no Ladoa in Applications, the move and the uninstall
  don't look for a Venice key.
- **The uninstall resets four permissions** for `io.github.tamagnop.ladoa` on the real system, since a made-up home can't stand in for that. None was ever granted here, so
  nothing changes. The old app's identifier is another one.
- **The scripts read the list of running programs.** Another pi session, or a test run, makes them stop.
- **macOS may notice the built `Ladoa.app`** in the trial folder (Spotlight). It goes with the folder.

**Not touched:** Applications and `Roamies.app`, `~/.gg`, `~/.pi`, `~/Ladoa` (there is none, and none is made), Super Productivity, `~/Documents/Roamies-mini`, the
fork, the backup copies.

**What it can't show:** the four permissions, the Claude sign-in, the voice and the spoken checks. Those are the Air's.

## 4. Measured

- **`npm run test:all`** on `33f736e`: green, once.
- **`npm test`** failed once on the way, and I had already pushed the seven commits before it (`d8bcbc1` to `273b522`). It was the guard on the prompts: Claude's changed by the address. `33f736e` puts it
  right.

- The bench and Claude's sets were not run: the local model's prompt and tools are the same, and Claude's changed by one web address. No real request was made.

## 5. Questions

1. **The trial's Python packages (303 MB): download them?** I recommend yes. It is the one large step of the setup that a dry run can't show.
2. **Linux: may the six checks in `pi.test.mjs` be skipped there too,** each saying why? I recommend yes. They expect the macOS sandbox.
3. **Work branches: made from `main` and named for the work,** as this one? T5 had one lasting branch, `mini`. I wrote the first into `CLAUDE.md`, because that is what
   you asked for here.
4. **`THIRD_PARTY_NOTICES.md`:** T5 leaves it untouched, but it still lists the updater and two fonts that are gone, and says "Windows speech model" for Linux's. May I
   correct those lines? I recommend yes.

**Yours, on GitHub:** in Ladoa's settings, Issues, Wiki and Projects are still on (you had chosen off), and the description is "AI assistant". The one you chose is "Ladoa: a
private, local-first voice butler for macOS. Based on Roamies by Ken Kai (AGPL-3.0)."
