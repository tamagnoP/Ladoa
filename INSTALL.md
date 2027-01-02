# Installing Ladoa

For a Mac with Apple silicon. This page is enough by itself: every command is here, with what you should see and how to undo it.

- **Run each command in Terminal,** in the order given. Copy the whole box.
- **If a step stops, or shows something else,** go no further. Write down the step's number and the words on the screen (last section).
- **Nothing is deleted** until step 19, and that one is your choice.

| Steps | |
|---|---|
| 1 to 3 | **Before anything is installed:** two looks back at the old build, and pi's version |
| 4 to 8 | Tools, certificate, code, build |
| 9 to 13 | The old app aside, Ladoa in place, its setup, the model files |
| 14 to 18 | Sign-in, permissions, notes, the checks |
| 19 | Taking the old app off |
| After | Updating, taking Ladoa off, the way back |

**Two ways in.** Choose now:

- **Way A, Ladoa starts empty.** The old `~/Roamies` folder, if there is one, is renamed aside and kept. You bring across by hand what you want.
- **Way B, everything moves.** `~/Roamies` becomes `~/Ladoa`: notes, memory, settings, conversations.

On a Mac that never had Roamies: way A, and skip steps 1, 2, 9 and 19.

---

## 1. Look back: private notes the old build may have missed

The old build could miss a note's `private` mark in two cases: a header longer than 2,048 bytes, or a mark written another way (`True`, `yes`, in quotes). Such a
note's text could have gone to Claude or Venice when a search or a read found it.

This lists those notes. It reads your notes on this Mac only, prints names only, and changes nothing. If your vault isn't `~/Roamies/vault`, put its folder in
the line that starts `v=`.

```sh
python3 -c "
import pathlib,re
v=pathlib.Path('~/Roamies/vault').expanduser(); n=0
for f in v.rglob('*.md'):
    n+=1; b=f.read_bytes(); m=re.match(rb'---\r?\n(.*?\n)---',b,re.S)
    k=m and re.search(rb'(?mi)^private:\s*([\x22\x27]?)(true|yes)\1\s*$',m[1])
    if k and (m.end()>2048 or not re.search(rb'(?m)^private:\s*true\s*$',m[1])): print('LOOK AT', f.relative_to(v))
print(n,'notes read')
"
```

**You should see** a last line such as `214 notes read`. Each line `LOOK AT …` above it is a note the old build could have taken for an ordinary one.

- **None listed:** no note there now had this fault. A note changed or deleted since can't be seen.
- **Some listed:** write the names down. Ladoa reads every one of these marks correctly, so nothing in the notes needs changing.
- **`0 notes read`:** the folder is wrong. `grep '"vault"' ~/Roamies/settings/day.json` shows the right one, or nothing when it is the usual place.

If macOS offers to install the Command Line Tools instead, press **Install** and run it again.

**Undo:** nothing was changed.

## 2. Look back: programs left in a project's `.git`

After a hand-off that could edit, the old build ran `git` outside pi's sandbox, and `git` runs what a project's `.git` folder names. pi could write there.

This lists every project the old build's settings or records name, with the hooks and the settings in its `.git` that can start a program. It reads the files as
text, runs no `git`, and changes nothing. The records go back 30 days: look the same way at any project you handed over before that and took off the settings.

```sh
python3 -c "
import json,pathlib,re
h=pathlib.Path.home(); r=h/'Roamies'; dirs={str(r/'pi/workspace')}
try:
    s=json.loads((r/'settings/pi.json').read_text()); p=s.get('projects') or []
    dirs|={str(x) for x in [s.get('project'),*(p.values() if isinstance(p,dict) else p)] if x}
except FileNotFoundError: print('no settings/pi.json: only the records are used')
for f in (r/'pi/records').glob('*.jsonl'):
    for l in f.read_text(errors='replace').splitlines():
        if '_handoff' in l[:40]:
            try: dirs.add(json.loads(l)['project'])
            except Exception: print('a line in', f.name, 'could not be read')
for d in sorted({str(pathlib.Path(x).expanduser()) for x in dirs}):
    g=pathlib.Path(d)/'.git'
    if not g.is_dir(): print('-', d, '(a .git file: look in the folder it names)' if g.is_file() else '(no git folder)'); continue
    print('-', d)
    for x in sorted((g/'hooks').glob('*')):
        if not x.name.endswith('.sample'): print('   HOOK', x.name)
    for c in ('config','config.worktree','info/attributes'):
        if (g/c).is_file():
            for l in (g/c).read_text(errors='replace').splitlines():
                if re.search(r'(?i)hookspath|fsmonitor|command|proxy|helper|clean|smudge|process|textconv|external|program|pager|editor|askpass|filter|^\s*path\s*=',l): print('   SETTING', l.strip())
"
```

