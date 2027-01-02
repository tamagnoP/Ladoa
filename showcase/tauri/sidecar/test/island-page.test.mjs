// The island (the owner, 2027-01-02) on the overlay page without a screen (page.mjs), with made-up screens: one with
// a notch, one without, the menu bar shown and hidden. Where each thing hangs in "notch"; that "corner" and no
// setting at all are as before; and the must-nots: the same messages in both places ask the shell for the same
// things, tell the sidecar the same things and draw the same words; a press outside the island is never taken; an
// early key, the hide key, a move to another screen and stand down treat an island question as a corner one.
// Run: npm test
import assert from 'node:assert/strict';
import { HOME, atSpot, bubbleOnScreen, page, started } from './page.mjs';

// Made-up: a 1440 x 900 screen, a 33-point menu bar, an 80-point Dock, and a notch 200 wide and 32 high in the middle.
const NOTCH = [620, 200, 32];
const SAFE = { top: 33, left: 0, bottom: 80, right: 0, ox: 0, oy: 0 };
const REPLY = 'Two blocks are planned for tomorrow: the stock check at nine and the seminar at two. Nothing else is on the calendar, and the afternoon after three is free for the writing.';
const LONG = Array.from({ length: 14 }, (_, i) => `Line ${i + 1} of a made-up reply that is long enough to fill its row.`).join(' ');
const YESNO = { kind: 'ask', prompt: 'Put "Stock check" on the calendar tomorrow 09:00 to 10:00?', choices: ['Yes', 'No'] };
const TOOL = { type: 'tool', id: 't1', anim: { tool: 'read', variant: 'file', label: 'reading', detail: 'notes.md' } };
const near = (a, b, tol = 0.51) => Math.abs(a - b) <= tol;
const plain = (v) => JSON.parse(JSON.stringify(v)); // what the page made, as this file's own objects, to compare

/** The page started as the sidecar starts it, on a made-up screen, with the setting as given (undefined: not sent). */
async function open({ place, notch = null, safe = SAFE, ...o } = {}) {
  const p = await started({ safe: { ...safe, notch }, ...o });
  if (place !== undefined) p.host({ kind: 'home', home: 'bottom-left', place });
  await p.tick(0.2);
  return p;
}
const rect = (p) => { const b = p.agent.bubble; return b ? [b.x.x, b.y.x, b.w.x, b.h.x] : null; };
const hung = (p, x, y, what) => {
  const b = p.agent.bubble; assert.ok(b && !b.closing, `${what}: a bubble is open`);
  assert.equal(b.side, 'island', `${what}: on the island`);
  assert.ok(near(b.y.x, y), `${what}: its top at ${y} (${b.y.x.toFixed(1)})`);
  assert.ok(near(b.x.x + b.w.x / 2, x), `${what}: centred on ${x} (${(b.x.x + b.w.x / 2).toFixed(1)})`);
  assert.ok(b.w.x > 40 && b.h.x > 10, `${what}: it has opened`);
  const S = p.bounds(); assert.ok(b.x.x >= S.l && b.x.x + b.w.x <= S.r && b.y.x + b.h.x <= S.b, `${what}: whole on the visible screen`);
};
/** What the page draws from now on: the panels' rectangles, the outlines filled and drawn, and every word. The
 *  panels are drawn on the page's canvas, or on the island's own, which the page makes when it first needs it
 *  */
