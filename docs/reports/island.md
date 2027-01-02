# The island: Ladoa's messages under the notch

2027-01-02, branch `island`, from `main` at `39c29b4`. **Built and pushed. Nothing is merged, and no pull request is open.** `"corner"` is the default, so a
Mac that installs this build looks as it does today until the setting says `"notch"`.

- **No guarantee's words changed.** `CLAUDE.md` is untouched.
- **No prompt and no reply changed**, so no bench was run.
- **To try it:** put `"overlay": { "place": "notch" }` in `~/Ladoa/settings/voice-and-persona.json`. It applies from the next request.
- **Until the file has the setting**, the start-up bubble names `overlay` as missing once a start, as for every new setting.

## The plan, in fifteen lines

1. **The setting.** `overlay.place` in `settings/voice-and-persona.json`, beside `orb` and `home`: `"corner"`, today's place and the default, or `"notch"`. Checked as `home` is; in the reference file in the same commit.
2. **How it travels.** The sidecar adds `place` to the `home` message it already sends the page, at the start and with each request. The shell passes it on as it does today and reads nothing from it.
3. **How the place is found.** For the screen each overlay window is on, the shell asks macOS for that screen's own measures of the camera housing (`safeAreaInsets.top`, `auxiliaryTopLeftArea`, `auxiliaryTopRightArea`). A notch is there when the inset is above zero and both areas exist; its box is the gap between them. It goes to the page with the screen's edges (`__ladoaSafe`), every two seconds and after a move, as the edges do today. Only the screen's shape is read, nothing that is on it.
4. **No notch.** The page takes the top centre of the visible screen: under the menu bar when it shows, at the screen's top edge when it is hidden.
5. **Window level.** Unchanged: the overlay's own window, always on top (level 5, read back from the running build), click-through, not focusable, on every Space. Nothing of the island is drawn in the menu bar's band, so it needs no higher level. Level 25, one above the menu bar, is the alternative if the join shows a seam on a real notch (question 3).
6. **What moves in "notch".** The speech bubble, the thinking tag, the listening bubble, a question's bubble, the task tag and pi's Send card. What stays: the orb at its home with its marks (private, company, the queue, the dial), the step list beside it, the research card, the drawings and their cards, the field beside the pointer, the first-run hello.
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
- Downloaded, each on your yes: the sidecar's packages (`npm ci`), the shell's crates (`cargo fetch --locked`), the Node runtime (`fetch-node.sh`, its
  SHA-256 checked by the script).
- Git's name and address in this clone are the two `docs/DECISIONS.md` names, set in the clone's own config and checked before each commit.

## 1. What differs from the plan

| Plan | As built | Why |
|---|---|---|
| Line 5 said level 3 | The window's level is 5, in both places | I wrote 3 from memory. The running build says 5 |
| Line 6 didn't name the step list | It stays beside the orb, with the other cards | It is a card, not a bubble |
| One canvas | The island has a second canvas of its own | On one canvas a reply at the top made the painted patch two thirds of the screen (section 4) |
| Line 13: focus read back as a number | Read from the shell's own focus events and the page's calls | My build is the frontmost app from its launch, in both places, so that reading shows nothing (section 6) |

## 2. What was built

| Where | What |
|---|---|
| `sidecar/pi.mjs`, `paths.mjs` | `overlay.place`, default `"corner"`, in `voice-and-persona.json`. A wrong value means the corner, with a line. It protects nothing, so it never stops requests. The reference says what each place does |
| `sidecar/sidekick.mjs` | `place` rides in the `home` message, at the start and with each request. No new kind of message |
| `src-tauri/src/notch.rs` (new) | Asks macOS for each screen's frame, safe area and the two strips beside the camera. The notch is the gap between the strips. Numbers only; no permission |
| `src-tauri/src/main.rs` | The notch goes to the page with the screen's edges, as three numbers or `null`. The window is built exactly as before |
| `ladoa/home.js` | The rule: where the island hangs, with and without a notch |
| `ladoa/agent.js` | In `"notch"` the bubbles and the task tag are placed by that rule, drop from their top edge, and have the island's outline |
| `ladoa/core.js`, `orb.js` | The island's own canvas, made when first needed. It takes no pointer events itself |
| `ladoa/send-card.js` | pi's Send card opens centred under the island's place |
| `ladoa/host.js`, `glass.js` | The setting passed on; the outline drawn; on Linux the island's patch is sampled for the click shape too |

The shell never reads the setting. The page never sends the notch's numbers on.