**You should see** one line for each project. Under it:

- **Nothing:** nothing is there.
- **`(no git folder)` after the name:** the folder has no `.git`, or isn't there any more. Nothing to look at.
- **`(a .git file: …)` after the name:** the project keeps its git folder elsewhere. Open the `.git` file in a text editor; it names the folder to look in.
- **`HOOK …`:** a program git runs. Common ones that people or tools put there: `pre-commit`, `commit-msg`, `pre-push`, `post-checkout`, `post-merge` (husky,
  pre-commit, git-lfs). **Be wary of `post-index-change` and `reference-transaction`:** few tools use them, and the old build's git would have run them.
- **`SETTING …`:** a line of the project's git settings that can start a program. `[filter "lfs"]`, `filter = lfs` and `git-lfs …` are git-lfs.
  `helper = …` is how git signs in.

**If one isn't yours:** don't run `git` in that project. Open the file in a text editor, write down its name and what it says, and stop here.

**Undo:** nothing was changed.

## 3. pi's version

Ladoa hands work only to pi 0.79 or later: an older one can't be told to ignore a project's own settings and extensions.

```sh
pi --version
```

**You should see** a number. `0.79.0` or anything later is right (`1.5.0` and `1.12.0` are later).

- **Older:** write the number down, then `pi update`, and look again.
- **`command not found`:** pi isn't on this Mac. Everything but hand-offs works without it.

**Undo:** install the version you wrote down again, the way pi was installed.

---

## 4. The tools

Look first; install only what is missing.

| Tool | Look | You should see | If it is missing |
|---|---|---|---|
| Apple's Command Line Tools | `xcode-select -p` | a path | `xcode-select --install`, then press Install |
| Homebrew | `brew --version` | a version | the command on https://brew.sh |
| Node | `node -v` | `v22` or later | `brew install node` |
| Rust | `cargo --version` | a version | `brew install rust` |
| Tauri's command line tool | `cargo tauri --version` | `tauri-cli 2.` and more | `cargo install tauri-cli --version 2.12.4 --locked` |
| Python 3.12 | `/opt/homebrew/bin/python3.12 --version` | `Python 3.12.` and more | `brew install python@3.12` |

- **Python:** 3.10 works too. One from Anaconda also works, and then nothing needs installing: `which -a python3.12 python3.10` lists the ones this Mac has.
  Write the full path down (such as `/opt/homebrew/anaconda3/bin/python3.12`); step 12 asks for it.