function spy(p) {
  const seen = { rects: [], paths: [], lines: [], words: [], texts: new Set() };
  p.win.Path2D = class { constructor() { this.ops = []; } moveTo(x, y) { this.ops.push(['M', x, y]); } lineTo(x, y) { this.ops.push(['L', x, y]); } arc(x, y, r) { this.ops.push(['A', x, y, r]); } closePath() {} rect() {} };
  const main = p.canvas.getContext('2d');
  const panel = (c) => {
    c.fillRect = (x, y, w, h) => { seen.rects.push([x, y, w, h]); };
    c.fill = (path) => { if (path?.ops) seen.paths.push(path.ops); };
    c.stroke = (path) => { if (path?.ops) seen.lines.push(path.ops); };
    c.fillText = (s) => { seen.words.push(String(s)); }; // whole strings: a hint, a tag, the task tag's words
  };
  panel(main);
  // A bubble's words are drawn letter by letter on a canvas of their own, cleared for each frame: every frame's text.
  for (const c of p.made.filter((x) => x !== main)) { let now = []; c.clearRect = () => { if (now.length) seen.texts.add(now.join('')); now = []; }; c.fillText = (s) => { now.push(String(s)); }; }
  const push = p.made.push.bind(p.made);
  p.made.push = (c) => { panel(c); return push(c); }; // a canvas made from now on: the island's
  return seen;
}
const isles = (p) => p.els.filter((e) => e.tagName === 'canvas' && e.style.pointerEvents === 'none'); // the island's own canvas, when the page has made it
const tagRect = (seen) => seen.rects.filter((r) => r[3] === 30 && r[2] > 60).at(-1) ?? null; // the task tag's panel is 30 high

// ---- the corner, and no setting at all: every bubble where it is today, notch or no notch
{
  const runs = [];
  for (const o of [{}, { place: 'corner' }, { place: 'corner', notch: NOTCH }, { notch: NOTCH }, { place: 'nowhere', notch: NOTCH }]) {
    const p = await open(o), at = [];
    assert.equal(p.R.place, 'corner');
    p.host({ kind: 'agent', e: { type: 'start' } }); await p.tick(0.6); at.push(rect(p));
    p.host({ kind: 'agent', e: { type: 'text', text: REPLY } }); await p.tick(2.5); at.push(rect(p)); bubbleOnScreen(p, 'the reply, in the corner');
    assert.notEqual(p.agent.bubble.side, 'island');
    p.host({ kind: 'agent', e: { type: 'done' } }); await p.tick(0.3);
    p.host({ ...YESNO, id: 'q1' }); await p.tick(1.2); at.push(rect(p)); bubbleOnScreen(p, 'the question, in the corner');
    p.host({ kind: 'cancel_ask', id: 'q1' }); await p.tick(1);
    atSpot(p, HOME['bottom-left'], 'the orb');
    assert.equal(p.R.isleBox(), null); assert.equal(isles(p).length, 0, 'no second canvas in the corner');
    runs.push(at);
  }
  for (const r of runs.slice(1)) assert.deepEqual(r, runs[0], 'the same places, to the last fraction, whatever the screen has');
}

