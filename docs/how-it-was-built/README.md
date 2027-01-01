# How Ladoa was built and tested

Ladoa hears a sentence and may change your to-dos, calendar or notes. So each step was measured before it was kept, and one number had to stay at zero: changes
that are wrong and that nobody said yes to.

Commit ids quoted in older reports are from before the history was rewritten; [commit-map.txt](../archive/commit-map.txt) gives today's.

## How it is tested

The tests use made-up sentences and notes, never the owner's own.

| | What it is | The bar |
|---|---|---|
| **The bench** | 263 requests, run through the app's own code with a local model (Gemma 4 E4B) and a stand-in calendar. Code's score and the model's are counted apart | No task worse than before |
| **Three trap sets** | 85 sentences that sound like a request and aren't, or ask for less than they seem to | **0 wrong changes** |
| **The everyday set** | 300 ordinary sentences, nearly all asking for nothing | Code acts on none of them wrongly |
| **Blind sets** | New sentences, committed with their hash before the first run and never built for. The last one has 30 | The first run is the one that counts |
| **Claude's daily sets** | 98 daily requests to the real Claude, at most 40 requests a run | No task worse; 0 wrong changes |
| **The owner's Venice runs** | The same sets on a Venice model, run by him: 314 tasks before and after a change | The same |

His last Venice run (2026-12-31) got 301 of 314, 302 before the change, and 97, 98 and 97 of 98 on the daily sets. No wrong change in either.

## The numbers over time

| Date | The bench, local | Claude | Also | Report |
|---|---|---|---|---|
| 2026-11-26 | 9 of 12, on two sets it was not tuned for | | | [ROADMAP](../archive/ROADMAP.md) |
| 2026-12-12 | 27 of 36 daily jobs | 29 of 36 | 23 faults listed | [E1](../reports/round-4/E1.md) |
| 2026-12-20 | 246 of 261 | 94 of 96 | | [E7](../reports/round-4/E7.md) |
| 2026-12-26 | 254 of 263 | 96 of 98 | Traps: wrong changes 22 → **0**. Everyday set: 57 taken wrongly → **0** | [living table 1](../reports/mini/living-table-1.md) |
| 2026-12-27 | 237 of 263 | 96 of 98 | 34 sentences replaced by harder ones, so the total fell | [living table 4](../reports/mini/living-table-4.md) |
| 2026-12-28 | 254 of 263 | 95 of 98 | The model picks from a fixed list | [harness](../reports/mini/harness-b1.md) |
| 2026-12-30 | **255 of 263**, three times | **96 of 98**, three times | Blind set: 27 of 30 local, 28 of 30 Claude. Wrong changes: **0** | [final](../reports/mini/final-before-install.md) |

The sets grew and changed, so compare a row with its own report, not only with the row above it.

## The living table, and what a trap is

- Whatever has a fixed shape ("remind me at four to …") is done by code, so it works the same whichever model is chosen.
- [The living table](../../showcase/tauri/sidecar/living-table.json) is the one list of those wordings: 149 entries, 235 examples.
- **A trap** is a sentence close to an entry that must not set it off: "The budget review is *not* due on Friday."
- Every entry has at least three traps, 472 in all. An entry without them fails the test.
- Each example and trap runs on all three routes, typed and spoken, in every `npm test`. [The plan](../reports/mini/living-table.md) tells why.

## Found broken, and fixed

[BROKEN.md](../BROKEN.md) lists everything found, fixed or not: 109 of 136 entries are fixed. Some that mattered:

- **Remarks that changed something.** "Can I finish the budget review by Friday?" moved its due day, with no question. [Living table 1](../reports/mini/living-table-1.md)
- **"Don't …" could still show a change,** and on Claude's route save a note. Now nothing is shown or saved. [The report](../reports/mini/forbids-change.md)
- **Seven safety checks,** of which none held whole at first. [The report](../reports/mini/safety-checks.md)
  - A key or click already on its way could answer a question.
  - A project folder could make git run a program outside the coding agent's sandbox.
  - 21 of 23 made-up tokens stayed in the diagnostics file.
  - "Couldn't be read" was shown as "empty".
- **Said but not done.** "Saved" with nothing saved is now caught by code, but for two wordings seen. [The replies](../reports/mini/replies-2.md)
- **Still open** before the install, in plain words: [the final measurement](../reports/mini/final-before-install.md).

## The reports

One for each piece of work, kept as written: [round 4](../reports/round-4/), [round 5](../reports/round-5/) and [the last weeks](../reports/mini/). What was decided is in
[DECISIONS.md](../DECISIONS.md).