**One thing is read that wasn't before:** the notch's three numbers, from the same screen object the menu bar's and the Dock's edges come from today.

## 3. Several screens, a full-screen app, the menu bar hidden

| Case | What happens | Checked |
|---|---|---|
| Several screens | The overlay moves to the screen the pointer is on when something new starts, as today. The island takes that screen's notch, or its top centre. A question open during the move is put aside and shown again there, unanswered | The page test, with two made-up screens. Not on real screens |
| A full-screen app | The window and its level are the same in both places, so the island shows whenever the corner's bubbles do. On a notch screen it hangs from the notch into the app's window | Not checked. This Mac has no notch, and I started no app of yours |
| The menu bar hidden, with a notch | Nothing moves: the place comes from the screen | The page test, made-up numbers |
| The menu bar hidden, no notch | The island moves up to 8 points under the screen's top edge. When the pointer brings the menu bar down, the bar covers it: the window is under the menu bar's level. When the bar stays, the island moves out from under it within two seconds | The page test. The covering itself only by eye |

## 4. The island's own canvas

The page keeps its canvas as small as what is drawn. With the orb at its home and a reply at the top, one canvas had to cover both:

| Screen (the stand-in page) | Corner, a reply open | Island on one canvas | Island on its own canvas |
|---|---|---|---|
| Made-up laptop, 1500 x 980 | 512 x 320 points | 1024 x 960, 67% of the screen | the orb's 256 x 256, and the reply's own |
| This Mac's, 1920 x 1080 | 512 x 320 | 1216 x 1080, 63% | the same |

So the island is drawn on a second canvas. The page test holds both sizes: the orb's patch stays 256 x 256, and the island's is the reply and its shadow.

## 5. What this Mac tested

**`npm run test:all` at the end: exit 0**, with its own temporary folder. It took two starts: the first stopped after a minute, at the count of run tests
I had not raised for the one I added (`runlog.test.mjs`, 49 to 50). The second ran whole. `cargo test`: 42 passed.

| Test | In | What it holds |
|---|---|---|
| `test/island.test.mjs` | `npm test` | The rule with made-up screens. The setting: default, both values, 9 wrong values, a file from before, never written. The reference. The Send card's place. What the island's code may not contain |
| `test/island-page.test.mjs` | `npm test` | The overlay page in both places (below) |
| `test/island-run.test.mjs` | `test:all` | The real sidecar, four starts: the page is told the place the file holds each time it asks; nothing else it sends differs |
| `cargo test`, `notch.rs` | 4 tests | The arithmetic from made-up screens; and the real call on this Mac's screen, which answers |
| `cargo test`, `main.rs` | 1 test | The page's call carries the edges and the notch as numbers, or `null` |

Every page test that was there before passes unchanged.

**The page test, place by place** (a made-up 1440 x 900 screen, a notch 200 wide and 32 high):

- **Under a notch:** the thinking tag, its words, the reply (12 readings as it grows), a yes/no question with its buttons inside it, a typed question, the
  listening bubble and a said line all have their top on the notch's lower edge and their middle under the camera.
- **The outline:** square above and two rounded corners below under a notch; four rounded corners without one. The thin line leaves out the edge that joins the notch.
- **No notch:** the same, 8 points under the menu bar, at the screen's middle even with the Dock at a side.
- **At rest:** no bubble, no second patch, and the page stops drawing.
- **The setting changed** while a bubble is open: it moves to the new place, and back.
- **The first-run hello** stays under the menu bar's icon in both places.

## 6. The must-not tests

| Must not | How it is held |
|---|---|
| Change the corner | No setting, `"corner"`, a wrong value, each with and without a notch: the bubbles' rectangles are equal to the last fraction |
| Show or send anything new | One script of messages played in the corner, under a notch and at the top centre: thinking, a tool, a reply, five questions, listening, a said line, an error, stand down. The messages to the sidecar are equal. The calls to the shell are equal. The bubbles' words, the orb's marks and the Esc hold are equal at 17 moments. Every frame of every bubble's text, and every whole line drawn, is one the corner draws too |
| Take the keyboard | In that script the keyboard is taken 5 times and given back 5 times, by the 5 questions, in every place. A reply never asks for it |
| Take a press outside | Beside the island on each side, under it, in the menu bar above it, mid-screen, at two edges and where the corner's bubble would be: click-through, with and without a notch. On it: taken. After it closes: nothing at the top takes a click |
| Let an early key answer | A key 50 ms after the question leaves it open, in every place; the same key 1.2 s later answers |
| Break the hide key, Esc or stand down | In the same script each closes the island's question as it does the corner's, with the same answers sent |
| Answer a question by moving screens | The question is put aside, unanswered, and is back under the new screen's notch with its keys working |
| Read more than the screen's shape | `notch.rs` makes 8 calls, listed by name in the test, and holds none of 8 words for windows, captures, the clipboard, files or the network |
| Touch the window | The test holds the window builder's lines. No window level is set anywhere |

