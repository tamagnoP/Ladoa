# Working on Ladoa

This is one person's build. The rules are in [CLAUDE.md](CLAUDE.md); read it, and [LESSONS.md](LESSONS.md), before changing anything.

## Set up

With Rust, Node.js 22 or later, the Tauri command line tool and the Xcode Command Line Tools ([INSTALL.md](INSTALL.md), step 4):

```bash
git clone https://github.com/tamagnoP/Ladoa.git ~/Documents/Ladoa-repo
cd ~/Documents/Ladoa-repo/showcase/tauri
(cd sidecar && npm ci && npm test)
./build.sh dev        # debug build
TAURI_BUNDLES=app ./build.sh   # Ladoa.app
```

## Every change

- **The name and address on commits:** `tamagnoP` and GitHub's no-reply address. Check both before the first commit in a clone: `git var GIT_AUTHOR_IDENT`.
- **A branch from `main`** for each piece of work, pushed. **Merges are made on the Mac** (`git merge --no-ff`), on the owner's word, never on GitHub's website.
- **A test first,** in `showcase/tauri/sidecar/test/`. `npm test` passes before a commit, `npm run test:all` before a merge.
- **The bench** (`showcase/tauri/sidecar/bench/README.md`) when a change touches how requests are understood or answered: the local model first, then Claude's
  route, at most 40 real requests a run. Venice's runs are the owner's.
- `shellcheck` on a changed shell script. CI (`.github/workflows/ci.yml`) stays green.

## The safety rule

Every tool that touches files, commands, links or other apps goes through `showcase/tauri/sidecar/safety.mjs`, with a test case in `test/safety.test.mjs` for
every rule change.
