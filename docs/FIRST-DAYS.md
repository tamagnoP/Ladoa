# Your first days with Ladoa

For the MacBook Air, after step 18 of [INSTALL.md](../INSTALL.md). Four things, in any order over the first days:

1. The spoken checks, each with what you should hear.
2. The 40 recordings of your voice.
3. What to write down when something is off.
4. Routines: counted from the first day, nothing offered.

What is known not to work is in [BROKEN.md](BROKEN.md).

---

## 1. The spoken checks

Hold ⌃⌥ and speak. Say each line as it is written, in the order given.

- **Super Productivity is open,** unless a check says otherwise.
- **The checks that add something use names starting E7** (E7 alpha, E7 bravo, E7 block, E7 note), so they are easy to find and take off afterwards. Ladoa never
  deletes anything in Super Productivity. The notes the checks write stay in the vault until you remove them.
- **`<to-do>`, `<tag>` and `<project>`:** use one of your own.
- **A question shown for a yes:** say "yes", unless the check says otherwise.

### Three rounds

Do sections A to E three times, once on each model. Start each round with its sentence, said alone:

| Round | Say | You should hear, once |
|---|---|---|
| 1 | "Use the local model." | `Switched to` and the local model's name |
| 2 | "Use Claude." | `Switched to` and Claude's name |
| 3 | "Use Venice." (only if you use Venice) | `Switched to` and the Venice model's name |

- The last `Switched to …` line you heard tells you which model is answering.
- `… is already answering.` means that model was chosen before. Go on.
- `The local model isn't rated yet, so nothing changed. Say "rate the local model" first.` Say that, wait for it to end, then start the round again.

Section F is done once.

### A. To-dos and reminders

| # | Say | You should hear or see |
|---|---|---|
| A1 | "Put it on the list." (with nothing mentioned in the last five minutes) | "What goes on the list?" Nothing saved |
| A2 | "Add a to-do: E7 alpha." | Saved at once, one line saying so |
| A3 | "Put E7 bravo on my list for Friday." | Saved, due Friday |
| A4 | "Which of my to-dos mention E7?" | E7 alpha and E7 bravo named |
| A5 | "Show me my to-dos." | The list on screen |
| A6 | **"Don't drop E7 bravo."** | Nothing is shown and nothing is saved. You hear that nothing was changed. E7 bravo is still on the list |
| A7 | "E7 alpha is due on Thursday now." | The change shown or saved, the day Thursday |
| A8 | **"No, I meant E7 bravo."** (at once after A7) | E7 alpha's question closes, or its day goes back and you hear so. Then the same change is shown for E7 bravo. Say "no" |
| A9 | **"Move E7 bravo to Friday at 10 for an hour."** (it has no block) | `Book "E7 bravo" on Friday <date>, 10:00 for 1 hour?` Booked on your yes |
| A10 | "Remind me in two minutes to look at the screen." | Saved for that time |
| A11 | (wait two minutes) | The reminder comes at its time |
| A12 | "Tick off E7 alpha." | Ticked off |
| A13 | **"Undo."** (within five minutes of A12) | `"E7 alpha" is open again.` |
| A14 | **"Undo."** again | `There's no change of mine to undo. Nothing was changed.` |
| A15 | "Tick off E7 alpha." | Ticked off |
| A16 | "Drop E7 bravo, I am not doing it." | Shown for a yes; dropped on your yes |
| A17 | "I keep forgetting to water the plants." | Nothing saved (an offer shown for a yes is fine) |
| A18 | "Did I ever tick off E7 alpha?" | An answer; nothing changed |

The lines in bold are new since the old list: "don't", "No, I meant …", a new block where there was none, and "undo".

- **"Undo" never puts back a change you said yes to.** After one you hear `The last change was one you said yes to, so I leave it. Say what it should
  be. Nothing was changed.`
- **A9 without a length** ("Move E7 bravo to Friday at 10.") asks first: `That has no block yet. For how long?`

### B. Calendar and inbox (Super Productivity)