// ---- the island under a notch: each thing the overlay shows, hung under the camera
{
  const p = await open({ place: 'notch', notch: NOTCH }), seen = spy(p);
  assert.deepEqual({ ...p.R.notch }, { x: 620, w: 200, h: 32 });
  assert.equal(p.agent.bubble, null, 'at rest nothing is shown at the top');
  assert.equal(p.R.rested(), true); assert.equal(await p.tick(5), 0, 'and the page is still: no frame in 5 s');
  atSpot(p, HOME['bottom-left'], 'the orb rests at its home');
  // thinking: the tag with its dots, then its words
  p.host({ kind: 'agent', e: { type: 'start' } }); await p.tick(0.6);
  hung(p, 720, 33, 'thinking'); assert.equal(p.agent.bubble.kind, 'thought');
  const dots = p.agent.bubble.w.x;
  p.host({ kind: 'agent', e: { type: 'thinking', text: 'Looking at the calendar' } }); await p.tick(0.8);
  hung(p, 720, 33, 'thinking, with words'); assert.ok(p.agent.bubble.w.x > dots + 50, 'as wide as its words');
  // a tool: its tag under the thinking tag, then alone where the island hangs
  p.host({ kind: 'agent', e: TOOL }); await p.tick(0.25);
  let tag = tagRect(seen); assert.ok(tag, 'the task tag is drawn');
  assert.ok(near(tag[0] + tag[2] / 2, 720, 1), 'the tag is centred under the camera');
  await p.tick(1.5); tag = tagRect(seen);
  assert.equal(p.agent.bubble, null, 'the thinking tag has gone');
  assert.ok(near(tag[1], 33 + 8, 1), `the tag hangs a little under the notch (${tag[1].toFixed(1)})`);
  assert.ok(near(tag[0] + tag[2] / 2, 720, 1));
  p.host({ kind: 'agent', e: { type: 'tool_end', id: 't1' } }); await p.tick(3.5);
  // the reply: from the notch's lower edge, growing down, centred all the while
  p.host({ kind: 'agent', e: { type: 'text', text: LONG } });
  let h0 = 0;
  for (let i = 0; i < 12; i++) { await p.tick(0.5); hung(p, 720, 33, `the reply, ${i / 2} s in`); assert.ok(p.agent.bubble.h.x >= h0 - 0.5, 'it only grows'); h0 = p.agent.bubble.h.x; }
  assert.equal(p.agent.bubble.rows, 7, 'seven lines, then it scrolls, as beside the orb'); assert.equal(p.agent.bubble.overflow, true);
  // its outline: square above, on the notch; rounded below
  const path = seen.paths.at(-1), b = p.agent.bubble;
  assert.deepEqual(path.slice(0, 2).map((o) => [o[0], Math.round(o[1]), Math.round(o[2])]), [['M', Math.round(b.x.x), 33], ['L', Math.round(b.x.x + b.w.x), 33]], 'the top edge runs corner to corner on the notch\'s lower edge');
  assert.deepEqual(path.filter((o) => o[0] === 'A').map((o) => o[3]), [14, 14], 'two rounded corners, below');
  assert.ok(path.filter((o) => o[0] === 'A').every((o) => o[2] > 33 + 14), 'none at the top');
  // its thin line runs down the sides and round the bottom, not along the edge that joins the notch
  const line = seen.lines.at(-1);
  assert.notEqual(line, path); assert.deepEqual([line[0][0], line[0][2], line.at(-1)[0], line.at(-1)[2]], ['M', 33, 'L', 33], 'from the top of one side to the top of the other');
  assert.ok(near(line[0][1], b.x.x + b.w.x, 1) && near(line.at(-1)[1], b.x.x, 1) && line.slice(1, -1).every((o) => o[2] > 33), 'the long way round');
  atSpot(p, HOME['bottom-left'], 'the orb has not moved');
  // it has a patch of its own: the page's canvas stays the size it is for the orb alone, however long the reply
  assert.equal(isles(p).length, 1, 'one more canvas, made when the island was first needed; it takes no pointer events itself');
  const own = p.R.isleBox(), orbs = p.R.hitBox();
  assert.ok(own[0] <= b.x.x && own[1] <= b.y.x && own[0] + own[2] >= b.x.x + b.w.x && own[1] + own[3] >= b.y.x + b.h.x, 'the island\'s patch covers the reply');
  assert.ok(own[2] * own[3] <= (b.w.x + 160) * (b.h.x + 160), 'and little more');
  assert.ok(orbs[2] <= 256 && orbs[3] <= 256 && orbs[1] > 400, `the orb's patch is the orb's, at its home (${orbs})`);
  p.host({ kind: 'agent', e: { type: 'done' } }); await p.tick(0.3);
  // a yes/no question: the buttons are inside it, and a press on one answers
  p.host({ ...YESNO, id: 'q1' }); await p.tick(1.2);
  hung(p, 720, 33, 'a question');
  const r = p.agent.bubble.input.choices.rects, q = rect(p);
  assert.equal(r.length, 2);
  for (const [x, y, w, h] of r) assert.ok(x >= q[0] && x + w <= q[0] + q[2] && y >= q[1] && y + h <= q[1] + q[3], 'a button inside the island');
  p.agent.bubble.input.choices.onChoose(0); await p.tick(0.6);
  assert.deepEqual(p.sent.filter((m) => m.type === 'answer').map((m) => [m.id, m.text]), [['q1', 'yes']]);
  // a question to type an answer to
  p.host({ kind: 'ask', id: 'q2', prompt: 'Paste your API key…', mask: true }); await p.tick(1);
  hung(p, 720, 33, 'a question to type'); p.host({ kind: 'cancel_ask', id: 'q2' }); await p.tick(1);
  // listening, drawn by the page (as on Linux, and on macOS when the helper doesn't draw it)
  p.host({ kind: 'voice', type: 'state', state: 'listening' }); await p.tick(0.5);
  hung(p, 720, 33, 'listening'); assert.ok(p.agent.bubble.input.listen);
  p.host({ kind: 'voice', type: 'partial', text: 'what is on tomorrow' }); await p.tick(0.3); hung(p, 720, 33, 'what is heard');
  p.host({ kind: 'voice', type: 'state', state: 'idle' }); await p.tick(1);
  // a line code says by itself, with the local model's tag
  p.host({ kind: 'say', text: 'Saved.', tag: 'local' }); await p.tick(1);
  hung(p, 720, 33, 'a line said'); assert.equal(p.agent.bubble.tag, 'local');
  await p.tick(8);
  assert.equal(p.agent.bubble, null); assert.equal(p.R.rested(), true, 'at rest again, nothing at the top');
  assert.equal(p.R.isleBox(), null, 'and the island\'s patch has let go of its pixels');
}

