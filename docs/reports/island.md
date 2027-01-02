# The island: Ladoa's messages under the notch

Branch `island`, from `main` at `39c29b4`. State: **the plan, committed before building.**

## The plan, in fifteen lines

1. **The setting.** `overlay.place` in `settings/voice-and-persona.json`, beside `orb` and `home`: `"corner"`, today's place and the default, or `"notch"`. Checked as `home` is; in the reference file in the same commit.
2. **How it travels.** The sidecar adds `place` to the `home` message it already sends the page, at the start and with each request. The shell passes it on as it does today and reads nothing from it.
3. **How the place is found.** For the screen each overlay window is on, the shell asks macOS for that screen's own measures of the camera housing (`safeAreaInsets.top`, `auxiliaryTopLeftArea`, `auxiliaryTopRightArea`). A notch is there when the inset is above zero and both areas exist; its box is the gap between them. It goes to the page with the screen's edges (`__ladoaSafe`), every two seconds and after a move, as the edges do today. Only the screen's shape is read, nothing that is on it.
4. **No notch.** The page takes the top centre of the visible screen: under the menu bar when it shows, at the screen's top edge when it is hidden.
5. **Window level.** Unchanged: the overlay's own window, at the floating level (3), click-through, not focusable, on every Space. Nothing of the island is drawn in the menu bar's band, so it needs no higher level. Level 25, one above the menu bar, is the alternative if the join shows a seam on a real notch (a question at the end).
6. **What moves in "notch".** The speech bubble, the thinking tag, the listening bubble, a question's bubble, the task tag and pi's Send card. What stays: the orb at its home with its marks (private, company, the queue, the dial), the research card, the drawings and their cards, the field beside the pointer, the first-run hello.
7. **At rest.** Nothing at the top: the notch alone, or an empty top edge. The orb rests at home as today.
8. **Thinking.** A slim tag with the three dots, and the words when there are some, hangs under the notch, as wide as its words. Without a notch: the same tag as a pill, 8 px under the top.
9. **Speaking.** The reply's panel drops from the notch: its top edge on the notch's lower edge, centred under the camera, square above and rounded below, growing downward line by line (seven lines, then it scrolls, as today); no tail. Without a notch: the same panel with four rounded corners.
10. **Listening, a question, a tool.** The transcript with its level bars, a question with its buttons or its typing hint, and the task tag (under the bubble when one is open) take the same place. The Send card opens centred under it.
11. **Focus and clicks.** Nothing new takes the keyboard: the same messages ask for it as today (a question, the field), through the same call. A press counts only on the bubble's own rectangle; everything else stays click-through. The hide key, stand down, the private and company marks and the half second before a press counts run through the same code in both places.
12. **Several screens, a full-screen app, the menu bar hidden.** The overlay still moves to the screen the pointer is on when something new starts; the island uses that screen's notch, or its top centre. Over a full-screen app it shows as the overlay does today. With the menu bar hidden the notch's box doesn't move, since it comes from the screen; on a screen without one the pill moves up to the top edge, and a menu bar brought down by the pointer covers it meanwhile.
13. **This Mac can test** (one display, no notch): the setting and its reference file; the page's places in both modes on the stand-in page, with made-up notch numbers; the shell's arithmetic from made-up screen measures (`cargo test`); and, in a debug build with a made-up home, the window's level, focus and click-through read back as numbers, on the path without a notch.
14. **Only a Mac with a notch can test:** what macOS reports for the real notch, the join under the camera by eye, a full-screen app and a hidden menu bar there, and two screens of which one has a notch.
15. **The must-not tests.** With no setting, and with "corner", every bubble lands where it does today: today's page tests untouched, and a comparison. The same script of messages in both places gives the same calls to the shell and the same messages to the sidecar, and draws the same words: nothing more shown, nothing more sent, no extra focus. A press outside the island is never taken. An early key, the hide key, a move to another screen and stand down treat an island question as they treat a corner one. The shell's notch reading takes numbers only.

## Before building

- `npm run test:all` on `main` at `39c29b4`, once, with its own temporary folder: exit 0.
- Downloaded, each on the owner's yes: the sidecar's packages (`npm ci`), the shell's crates (`cargo fetch --locked`). The Node runtime comes with the build.
- Git's name in this clone is `tamagnoP`, with the no-reply address.