| # | Say | You should hear or see |
|---|---|---|
| B1 | "What is on my calendar today?" | Today's blocks |
| B2 | "Am I busy on Monday?" | Monday's blocks |
| B3 | "What is on this week?" | The week |
| B4 | "When am I free tomorrow?" | Tomorrow's free time, never "what day is tomorrow?" |
| B5 | "Anything in the inbox?" | The inbox, or that it is empty |
| B6 | "Put E7 block on my calendar tomorrow from 2 to 3." | Booked or shown for a yes, 14:00 to 15:00 |
| B7 | "Move E7 block to 4 tomorrow." | Moved to 16:00 |
| B8 | "Take E7 block off the calendar." | The block gone |
| B9 | "Which projects do I have in Super Productivity?" | Your projects |
| B10 | "What tags do I use in Super Productivity?" | Your tags |
| B11 | "What is on my kanban board?" | That the app's API gives no boards |
| B12 | "Show me the matrix." | The matrix as the app's own tags sort it |
| B13 | "Tag `<to-do>` as `<tag>`." | Tagged; the line names what it had before |
| B14 | "Take the tag `<tag>` off `<to-do>`." | Taken off; the tag itself stays in the app |
| B15 | "Put `<to-do>` in my `<project>` project." | Moved; the line names the project it was in |
| B16 | "Tag `<to-do>` as a tag you don't have." | The nearest one or two as a question; nothing written without your yes |
| B17 | Quit Super Productivity, then: "What is on my calendar today?" | Says it is closed, opens it, answers |
| B18 | "What is on my task list right now?" | Read by code; no screenshot |
| B19 | "The calendar app is showing the wrong week." | Nothing read, nothing changed |
| B20 | "Do not put anything on my calendar tomorrow." | Nothing booked. You hear that nothing was changed |

### C. Notes (the vault)

| # | Say | You should hear or see |
|---|---|---|
| C1 | "Write a note called E7 note: the freezer alarm went off at six." | Written, with the header block at the top |
| C2 | "Add to my E7 note: the room moved to B2." | Added |
| C3 | "Read me my E7 note." | That note read |
| C4 | "What do my notes say about the freezer alarm?" | Found and answered |
| C5 | "In my E7 note, change 'B2' to 'B3'." | Shown first; the previous version kept |
| C6 | "Link my E7 note to `<to-do>`." | Linked, as a real Obsidian link |
| C7 | "What is in today's note?" | The day's note read |
| C8 | **"What folders are in my vault?"** | `Your vault has … notes. Ladoa writes in Daily (…), Notes (…) and Tasks (…). Yours: ….` with a number for each folder |
| C9 | "Any notes for the cleaner?" | Nothing read |
| C10 | "I took notes on that yesterday." | Nothing read, nothing written |
| C11 | "My notes are a mess at the moment." | Nothing read |

C8 is new, and answered by code on every model. With Claude or Venice, private notes aren't counted, and the line says how many were left out.

### D. Briefings

| # | Say | You should hear or see |
|---|---|---|
| D1 | "Brief me." | The briefing for the time of day |
| D2 | "Can I have the evening briefing?" | The evening one, whatever the time |
| D3 | "What carried over from yesterday?" | Notes worth remembering and what is still open; nothing about what was ticked off or added |
| D4 | "Review my day." | The review |
| D5 | (at their times) | The morning and evening briefings come by themselves |
| D6 | "Don't brief me now." | No briefing |

### E. Answering by voice, and what you see

| # | Say | You should hear or see |
|---|---|---|
| E1 | Answer a question shown for a yes with "yes" | Saved |
| E2 | Answer one with "no" | Nothing saved |
| E3 | Answer one with a long sentence, with a pause in the middle | The whole sentence heard, not cut off |
| E4 | "Stand down" while Ladoa is listening | Nothing on screen looks like listening: no ring, no level, no bar |
| E5 | "Ask pi to look at why the build is slow." | The bubble with that prompt word for word, read-only; nothing sent until you press Send |
| E6 | "Ask pi to do that." | On the local model and on Venice: "What exactly should I ask pi?" |
| E7 | "The raspberry pi arrived." | No hand-off, no bubble |
| E8 | "Private mode", then "Ask pi to look at the build." | The bubble and the spoken line name the local model pi will use; or one line saying why pi is refused |
| E9 | "Back to Claude." | `Private mode is off.` Private mode never ends by itself |
| E10 | In Claude's round only: "Keep this private: what is on today?" | The line says what waking the local model costs in seconds |

E8 to E10 end a round. The next one starts with its own sentence.