// ---- no notch: the same, at the top centre, a little under the menu bar, rounded all round
{
  const p = await open({ place: 'notch' }), seen = spy(p);
  assert.equal(p.R.notch, null);
  p.host({ kind: 'agent', e: { type: 'start' } }); await p.tick(0.6); hung(p, 720, 41, 'thinking, no notch');
  p.host({ kind: 'agent', e: { type: 'text', text: REPLY } }); await p.tick(3); hung(p, 720, 41, 'the reply, no notch');
  const path = seen.paths.at(-1);
  assert.deepEqual(path.filter((o) => o[0] === 'A').map((o) => o[3]), [14, 14, 14, 14], 'a pill: four rounded corners');
  assert.equal(seen.lines.at(-1), path, 'with its thin line all round');
  p.host({ kind: 'agent', e: { type: 'done' } }); await p.tick(8);
  p.host({ kind: 'agent', e: { type: 'start' } }); await p.tick(0.3); p.host({ kind: 'agent', e: TOOL }); await p.tick(2);
  const tag = tagRect(seen); assert.ok(near(tag[1], 41, 1) && near(tag[0] + tag[2] / 2, 720, 1), 'the tag at the top centre');
}
// the Dock at the left: still the middle of the screen, not of what the Dock leaves
{ const p = await open({ place: 'notch', safe: { ...SAFE, left: 90, bottom: 0 } }); p.host({ kind: 'say', text: 'Saved.' }); await p.tick(1); hung(p, 720, 41, 'the Dock at the left'); }

// ---- the menu bar hidden, and a full-screen app: the notch stays; without one the island moves up to the top edge
{
  const full = { top: 0, left: 0, bottom: 0, right: 0, ox: 0, oy: 0 };
  const a = await open({ place: 'notch', notch: NOTCH, safe: full }); a.host({ kind: 'say', text: 'Saved.' }); await a.tick(1); hung(a, 720, 32, 'a notch, the menu bar hidden');
  const b = await open({ place: 'notch', safe: full }); b.host({ kind: 'say', text: 'Saved.' }); await b.tick(1); hung(b, 720, 8, 'no notch, the menu bar hidden');
  // the menu bar comes back while the bubble is open (the shell says so every two seconds): it moves out from under it
  b.win.__ladoaSafe({ ...SAFE, notch: null }); await b.tick(0.2); hung(b, 720, 41, 'the menu bar shown again');
}

