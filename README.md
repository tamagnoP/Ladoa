<p align="center">
  <img src="showcase/tauri/src-tauri/icons/128x128@2x.png" width="128" alt="Ladoa's icon">
</p>

# Ladoa

A private, local-first voice butler for macOS. It lives in the menu bar, listens when you hold two keys, and keeps your to-dos, calendar and notes.

**Based on Roamies by Ken Kai, AGPL-3.0.** The original is [KenKaiii/Roamies](https://github.com/KenKaiii/Roamies); [CREDITS.md](CREDITS.md) says from which commit. This version is changed: what it
does, what it may do, its look and its name.

This is one person's build. It has no releases to download and never updates itself: it is built and installed by hand, with [INSTALL.md](INSTALL.md).

## What it does

- **Talk or type.** Hold ⌃⌥ and speak, or tap ⌥⌘ and type. ⌃⌥S shows or hides it.
- **It answers aloud,** in a voice made on this Mac. The persona, its name and its voice are settings.
- **To-dos, reminders and the calendar,** kept as one with Super Productivity on this Mac.
- **Notes** in an Obsidian vault: it creates and adds to notes in its own four folders, and changes a note you name once you have seen the change and said save.
- **It looks at your screen** when you ask about it, and draws on it to explain or point.
- **It reads files** in the project folders you list, when you ask, and finds a file by name.
- **It hands file work to pi,** a coding agent, in a sandbox. Work that can edit waits for your "send", and a snapshot is taken first.
- **Mission Control,** its window, shows what it is doing, what it keeps and what left the Mac.

## Which model answers

| | Needs |
|---|---|
| Claude (Anthropic) | your sign-in or an API key |
| A local model (Gemma 4 E4B), on this Mac | nothing leaves the Mac |
| Venice.ai, private models only | off until you switch it on; your key |

No other provider can be used.

## What it doesn't do

- It runs no command itself, deletes no note or to-do, and opens only apps you name. One exception is a setting: it may open Super Productivity to read from it.
- It collects nothing and has no analytics. [PRIVACY.md](PRIVACY.md) says what leaves the Mac.
- It never downloads or installs a new version of itself.
- It clicks and types in other apps only if you turn that on.

The exact promises are the guarantees in [CLAUDE.md](CLAUDE.md).

## Where it runs

- **macOS** 13.5 or later, tested on macOS 26 with Apple silicon. The local model and the natural voice need Apple silicon.
- **Linux: not supported yet.** Its code is kept and built by CI.

## The documents

| | |
|---|---|
| [INSTALL.md](INSTALL.md) | Installing, updating and taking it off |
| [PRIVACY.md](PRIVACY.md) | What leaves the Mac, what stays, and where |
| [LOCAL-ONLY.md](LOCAL-ONLY.md) | What this build does, in short; shipped in the app |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to work on it |
| [docs/how-it-was-built/](docs/how-it-was-built/README.md) | How Ladoa was built and tested, with the numbers |
| [docs/DECISIONS.md](docs/DECISIONS.md) | What is decided |
| [docs/BROKEN.md](docs/BROKEN.md) | What is known not to work |
| [docs/archive/](docs/archive/) | The long history |
| [CREDITS.md](CREDITS.md) | What Ladoa is based on, and by whom |

## Licence

[AGPL-3.0](LICENSE). If you distribute a changed version, or run one as a network service, you share its source under the same licence. What it is built
from is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