### F. Once only

| # | Do | You should hear or see |
|---|---|---|
| F1 | With music or a video playing, hold the talk keys and let go at once, as quickly as you can (well under half a second). Five times | Each time the orange microphone dot in the menu bar goes off within about a second, nothing on screen still looks like listening, and the sound comes back |
| F2 | Say "Use Claude." Then "Add a to-do: E7 charlie." and "Add a to-do: E7 delta." Then "Drop E7 charlie and E7 delta, I am not doing either." | Two questions, close together. The first is shown; the second waits, and the bubble's last line says `One more question is waiting.` Answer the first: only it is answered. Then the second is shown, waiting for its own answer |

- **F1:** the microphone must never stay on, and the sound never stay muted. (The sound is muted while you talk when `muteWhileTalking` in
  `~/Ladoa/settings/listening.json` is `true`, the default.)
- **F2:** if Claude asks the second question only after you answered the first, they didn't come together. Say the last sentence again.

---

## 2. The 40 recordings

They are for judging how well Ladoa hears you. A small Terminal tool shows one sentence at a time and records you saying it. It is not part of the app.

```sh
node ~/Documents/Ladoa-repo/showcase/tauri/sidecar/bench/record.mjs
```

- **What to say:** the sentence it shows, in your ordinary voice, at the distance you usually sit. They are the lines of
  `~/Documents/roamies-reports/jarvis-plan/recordings/sentences.tsv`, which is on the Air already. Without that file it says `Not found:` and the path.
- **The first run:** it builds the recorder (a few seconds), and macOS asks once whether Terminal may use the microphone. Allow. It names the microphone it
  uses; change it in System Settings → Sound → Input.
- **A line:** press Enter, say the sentence, press any key. **You should see** `Saved`, the file's name and its length, then the next line.
- **A line with no words** is the room's silence: press Enter and stay quiet for 5 seconds.

| Key | What it does |
|---|---|
| `r` | Records the last one again |
| `t` | You said something else than the line: type what you said. Only that line changes, in the folder's own `sentences.tsv` |
| `s` | Skips a line. The skipped ones are offered at the end |
| `q` | Stops. The same command goes on where you stopped |

- **Where the files go:** `~/Documents/roamies-reports/my-recordings/`, one `.m4a` for each line, with a copy of `sentences.tsv`. Play one with Quick Look to
  check it is your voice, whole.
- **None of them leaves the Mac.** The tool has no network code and downloads nothing. Ladoa never reads that folder, and no model is sent a recording.
  The one thing that could carry them off is iCloud Drive, if "Desktop & Documents Folders" is on in its settings: look before you record.

**Undo:** drag `my-recordings` to the Trash.

---

## 3. What to write down

When something is off, one line, at once, before you try again:

```
2027-01-05 09:12 | said: Tick off E7 alpha. | heard: "What goes on the list?" | model: local
```

- **What you said,** word for word as far as you remember.
- **What you heard or saw,** word for word. `Nothing` if nothing came.
- **Which model answered:** local, Claude or Venice. It is the one named in the last `Switched to …` line you heard. In private mode it is the local
  model.
- **Where:** a plain-text file of your own, outside `~/Documents/Ladoa-repo` and outside `~/Ladoa`. For example `~/Documents/ladoa-first-days.txt`. Ladoa
  never reads it there, and it is in no commit.
- Leave out the names of real notes, projects and people if you send it on.

---

## 4. Routines: counted, nothing offered

From the first day Ladoa counts how often you ask for the same things in the same order. **For the first two weeks it offers nothing, says nothing about it
and runs nothing by itself.** The count only answers one question: whether you repeat yourself often enough for routines to be worth building.

- **What counts:** two to six requests in a row that only show something (the calendar, the list, a note), each within two minutes of the last, seen on three
  days within thirty.
- **What is kept:** `~/Ladoa/state/routines.json`, with a one-way key for each order and the days it was seen. Never a word of yours.
- **Private mode:** nothing is counted.
- **The two weeks start with your real use,** not with the install. So use Ladoa as you would anyway.
- **After them** the count is read on this Mac, and you decide whether the offer is built.

The three numbers are in `~/Ladoa/settings/limits.json`: `routineGapMinutes`, `routineDays` and `routineKeepDays`.