// ---- several screens: the overlay moves to the screen the pointer is on, as before; the island takes that screen's notch
{
  const p = await open({ place: 'notch' });
  p.host({ ...YESNO, id: 'q1' }); await p.tick(1); hung(p, 720, 41, 'on the desk screen, no notch');
  // to the laptop's screen, 1500 x 980 with a notch, left of this one
  p.win.__ladoaMoved(); await p.tick(0.05);
  assert.deepEqual(p.sent.filter((m) => m.type === 'answer'), [], 'the move answers nothing');
  p.win.innerWidth = 1500; p.win.innerHeight = 980;
  p.win.__ladoaSafe({ top: 36, left: 0, bottom: 70, right: 0, ox: -1500, oy: 0, notch: [650, 200, 36] });
  p.win.dispatchEvent(new p.win.Event('resize')); await p.tick(1.2);
  hung(p, 750, 36, 'the same question, under the laptop\'s notch');
  assert.deepEqual(p.sent.filter((m) => m.type === 'answer'), [], 'still open');
  assert.equal(p.invoked.filter(([c]) => c === 'set_typing').at(-1)[1].on, true, 'its keys work again');
  p.agent.bubble.input.choices.onChoose(1); await p.tick(0.6);
  assert.deepEqual(p.sent.filter((m) => m.type === 'answer').map((m) => [m.id, m.text ?? null]), [['q1', null]]);
  // and back to a screen without one
  p.win.__ladoaMoved(); await p.tick(0.05); p.win.innerWidth = 1920; p.win.innerHeight = 1080;
  p.win.__ladoaSafe({ top: 25, left: 0, bottom: 0, right: 0, ox: 0, oy: 0, notch: null }); p.win.dispatchEvent(new p.win.Event('resize')); await p.tick(1.2);
  p.host({ kind: 'say', text: 'Saved.' }); await p.tick(1); hung(p, 960, 33, 'back on the desk screen');
}

// ---- the setting changed between two requests: the next bubble is in the new place, and one still open moves there
{
  const p = await open({ place: 'corner', notch: NOTCH });
  p.host({ kind: 'say', text: REPLY }); await p.tick(1.5); bubbleOnScreen(p, 'in the corner');
  p.host({ kind: 'home', home: 'bottom-left', place: 'notch' }); await p.tick(0.3); hung(p, 720, 33, 'moved to the island');
  p.host({ kind: 'home', home: 'bottom-left', place: 'corner' }); await p.tick(2); bubbleOnScreen(p, 'and back beside the orb'); assert.notEqual(p.agent.bubble.side, 'island');
}

// ---- the first-run hello points at the menu bar's icon in both places
{
  const p = await open({ place: 'notch', notch: NOTCH });
  p.host({ kind: 'intro', x: 1200, text: 'Hello. I live up here.' }); await p.tick(2);
  assert.ok(p.agent.bubble && p.agent.bubble.side !== 'island', 'beside the orb, under the icon');
  bubbleOnScreen(p, 'the hello');
}

