# What is decided

One line each, with its date. The guarantees are in [CLAUDE.md](../CLAUDE.md) and aren't repeated here; they come first where the two seem to differ. How each
decision was reached is in [archive/](archive/) and [reports/](reports/). A decision is changed only on the owner's word, here, in the same commit.

## The app

| Decided | When |
|---|---|
| The name is Ladoa, from "lado a lado", side by side. The persona's name is a setting | 2026-12-20 |
| The licence is AGPL-3.0. The credit is "Based on Roamies by Ken Kai, AGPL-3.0", word for word. Nothing is pushed to the original | 2026-12-20 |
| macOS is built and tested. Linux's code is kept, not supported yet. Windows is not built | 2026-12-20 |
| It never updates itself. The owner installs each build | 2026-12-20 |
| Its messages show beside the orb (`overlay.place` is `"corner"`, the default) or as an island under the notch (`"notch"`). The default changes only on his word | 2027-01-02 |
| Everything of its own is in one folder, `~/Ladoa`. It never writes a settings file | 2026-12-07 |
| Who may answer: Anthropic, Venice.ai (private models) while it is switched on, and the local model | 2026-12-06 |
| `~/.gg` is never read, copied or removed; the sign-in is Ladoa's own | 2026-12-20 |
| The setup is a script he runs, a dry run first. It overwrites nothing and downloads no model | 2026-12-20 |
| The uninstall never removes the notes, the memory, the settings, the note versions or pi's workspace | 2026-12-20 |

## How requests are understood

| Decided | When |
|---|---|
| Anything with a fixed shape is done by code, not by a model | CLAUDE.md |
| Every change is designed and measured on the local model first | 2026-12-02 |
| A change a model chose is shown for a yes, on every route | 2026-11-26 |
| "Undo" said alone puts back the last change code made from his words | 2026-12-28 |
| "No, I meant …" right after a change shows it again for the other to-do, and puts the first back | 2026-12-31 |
| A move of a to-do with no block shows a new block for a yes; its length is asked, not guessed | 2026-12-31 |
| Every wording code reads by itself is on one list, the living table, with examples and traps | 2026-12-26 |

## How the work goes

| Decided | When |
|---|---|
| The repository is `tamagnoP/Ladoa`. `main` is always the current build | 2026-12-31 |
| Its history shows only his commits. The original is credited in the licence, the README and `CREDITS.md`, not in the history; its files are the first commit | 2027-01-01 |
| Everything is built on the Mac mini. The MacBook Air only installs, from `INSTALL.md` | 2026-12-24 |
| Merges are made on the Mac, on his word, never on GitHub's website | 2026-12-31 |
| His commits carry `tamagnoP` and the no-reply address | 2026-12-31 |
| At most 40 real requests a bench run, to Claude or Venice. Runs on the local model are not capped | 2026-12-11 |
| Venice's runs are his, from his own Terminal | 2026-12-20 |
