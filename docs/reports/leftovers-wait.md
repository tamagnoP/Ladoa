# The flaky leftovers test: its wait

2027-01-02, branch `leftovers-wait`, from `main` (`6880358`). BROKEN **M92**, entered and fixed here. No real request was made.

- **Only the test changed:** `showcase/tauri/sidecar/test/leftovers.test.mjs`. No app code, no guarantee's words, nothing you hear or see.
- **M91 is the island's,** on its branch, so this entry is M92. Both branches add a row after M90 in `docs/BROKEN.md` and a lesson at the end of
  `LESSONS.md`: whichever is merged second meets a conflict there, with both sides to keep.

## What failed

| | |
|---|---|
| Where | CI's macOS runner, on `main` after the merge of `first-days`, once; green on the second try |
| The line | two processes counted where one was expected: "Pi's commands had left 2 processes running. I ended them." |
| Cause | The stand-in for pi starts a second process that leaves the group. The stand-in gave it a fixed 300 ms to do so, and the test 300 ms more. On a slow runner it was still in the group, so it was counted and ended with it |

CI's log was not fetched again: the line above is the one noted in `TODO.md` when it failed.

## Test first

1. **The fault shown every time.** The stand-in's second process now waits 0.6 s before it leaves the group, as a slow runner would make it. With
   the old waits the test failed 1 run of 1, with CI's line: two processes, one expected.
2. **The wait.** The second process writes a file once it has left. The stand-in waits for that file after its shell has gone, then writes
   `settled`; the test waits for `settled`, or for the hand-off's end. No fixed time stands for either any more. The 0.6 s stays in the test.

## Measured

| | Result |
|---|---|
| The test alone, old waits, slow to leave | failed, 1 of 1 |
| The test alone, new waits | passed, 3 of 3 (39 s each) |
| The same with the Mac kept busy (30 loops on 10 cores) | passed, 6 of 6 |
| `npm test` | EXIT 0 |
| `npm run test:all` | run on this commit before the merge; its result is in the merge commit's message |

## The same pattern elsewhere

- **`test/pi-extension.test.mjs`:** the real pi waits for its command's shell itself, and nothing there has to leave a group. Not changed.
- **The other fixed waits in `leftovers.test.mjs`** were read and left: the 2.3 s after a hand-off ends is the code's own kill time and 0.3 s; the
  1.2 s before the watcher's check is a check that nothing happens.

## Not tested

- CI's macOS runner itself: the push of this branch runs there.
