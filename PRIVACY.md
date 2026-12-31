# Privacy

2026-12-31. Ladoa is one person's own build. It has no servers, no analytics and no telemetry, and it collects nothing.

## What leaves the Mac

| Where to | What | When |
|---|---|---|
| **Anthropic** | The conversation: your words, the app and window in front, what Ladoa remembers, an outline of your to-do list, and the to-dos, notes, files or pictures of the screen a request needs | While a Claude model answers |
| **Venice.ai** | The same kind of conversation, and a read of its list of models | Only while `venice.use` is on and one of its models is chosen; only models Venice marks private |
| **registry.npmjs.org** | A download of the claude program, once | At the first Claude sign-in, after your yes |
| **files.pythonhosted.org, github.com** | Downloads of the Python packages, once | In the setup you run yourself, after your yes |

- Words on your masking list go to Anthropic and Venice as stand-ins. A request marked private goes to the local model only.
- **Programs with connections of their own:** the claude program, pi (with its own provider), and your browser when you open a link. Ladoa can't see what they
  send.
- **Speech** is turned into text on the Mac by Apple's recogniser. Before macOS 26, on a Mac without on-device recognition, Apple's recogniser may use Apple's
  servers. macOS itself may download its speech files.
- **Building the app** downloads its packages and Node, as [INSTALL.md](INSTALL.md) lists.

"What left the Mac today?" is answered from a record of every request: when, to whom and how much, never the words.

## What stays on the Mac

- The local model, the voice, the notes, the memory and the settings.
- Super Productivity is reached on this Mac only (`127.0.0.1:3876`). Its token is read from its own file for each request.
- The microphone opens while you hold the talk keys, and for a short time after a question to hear the answer.
- The screen is captured only when you ask about it. Apps on the never-look list are never captured.

## What is kept, and where

In `~/Ladoa`, which only your account can open:

| Folder | What |
|---|---|
| `settings/` | Your settings. Ladoa never writes one |
| `vault/`, `note-versions/` | Your notes, and the earlier version of each note Ladoa changed |
| `memory/` | What Ladoa remembers, and your to-dos |
| `conversations/` | Claude's conversations, the newest 60 |
| `records/` | The activity log (7 days), the record of requests (90 days), error output |
| `pi/` | What was handed to pi (30 days), and pi's workspace |
| `sign-in/` | The Claude sign-in and the claude program |
| `state/`, `reference/`, `reports/`, `python/` | The app's state, the defaults, the diagnostics files you save, the Python environment |

Outside it:

- the Venice key, in the macOS Keychain;
- the window's storage, in `~/Library/WebKit` and `~/Library/Caches`, under `io.github.tamagnop.ladoa`;
- the model files, in `~/.cache/huggingface/hub`;
- undo snapshots inside the git projects you hand to pi.

Mission Control → Privacy → Places shows the whole list. **Save Diagnostics…** writes a file in `~/Ladoa/reports` only when you choose it. Keys, names and your
home folder are taken out first, and nothing is uploaded.

## Deleting it

"Taking Ladoa off" in [INSTALL.md](INSTALL.md). Your notes, memory and settings are kept; you delete those yourself.
