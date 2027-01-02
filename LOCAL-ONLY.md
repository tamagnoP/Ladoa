# What this build of Ladoa does

In short, for its owner. The app opens this page from Mission Control → Settings → About. Every setting with its default is in `~/Ladoa/reference`. The long
description, up to 2026-12-31, is `docs/archive/LOCAL-ONLY.md` in the repository; it often calls the app by its earlier name, Roamies.

Based on Roamies by Ken Kai, AGPL-3.0.

## What it does itself

| It can | When |
|---|---|
| Keep your to-dos, reminders and calendar, with Super Productivity | When you ask. What a model chose is shown for a yes first; what your own words say exactly is saved at once, and "undo" puts it back |
| Keep notes in your vault | It creates and adds in `Daily`, `Tasks`, `Projects` and `Notes`. It changes a note you name after you say save, keeps the old version, and deletes none |
| Read, list, find and search files in your project folders | When you ask. A file's text goes to a model when you name the file or say yes |
| Find a file anywhere by its name | When you ask where it is. No model is asked, nothing is opened |
| Look at the screen or a window | When you ask about it. Never the apps on the never-look list |
| Open an app | When you name it. By itself only Super Productivity, to read from it, and it says so |
| Click and type in the app in front | Only with `"allowActions": true` in `settings/privacy.json` |
| Hand a task to pi | The exact prompt is shown first. A task that can edit waits for your "send" |

It runs no command itself, deletes no to-do, task or note, and never downloads or installs a new version of itself.

## Who answers

- **Claude,** through your sign-in, or an Anthropic API key.
- **The local model,** on this Mac. "Private mode" and "keep this private: …" go to it alone.
- **Venice,** only while `venice.use` is on, and only its private models.

Switch by saying "use Claude", "use the local model" or "use Venice", in the icon's menu, or in Mission Control → Systems → Models.

## What leaves the Mac

The conversation with the one that is answering, and nothing else of Ladoa's but Venice's list of models while Venice is on. Words on your masking list go out as
stand-ins; the local model and pi get them as they are.

Ask "What left the Mac today?" for the count. Not counted, because Ladoa can't see them: what the claude program sends to Anthropic by itself without
reporting it (it connects when it starts, and makes small checks such as counting tokens), and pi's own requests.

## pi

- It works in one project folder, in a sandbox. It never works in `~/Ladoa`, except its own workspace.
- A snapshot is taken before work that can edit, in projects that are git repositories.
- It needs pi 0.79 or later. It takes no settings or extensions from the project folder; it does read an `AGENTS.md` or `CLAUDE.md` there.
- Always said: a package installed, a file deleted or moved, a file changed that you didn't name, the network reached, anything pushed.
- Not seen: what a script does by itself, or what runs in a container.

## The settings

Nine files in `~/Ladoa/settings`. Ladoa never writes one. A setting you leave out takes its default. A wrong value in a setting that protects something stops
requests until it is fixed, and the line names the file.

| File | What is in it |
|---|---|
| `voice-and-persona.json` | The persona, your name, the voice, the orb, where its messages show (beside the orb, or under the notch) |
| `listening.json` | Talk keys, shortcuts, listening for answers, standing down, company |
| `day.json` | The working day, routines, briefings, the vault, the self-check |
| `privacy.json` | Masking, the never-look list, file reading, finding files, clicking and typing, learned wordings |
| `pi.json` | Projects, time limits, sending, the sandbox, Docker |
| `models.json` | The models you may choose, Claude, the local model, Venice |
| `limits.json` | Sizes, times and counts |
| `measuring.json` | Measuring |
| `apps.json` | Apps Ladoa may open by itself, to read from them |

## More

- Installing, updating and taking it off: `INSTALL.md` in the repository.
- What is kept where: `PRIVACY.md` there, or Mission Control → Privacy → Places.
- What is known not to work: `docs/BROKEN.md` there.
