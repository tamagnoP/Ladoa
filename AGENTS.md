# AGENTS.md

Ladoa: a Tauri 2 menu bar app for macOS (Rust shell in `showcase/tauri/src-tauri`), a Node sidecar that runs the agent (`showcase/tauri/sidecar`), the
overlay's browser JS (`showcase/ladoa`), Mission Control's page (`showcase/mission`), the setup guide (`showcase/onboarding`), and two Swift helpers, voice and
hands, built by `src-tauri/build.rs`.

**`CLAUDE.md` holds the rules and the guarantees. Read it before changing anything.** `LESSONS.md` is next.

## Platforms

- **macOS** is the platform built and tested.
- **Linux is not supported yet.** Its code stays: the shell's part is `src-tauri/src/linux.rs`, its voice helper is `src-tauri/voice-win` (Rust and Parakeet, built
  by `build.sh`), and it has no hands helper. CI builds it and runs its tests.
- **Windows** is not built. `voice-win` keeps its Windows code, whole, because Linux builds the same crate.

## Commands

```sh
cd showcase/tauri/sidecar && npm ci     # the sidecar's packages
npm test                                # the tests; before every commit
npm run test:all                        # the slow ones too; before every merge
npm run build                           # bundles the sidecar into dist/
cd .. && ./build.sh dev                 # web files, sidecar and a debug build
TAURI_BUNDLES=app ./build.sh            # Ladoa.app, signed with the identity named in signing-identity, else a Developer ID, else ad hoc
```

No linter is configured.

## Rules

- Every tool that touches files, commands, links or other apps goes through `showcase/tauri/sidecar/safety.mjs`, with a test case for every rule change. The hands
  helper also refuses the apps in `HANDS_OFF` (`hands/main.swift`).
- The app has no updater and never fetches a new version of itself (`test/no-updater.test.mjs`).
- Switches that exist only for tests never reach the installed app: the shell clears them (`TEST_ONLY_ENV` and `CLEARED_ENV` in `src-tauri/src/sidecar.rs`) or
  reads them in debug builds only (`LADOA_TEST_AUDIO=<wav>`, which stands in for Linux's microphone). `LADOA_TRACE=1` prints the overlay's click areas on Linux.
- CI (`.github/workflows/ci.yml`) stays green. Never commit with `--no-verify`.
- Never commit experiments or secrets. Check `git status` before every commit.
- Merges are made on the owner's Mac, on his word, never on GitHub's website.