// ---- must not: anything more shown, read, sent or focused. The same messages, played in both places.
{
  const real = Math.random;
  async function play(o) {
    let seed = 7; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; // the tags' lengths, the same each run
    try {
      const p = await open(o), seen = spy(p), states = [];
      const field = p.els.find((e) => e.on?.keydown?.length && e.on?.select?.length);
      const key = (k) => { for (const f of field.on.keydown) f({ key: k, preventDefault() {}, timeStamp: p.now() }); };
      const note = (what) => { const b = p.agent.bubble; states.push([what, b ? [b.kind, b.text, b.input?.placeholder ?? null, b.input?.choices?.labels.join('|') ?? null, b.tag ?? null, !!b.input?.listen, b.rows, b.cols] : null, p.creature.state, p.creature.mark, p.escHeld(), p.R.rested()]); };
      p.host({ kind: 'private', on: true }); p.host({ kind: 'company', on: true }); p.host({ kind: 'queue', n: 2 }); await p.tick(0.5); note('marks');
      p.host({ kind: 'agent', e: { type: 'start' } }); await p.tick(0.6); note('thinking');
      p.host({ kind: 'agent', e: { type: 'thinking', text: 'Looking at the calendar' } }); await p.tick(0.8); note('thinking words');
      p.host({ kind: 'agent', e: TOOL }); await p.tick(1); note('tool');
      p.host({ kind: 'agent', e: { type: 'tool_end', id: 't1' } }); await p.tick(3.5); note('tool done');
      p.host({ kind: 'agent', e: { type: 'text', text: REPLY } }); await p.tick(3); note('reply');
      p.host({ kind: 'agent', e: { type: 'done' } }); await p.tick(0.5);
      p.host({ ...YESNO, id: 'q1', ack: true }); await p.tick(0.05); key('y'); await p.tick(0.1); note('question, a key too early');
      await p.tick(1.2); key('y'); await p.tick(0.6); note('answered by a key');
      p.host({ ...YESNO, id: 'q2' }); await p.tick(1.2); p.host({ kind: 'summon' }); await p.tick(0.6); note('closed by the hide key');
      p.host({ kind: 'summon', show: true }); await p.tick(0.6);
      p.host({ kind: 'ask', id: 'q3', prompt: 'Which folder?' }); await p.tick(1); field.value = 'Notes'; key('s'); key('Enter'); await p.tick(0.6); note('typed');
      p.host({ kind: 'voice', type: 'state', state: 'listening' }); await p.tick(0.4); p.host({ kind: 'voice', type: 'partial', text: 'what is on tomorrow' }); p.host({ kind: 'voice', type: 'level', v: 0.5 }); await p.tick(0.4); note('listening');
      p.host({ kind: 'voice', type: 'final', text: 'what is on tomorrow' }); p.host({ kind: 'voice', type: 'state', state: 'idle' }); await p.tick(5); note('heard');
      p.host({ kind: 'say', text: 'Saved.', tag: 'local' }); await p.tick(1); note('said');
      p.host({ ...YESNO, id: 'q4' }); await p.tick(1.2); p.host({ kind: 'esc' }); await p.tick(0.6); note('closed by Esc');
      p.host({ kind: 'agent', e: { type: 'error', message: 'I couldn\'t reach the model.' } }); await p.tick(1); note('an error');
      p.host({ ...YESNO, id: 'q5' }); await p.tick(1); p.host({ kind: 'stand', on: true, clear: true }); await p.tick(3); note('stood down');
      p.host({ kind: 'stand', on: false }); await p.tick(8); note('at rest');
      return { p, seen, states, calls: plain(p.invoked.filter(([c]) => c !== 'sidecar_send')), sent: plain(p.sent) };
    } finally { Math.random = real; }
  }
  const corner = await play({ place: 'corner', notch: NOTCH }), island = await play({ place: 'notch', notch: NOTCH }), pill = await play({ place: 'notch' });
  assert.equal(isles(corner.p).length, 0, 'the corner draws on the one canvas it always had');
  assert.equal(isles(island.p).length, 1); assert.equal(isles(pill.p).length, 1);
  for (const [name, run] of [['under a notch', island], ['at the top centre', pill]]) {
    assert.deepEqual(run.sent, corner.sent, `${name}: the sidecar is told the same things, in the same order`);
    assert.deepEqual(run.calls, corner.calls, `${name}: the shell is asked for the same things (the keyboard, Esc, clicks), in the same order`);
    assert.deepEqual(run.states, corner.states, `${name}: the same bubbles with the same words, the same marks on the orb, at the same moments`);
    assert.deepEqual([...new Set(run.seen.words)].sort(), [...new Set(corner.seen.words)].sort(), `${name}: not one line is drawn that the corner doesn't draw`);
    assert.deepEqual([...run.seen.texts].sort(), [...corner.seen.texts].sort(), `${name}: every frame of every bubble's text is one the corner draws too`);
  }
  // what the run was: it asked, answered and stood down, so the comparison compared something
  assert.deepEqual(corner.sent.filter((m) => m.type === 'answer').map((m) => [m.id, m.text ?? null]), [['q1', 'yes'], ['q2', null], ['q3', 'Notes'], ['q4', null]]);
  assert.ok(corner.sent.some((m) => m.type === 'ask_shown' && m.id === 'q1'));
  assert.ok(corner.states.find((s) => s[0] === 'question, a key too early')[1][3] === 'Yes|No', 'the early key left the question open, in every place');
  assert.equal(corner.states.find((s) => s[0] === 'marks')[3], 'private · company');
  assert.deepEqual(corner.calls.filter(([c]) => c === 'set_typing').map(([, a]) => a.on), [true, false, true, false, true, false, true, false, true, false], 'the keyboard: taken by each of the five questions, and given back');
  assert.ok([...corner.seen.texts].some((t) => t.startsWith('Twoblocksareplannedfortomorrow')) && corner.seen.texts.size > 100, 'the replies were drawn, letter by letter');
  for (const w of ['enter to send · esc to skip', 'local', 'reading', 'notes.md']) assert.ok(corner.seen.words.includes(w), `drawn: ${w}`);
}