- **Space:** keep 5 GB free for the build (the repository's folder grows to 2 GB, and the Rust packages in `~/.cargo` come on top), 5.5 GB for the model
  files if they aren't there, and 1.1 GB for the Python packages (303 MB to download).

**Undo:** `brew uninstall` and the name; `cargo uninstall tauri-cli`.

## 5. The signing certificate

It keeps the four permissions of step 16 through every later build. Each Mac makes its own, once. Never export it.

1. Open **Keychain Access** (⌘ Space, type its name).
2. **Keychain Access → Certificate Assistant → Create a Certificate…**
3. **Name:** `Ladoa Local`, exactly. **Identity Type:** Self Signed Root. **Certificate Type:** Code Signing. Tick **Let me override defaults**. **Create**, then
   **Continue** on the warning.
4. **Validity Period (days):** `3650`. **Continue**.
5. **Certificate Information:** leave the name, and leave every other field empty, the email address too. **Continue**.
6. **Continue** through the next pages without changing anything, up to **Specify a Location**.
7. **Keychain:** login. **Create**, then **Done**.

```sh
security find-identity -p codesigning | grep "Ladoa Local"
```

**You should see** one line ending `"Ladoa Local" (CSSMERR_TP_NOT_TRUSTED)`. "Not trusted" is expected; leave it so. Two lines with different codes: delete one in
Keychain Access → login → My Certificates.

**Undo:** delete it there. A new one means granting the permissions again.

## 6. The code

```sh
git clone https://github.com/tamagnoP/Ladoa.git ~/Documents/Ladoa-repo
git -C ~/Documents/Ladoa-repo remote set-url --push origin no-push://install-only
git -C ~/Documents/Ladoa-repo log -1 --oneline
```

**You should see** the last commit of `main`. The second line makes sure nothing is ever pushed from this Mac.

**If it says the folder exists already:** it was cloned before. Go to "Updating".

**Undo:** drag `~/Documents/Ladoa-repo` to the Trash.

## 7. Its packages, and the certificate's name

```sh
cd ~/Documents/Ladoa-repo/showcase/tauri/sidecar && npm ci
printf 'Ladoa Local\n' > ~/Documents/Ladoa-repo/showcase/tauri/signing-identity
```

**You should see** `added` and a number of packages. They come from registry.npmjs.org, each checked against the list in the repository.

npm may add a line about a `vulnerability` and warnings about `install-scripts`. Leave them: don't run `npm audit fix` or `npm install-scripts approve`. Either
would change the packages away from that list.

**Undo:** drag `node_modules` in that folder, and the file `signing-identity`, to the Trash.

## 8. The build

```sh
cd ~/Documents/Ladoa-repo/showcase/tauri && TAURI_BUNDLES=app ./build.sh
```

**You should see:**

- `Signing with the local identity "Ladoa Local" (…)`, at the start.
- Downloads: the Rust packages from crates.io, and Node from nodejs.org, checked against its published sum.
- Two warnings, both expected: `package.homepage is redundant`, and near the end `skipping app notarization`.
- A window: codesign wants to use the key "Ladoa Local". Type your login password and press **Always Allow**, each time it asks. The build waits for it as
  long as it takes. If the output stops at `Signing …` and no window shows, it is behind another window.
- `Finished 1 bundle at:` and a path ending `Ladoa.app`.

**Check:**

```sh
codesign -dr- ~/Documents/Ladoa-repo/showcase/tauri/src-tauri/target/release/bundle/macos/Ladoa.app 2>&1 | tail -1
```

**You should see** `identifier "io.github.tamagnop.ladoa" and certificate` in the line. `cdhash` instead means step 7's second line is missing: run it, then build
again.

**If it stops at once** with `isn't in the keychain` or `Two or more certificates`: step 5.

**Undo:** nothing is installed yet. The build is in the repository's folder.

---

## 9. Quit the old app and pi

1. In Roamies' menu: **Open at Login** off, then **Quit**.
2. End every pi session in its terminal. Quit Obsidian (⌘Q).

```sh
pgrep -fl '^pi( |$)|/bin/pi( |$)|pi-coding-agent|Roamies\.app|Ladoa\.app|sidekick\.mjs'; pgrep -xl Obsidian
```

**You should see** nothing. Anything listed is still running: quit it.

**Undo:** open them again.

## 10. Put Ladoa in Applications

Don't open it yet.

```sh
ditto ~/Documents/Ladoa-repo/showcase/tauri/src-tauri/target/release/bundle/macos/Ladoa.app /Applications/Ladoa.app
```

**You should see** nothing. Leave `Roamies.app` where it is, and don't open it again.

**Undo:** drag `Ladoa.app` to the Trash.

## 11. The old folder

### Way A: aside

```sh
mv ~/Roamies ~/Roamies-before-Ladoa
```

**You should see** nothing. `No such file or directory` means there was none, which is fine.

**Undo:** `mv ~/Roamies-before-Ladoa ~/Roamies`

### Way B: moved

First what it would do. This changes nothing:

```sh
/Applications/Ladoa.app/Contents/MacOS/node /Applications/Ladoa.app/Contents/Resources/sidecar/move-to-ladoa.mjs --dry-run
```

**You should see** what moves, the backup it makes first, and any setting that names `~/Roamies`. If a line starts `In the way:`, or the last says
`The move would stop here.`, stop.

Then the move. Type `move` when it asks:

```sh
/Applications/Ladoa.app/Contents/MacOS/node /Applications/Ladoa.app/Contents/Resources/sidecar/move-to-ladoa.mjs
```

**You should see** `Moved: ~/Roamies is ~/Ladoa now.`, with the backup's name, and a line about the Venice key. If a Keychain window asks about `roamies-hands` or
`ladoa-hands`: your login password, **Allow**.

Its last line says `Now run the setup.` That is step 12.

If it lists settings to change, put each new value in place yourself, in a plain-text editor (`nano` and the file's path; Ctrl-O and Return save, Ctrl-X leaves).

**Undo,** before step 12: `mv ~/Ladoa ~/Roamies`

## 12. The setup

First what it would make. This changes nothing:

```sh
/Applications/Ladoa.app/Contents/MacOS/node /Applications/Ladoa.app/Contents/Resources/sidecar/setup.mjs --dry-run
```

**You should see:**

- `It makes (only what isn't there):` and a list: folders in `~/Ladoa`, the settings files, an empty memory, the vault's four folders and two views.
- `~/Ladoa/python/: a Python environment …`, with its download: 110 packages, 303 MB, from files.pythonhosted.org and github.com.
- The model files, each `there` or `missing`. Keep the lines that say how to fetch one, for step 13.
- `A dry run: nothing was made.`

**If it says `It stops here, and nothing was made:`**, look at the line under it:

| It says | Do |
|---|---|
| `Your Ladoa files are still in …` | Way A: rename each place it names, as in step 11, adding `-before-Ladoa` to its name. Way B: step 11 isn't done |
| `No Python here is one the list covers` | Add `--python` and the full path of a Python 3.12 or 3.10 to both commands, for example `--python /opt/homebrew/anaconda3/bin/python3.12` |
| Anything else | Stop |

Then the setup. Type `yes` for the list, and `yes` again for the download:

```sh
/Applications/Ladoa.app/Contents/MacOS/node /Applications/Ladoa.app/Contents/Resources/sidecar/setup.mjs
```

**You should see** `The Python environment is in ~/Ladoa/python.`, then `Made:` and what it made.

- **`pi is running` or `Quit Ladoa first.`:** step 9.
- **`The Python environment wasn't made: …`:** it took out what it had begun, and the rest is made. Run the same command again; it then names a path to put into two
  settings files yourself.
- **Way B:** it changes no settings file of yours. To keep the Python your settings name, add `--no-python` to both commands. Otherwise put the path it names,
  whole, into `kokoro.python` in `~/Ladoa/settings/voice-and-persona.json` and `local.start.python` in `~/Ladoa/settings/models.json` yourself.

**Undo:** way A: drag `~/Ladoa` to the Trash. Way B: only what `Made:` lists is new.

## 13. The model files

Only if step 12 said `missing`. Run each line it gave, with `~/Ladoa/python/bin/` in front of `hf`. They look like this:

```sh
~/Ladoa/python/bin/hf download mlx-community/gemma-4-e4b-it-4bit --revision 475b9088d29754a3379866cf5aeb6b41acd313c2
```

They come from huggingface.co: the local model (4.8 GB), its helper (0.2 GB) and the voice (0.4 GB).

The voice's line has no `--revision`; that is right. `hf` may print hints (`hf update`, `hf skills add`). Leave them: an update would change a tested package.

**You should see** a path at the end of each. Step 12's dry run now says `there` for all.

**Undo:** the files are in `~/.cache/huggingface/hub`, one folder for each model.

---

## 14. Open Ladoa and sign in

```sh
open /Applications/Ladoa.app
```

**You should see** its icon in the menu bar. Go through the guide, or: icon (right click) → **Sign In…** → Claude, in the browser.

It asks once: `Download it once from registry.npmjs.org?` Press **Download**. That is the claude program.

**Undo:** quit Ladoa, then drag what is in `~/Ladoa/sign-in` to the Trash.

## 15. Super Productivity and Venice

- **Super Productivity:** in its settings, turn on the local REST API. Ladoa reads the token by itself.
- **Venice,** only if you use it: set `"use": true` under `"venice"` in `~/Ladoa/settings/models.json`, then icon → **Add a Venice Key…**. After way B the key is
  there already.

**Undo:** turn the API off; icon → **Forget the Venice Key**.

## 16. The four permissions

- **Microphone** and **Speech Recognition:** hold ⌃⌥ and speak. macOS asks; press **Allow**.
- **Screen & System Audio Recording** and **Accessibility:** System Settings → Privacy & Security, turn **Ladoa** on in each. Reopen Ladoa when macOS asks.

**You should see** your words appear as you speak, and an answer to "What's on my screen?".

**Undo:** `tccutil reset All io.github.tamagnop.ladoa`

## 17. Your notes in Obsidian

Obsidian → **Manage vaults…** → **Open folder as vault** → ⌘⇧G → `~/Ladoa/vault`. The two ready-made views need Obsidian 1.9 or later.

- **Way A:** to bring old notes across, copy them from `~/Roamies-before-Ladoa/vault` into `~/Ladoa/vault`. Ladoa reads them, and only adds to notes in its own
  four folders: `Daily`, `Tasks`, `Projects` and `Notes`.
- **Way B:** take the old entry off the list with **⋯ → Remove from list**. It deletes nothing. Notes the setup listed as written before its folders count as yours;
  drag one into `Notes` if Ladoa should go on adding to it.

**Undo:** **⋯ → Remove from list** on the new entry.

## 18. Check

- [ ] A question typed (tap ⌥⌘) and one spoken (hold ⌃⌥) are answered, in the natural voice. If it says `My natural voice isn't working (…)`, write down the words
  in brackets.
- [ ] "Use the local model", then a question. The first answer waits while the model starts. Then "Use Claude".
- [ ] "What's on my calendar today?" is answered from Super Productivity.
- [ ] "Take a note: install check." is in `~/Ladoa/vault/Notes`.
- [ ] Icon → Open Mission Control → Privacy → Places lists its places.
- [ ] "Ask pi to list the files here." shows the exact prompt and waits for Send.
- [ ] Icon → **Open at Login**, if you want it.

For the longer spoken list: [docs/FIRST-DAYS.md](docs/FIRST-DAYS.md), section 1.

## 19. Take the old app off (when you are sure)

**These can't be undone.** Wait until everything in step 18 is ticked.

- Drag `Roamies.app` from Applications to the Trash.
- Keychain Access: search "Roamies", delete its Venice key.
- System Settings → Privacy & Security, in the four lists of step 16, and General → Login Items: select **Roamies**, press −.
- `~/Library/WebKit/com.kenkai.roamies` and `~/Library/Caches/com.kenkai.roamies`, to the Trash.
- `~/Roamies-before-Ladoa` (way A) or `~/Ladoa-move-backup-….tar` (way B): keep it as long as you like. Ladoa never reads it.

**Next:** [docs/FIRST-DAYS.md](docs/FIRST-DAYS.md), for your first days with Ladoa: the spoken checks, the 40 recordings, what to write down, and the
routines being counted. It doesn't wait for this step.

---

## Updating

Ladoa never updates itself. Quit it, then:

```sh
cd ~/Documents/Ladoa-repo && git pull --ff-only && git log -1 --oneline
cd ~/Documents/Ladoa-repo/showcase/tauri/sidecar && npm ci && cd .. && TAURI_BUNDLES=app ./build.sh
```

**You should see** the new commit, then the same as in steps 7 and 8. The window about the key doesn't come again.

Only if it ended with `Finished 1 bundle at:`, put the new build in place:

```sh
rm -rf /Applications/Ladoa.app && ditto ~/Documents/Ladoa-repo/showcase/tauri/src-tauri/target/release/bundle/macos/Ladoa.app /Applications/Ladoa.app
```

**You should see** nothing. The permissions stay. Then run step 12's dry run: it says whether anything new is missing.

**Undo:** `git -C ~/Documents/Ladoa-repo switch --detach` and the earlier commit, then the first box's second line and the second box again.
`git -C ~/Documents/Ladoa-repo switch main` goes back.

## Taking Ladoa off

1. Icon → **Open at Login** off, then **Quit**. End every pi session.
2. The list first. This changes nothing:

   ```sh
   /Applications/Ladoa.app/Contents/MacOS/node /Applications/Ladoa.app/Contents/Resources/sidecar/uninstall.mjs --dry-run
   ```

3. The same without `--dry-run`. Type `remove` when it asks:

   ```sh
   /Applications/Ladoa.app/Contents/MacOS/node /Applications/Ladoa.app/Contents/Resources/sidecar/uninstall.mjs
   ```

4. Drag `Ladoa.app` from Applications to the Trash.

| Removed | Kept |
|---|---|
| The sign-in and the claude program | Your notes (the vault) and their earlier versions |
| Conversations, records, the app's state | The memory and your to-dos |
| The Python environment, the defaults, the diagnostics files | Your settings |
| pi's records, waiting questions and private-mode folder | pi's workspace |
| The Venice key, the window's storage and cache, the four permissions | `~/Ladoa` itself, which holds these |
| Ladoa's folders in the system's temporary folder | |

- **Never touched:** the model files in `~/.cache/huggingface/hub`, your projects and their undo snapshots, `~/.pi`, `~/.gg`, Super Productivity.
- **To delete everything,** drag `~/Ladoa` to the Trash afterwards. That includes your notes.
- **Left for you:** the certificate (step 5's undo) and `~/Documents/Ladoa-repo`.

## The way back to the old app

Before step 19 only.

1. Take Ladoa off, as above.
2. `mv ~/Ladoa ~/Ladoa-tried`
3. **Way A:** `mv ~/Roamies-before-Ladoa ~/Roamies`. **Way B:** `cd ~ && tar -xpf` and the backup's name (`~/Ladoa-move-backup-….tar`).
4. Open Roamies, and turn its Open at Login on again.

The old folder comes back as it was on the day of step 11. Notes written since then, and your settings as Ladoa had them, are in `~/Ladoa-tried`: copy across by
hand what you want.

## What to write down

For each step that stopped or wasn't clear: the step's number, the command, the words on the screen, and what you did next. Leave out names of notes and projects if
you send it on.