**The real window** (my debug build, a made-up home in this folder, a stand-in in the sidecar's place, no voice or hands helper, so nothing asked a permission):

| Read back | Corner | Island |
|---|---|---|
| Window level, frame, alpha | 5; 0, 0, 1920 x 1080; 1 | the same |
| Focus events on the overlay's window | 0 | 0 |
| What the stand-in got from the page and the shell, less the measuring rows | 13 messages | the same 13 kinds, in the same order |
| Frames a second during a reply | 90.6 | 89.6 on one canvas, 90.4 on its own |
| The orb | at its home throughout | the same |

The page kept drawing through the thinking tag, the task tag and two replies, and came to rest after each. So the second canvas works in the real page.

**What that run did not show:**

- Where the island was drawn. Nothing was captured; the place is held by the page test only.
- Click-through on the real window. The shell's call is unchanged, and the page's requests are held by the page test.
- Whether the island takes the front. My build was the frontmost app from its launch in both places: a build started from a terminal is.

**What the runs took from you:** four runs of about 26 seconds each, around 01:30. Each made my build the frontmost app for that time, and showed the
orb and made-up bubbles. Nothing was written in your home: the page's data went to the made-up home. The made-up home and my copy of the build are deleted.

## 7. What only the Air can show, by eye

1. **The join.** Is the island's top flush with the notch's lower edge, with no gap and no seam, and centred under the camera?
2. **The shoulders.** A reply is wider than the notch, so its square top corners stand out to the left and right of it. With the menu bar showing they
   sit on the bar's lower edge. With it hidden they hang in the open.
3. **The drop.** It opens from its top edge downward and grows a line at a time. The task tag slides up when the bubble above it closes.
4. **A full-screen app, and the menu bar hidden.** Does the island show there, and where?
5. **A second screen.** Does it follow the pointer's screen, as a pill on the one without a notch?
6. **What it covers.** At the top centre it hangs over an app's title bar or tabs while it is open. Clicks beside it go through; under it they don't.
7. **Smoothness and warmth** while a long reply is typed out.

The numbers the Air's notch reports are not written anywhere. If the join is off, tell me what you see and I will add them to the measuring log.

## 8. Found on the way

- **BROKEN M91**, not fixed: on this Mac's 180 Hz display the page runs about 90 frames a second while a bubble is open, in both places. `core.js`
  means 60.
- **Four lessons** are in `LESSONS.md`: a number in a plan that was remembered, not read; a new place drawn on the old canvas; my build taking the front;
  and the count of the run tests, which I missed a second time.

## 9. Questions, with my recommendation

1. **The default.** It stays `"corner"`. **I recommend** changing it only after you have seen all seven points on the Air.
2. **The shoulders.** If the square top corners beside the notch look wrong with the menu bar hidden, I can round them whenever the island's top is
   not on a menu bar. **I recommend** looking first: with the bar showing, square is what joins.
3. **The window level.** It stays 5, under the menu bar. Level 25 would let the island overlap the bar's band and hide a seam, and would put every
   bubble above the menu bar and its menus. **I recommend** no change unless the join shows a seam.
4. **The orb.** In `"notch"` it stays at its home, so Ladoa is in two places: the orb in its corner, the words at the top. Moving the orb into the
   island is a different design. **I recommend** living with two places for a few days first.
5. **The listening bars.** On macOS the voice helper draws them beside the pointer, in both places. The island moves them only when the page draws
   them. Moving the helper's bars is Swift work in the voice helper. **I recommend** a separate step, if you miss them at the top.
6. **The cards.** The step list, the research card, the drawings' cards and the field beside the pointer stay where they are. **I recommend** that:
   they are tied to the orb or to the pointer.
7. **The Send card** opens centred under the island and covers a reply still open there, as it covers one above the orb today. **I recommend** that.
8. **The missing-setting line.** After the install the start-up bubble says `voice-and-persona.json` doesn't have `overlay`, until you add it.
   **I recommend** adding `"overlay": { "place": "corner" }` when you install.