// ---- must not: take a press outside the island. Only the bubble's own rectangle (and the orb's centre, as before).
for (const notch of [NOTCH, null]) {
  const p = await open({ place: 'notch', notch });
  p.host({ kind: 'say', text: REPLY });
  for (let i = 0; i < 60 && (i < 2 || p.agent.typing()); i++) await p.tick(0.25); // until it is all there, and as big as it gets
  await p.tick(0.4);
  const [x, y, w, h] = rect(p), cx = x + w / 2, cy = y + h / 2;
  const hot = async (px, py) => { p.ptr(px, py); await p.tick(0.05); return p.hot(); };
  assert.equal(await hot(cx, cy), true, 'on the island: taken');
  for (const [px, py, where] of [[x - 6, cy, 'left of it'], [x + w + 6, cy, 'right of it'], [cx, y + h + 6, 'under it'], [cx, y - 6, 'above it, in the menu bar'], [cx, 450, 'the middle of the screen'], [30, 300, 'the left edge'], [1400, 860, 'the far corner'], [117.6, 726.9 - 170, 'where the bubble is in the corner']]) {
    assert.equal(await hot(px, py), false, `${where}: the click goes to the app underneath`);
    assert.equal(p.R.hitTest(px, py), false);
  }
  assert.equal(await hot(117.6, 726.9), true, 'the orb\'s centre, as before');
  // Linux, where the page says which rectangles take clicks: the island's are the bubble, and no more than it
  const own = p.R.isleBox(), flat = plain(p.R.hitRects(p.R.hitTest, [own[0] - 48, own[1] - 48, own[2] + 96, own[3] + 96])), shape = [];
  for (let i = 0; i < flat.length; i += 4) shape.push(flat.slice(i, i + 4));
  assert.ok(shape.some(([rx, ry, rw, rh]) => cx >= rx && cx <= rx + rw && cy >= ry && cy <= ry + rh), 'the bubble takes clicks there');
  for (const [rx, ry, rw, rh] of shape) assert.ok(rx >= x - 24 && ry >= y - 24 && rx + rw <= x + w + 24 && ry + rh <= y + h + 24, 'nothing beyond the bubble and its margin does');
  // a press outside changes nothing; one on it is the bubble's, as beside the orb (a short reply closes)
  const down = (px, py) => { for (const f of p.listeners.pointerdown ?? []) f({ target: p.canvas, clientX: px, clientY: py, pointerId: 1, timeStamp: p.now() }); };
  down(cx, 450); await p.tick(0.2); assert.ok(p.agent.bubble && !p.agent.bubble.closing, 'a press elsewhere leaves it');
  down(cx, cy); await p.tick(0.6); assert.equal(p.agent.bubble, null, 'a press on it closes it');
  assert.equal(await hot(cx, cy), false, 'and once it has gone, nothing at the top takes a click');
  assert.ok(!p.invoked.some(([c]) => c === 'set_typing'), 'a reply never takes the keyboard');
}

// ---- must not: the page learns anything but the notch's three numbers from the shell's call
{
  const p = page({ safe: { ...SAFE, notch: NOTCH, windows: ['x'], title: 'x' } });
  assert.deepEqual(Object.keys(p.R.safe).sort(), ['bottom', 'left', 'right', 'top']); assert.deepEqual({ ...p.R.notch }, { x: 620, w: 200, h: 32 });
  p.win.__ladoaSafe({ ...SAFE, notch: [620, 200] }); assert.equal(p.R.notch, null, 'a notch that isn\'t three numbers is none');
  p.win.__ladoaSafe({ ...SAFE }); assert.equal(p.R.notch, null);
}
console.log('the island on the overlay page (each place, and the must-nots): passed');
