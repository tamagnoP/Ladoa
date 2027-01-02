// The island (the owner, 2027-01-02): the overlay's messages hung under the notch. Run: npm test
//  1. the rule (showcase/ladoa/home.js: where the island hangs), on its own, with made-up screens;
//  2. the "overlay.place" setting (pi.mjs: loadSettings, placeFor), its file and its reference;
//  3. pi's Send card's place, and what the island's code must not touch.
// The overlay page itself, in both places: island-page.test.mjs. The shell's arithmetic: cargo test (notch.rs).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { OVERLAY, codeReference, loadSettings, placeFor, settingsDefaults } from '../pi.mjs';
import { SETTINGS_FILES, fileKeyOf } from '../paths.mjs';
import { referenceFiles, settingsNotice } from '../reference.mjs';
import { currentSettings, settingsFileOf, writeSettings, writeSettingsText } from './settingsfiles.mjs';

const ROOT = new URL('../../../', import.meta.url); // showcase/
const read = (f) => fs.readFileSync(new URL(f, ROOT), 'utf8');

// ---- 1. the rule
const window = { Ladoa: {} };
vm.runInNewContext(read('ladoa/home.js'), { window, Math, Number });
const { islandSpot, islandLeft, notchOf, placeSetting, placeFacts } = window.Ladoa;
{
  // A made-up screen with a notch: 1500 x 980 points, the notch 200 wide and 36 high in the middle, a menu bar as high.
  const W = 1500, B = { l: 0, t: 36, r: 1500, b: 900 }, notch = { x: 650, w: 200, h: 36 };
  assert.deepEqual({ ...islandSpot(notch, B, W) }, { x: 750, y: 36, notch: true }, 'under the camera, its top on the notch\'s lower edge');
  // the menu bar a little higher than the notch: never under the menu bar
  assert.deepEqual({ ...islandSpot(notch, { ...B, t: 40 }, W) }, { x: 750, y: 40, notch: true });
  // the menu bar hidden, or a full-screen app: the notch is where it was
  assert.deepEqual({ ...islandSpot(notch, { ...B, t: 0 }, W) }, { x: 750, y: 36, notch: true });
  // a notch that is not in the middle is still the notch
  assert.equal(islandSpot({ x: 700, w: 200, h: 36 }, B, W).x, 800);
  // no notch: the top centre of the screen, a little under the menu bar; the Dock at a side doesn't move it
  assert.deepEqual({ ...islandSpot(null, { l: 0, t: 25, r: 1920, b: 1000 }, 1920) }, { x: 960, y: 25 + placeFacts.island.gap, notch: false });
  assert.equal(islandSpot(null, { l: 90, t: 25, r: 1920, b: 1080 }, 1920).x, 960);
  // ...and at the screen's top edge when the menu bar is hidden
  assert.deepEqual({ ...islandSpot(null, { l: 0, t: 0, r: 1920, b: 1080 }, 1920) }, { x: 960, y: placeFacts.island.gap, notch: false });
  assert.deepEqual({ ...islandSpot(undefined, { l: 0, t: 0, r: 1920, b: 1080 }, 1920) }, { x: 960, y: placeFacts.island.gap, notch: false });

  // a box hung there is centred, and whole on the visible screen
  assert.equal(islandLeft(750, B, 400), 550);
  assert.equal(islandLeft(100, B, 400), 8, 'never off the left edge');
  assert.equal(islandLeft(1450, B, 400), 1092, 'never off the right edge');
  assert.equal(islandLeft(750, { l: 0, t: 0, r: 300, b: 300 }, 400), 8, 'a screen too narrow: from the left');
  assert.equal(islandLeft(960, { l: 90, t: 25, r: 1920, b: 1080 }, 300), 810);

  // the notch as the shell gives it: three numbers, or nothing
  assert.deepEqual({ ...notchOf([650, 200, 36]) }, { x: 650, w: 200, h: 36 });
  for (const bad of [undefined, null, 0, '', 'notch', {}, [], [650, 200], [650, 200, 36, 1], [650, 0, 36], [650, 200, 0], [-1, 200, 36], [650, '200', 36], [650, NaN, 36], [Infinity, 200, 36], { x: 650, w: 200, h: 36 }]) assert.equal(notchOf(bad), null, `${JSON.stringify(bad)} is no notch`);

  // the setting as the page takes it
  assert.deepEqual([...placeFacts.places], ['corner', 'notch']);
  const R = window.Ladoa;
  assert.equal(R.place, 'corner'); R.setPlace('notch'); assert.equal(R.place, 'notch'); R.setPlace('nowhere'); assert.equal(R.place, 'corner'); R.setPlace('notch'); R.setPlace(undefined); assert.equal(R.place, 'corner', 'not said: the corner');
  assert.equal(placeSetting('notch'), 'notch'); assert.equal(placeSetting(' Notch '), 'notch'); assert.equal(placeSetting('corner'), 'corner');
  for (const bad of [undefined, null, '', 'island', 'top', 1, true, {}, []]) assert.equal(placeSetting(bad), 'corner', `${JSON.stringify(bad)} means the corner`);
}

// ---- 2. the setting
{
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'island-setting-')));
  assert.equal(OVERLAY.place.default, 'corner', 'the corner is the default');
  assert.equal(settingsDefaults(home).overlay.place, 'corner');
  assert.equal(loadSettings(home).overlay.place, 'corner', 'no settings files: the corner');
  assert.equal(currentSettings(home).overlay.place, 'corner');
  assert.equal(fileKeyOf('overlay'), 'voice-and-persona'); assert.ok(SETTINGS_FILES['voice-and-persona'].includes('overlay'));
  assert.equal(Object.values(SETTINGS_FILES).flat().filter((n) => n === 'overlay').length, 1, 'in one file');
  const all = () => JSON.parse(JSON.stringify(settingsDefaults(home)));
  const withPlace = (overlay) => { const d = all(); if (overlay === undefined) delete d.overlay; else d.overlay = overlay; writeSettings(home, d); return loadSettings(home); };
  // a file from before the setting existed works as before, and says what it lacks once, as for any new setting
  assert.equal(withPlace(undefined).overlay.place, 'corner');
  assert.deepEqual(loadSettings(home).missing, ['overlay']);
  assert.match(settingsNotice(home), /voice-and-persona\.json doesn't have: overlay\./);
  assert.equal(withPlace({ place: 'notch' }).overlay.place, 'notch'); assert.equal(settingsNotice(home), '');
  assert.equal(placeFor(home), 'notch');
  assert.equal(withPlace({ place: 'corner' }).overlay.place, 'corner'); assert.equal(placeFor(home), 'corner');
  // a value that can't be used: the corner, with a line saying so; never a refusal (it protects nothing)
  for (const bad of ['island', 'Notch', ' notch', '', 3, true, null, [], {}]) {
    const s = withPlace({ place: bad });
    assert.equal(s.overlay.place, 'corner', `${JSON.stringify(bad)} means the corner`);
    assert.deepEqual(s.invalid.map((i) => [i.name, i.using]), [['overlay.place', 'corner']]);
    assert.match(settingsNotice(home), /has a value I can't use for: overlay\.place\. I'm using "corner"\./);
  }
  assert.deepEqual(withPlace({}).missing, ['overlay.place']); assert.equal(loadSettings(home).overlay.place, 'corner');
  for (const bad of ['notch', 3, null, []]) { const s = withPlace(bad); assert.equal(s.overlay.place, 'corner', `overlay: ${JSON.stringify(bad)}`); assert.deepEqual(s.invalid.map((i) => i.name), ['overlay']); }
  // reading it never writes the file; a broken file means the corner, not an error
  withPlace({ place: 'notch' });
  const file = settingsFileOf(home, 'overlay'), before = fs.readFileSync(file, 'utf8');
  placeFor(home); loadSettings(home);
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  writeSettingsText(home, 'models', '{ not json'); assert.equal(placeFor(home), 'corner');
  fs.rmSync(home, { recursive: true, force: true });

  // the reference: the setting with its default in its file's reference, and what each place means among the fixed facts
  const ref = referenceFiles('/HOME');
  assert.deepEqual(ref['voice-and-persona'].overlay, { place: 'corner' });
  const fixed = codeReference().overlay;
  assert.deepEqual(fixed.places, [...placeFacts.places], 'the places are the overlay\'s');
  assert.deepEqual(fixed.island, { ...placeFacts.island }, 'and the island\'s measures');
  for (const k of ['corner', 'notch', 'ownCanvas', 'withoutANotch', 'moved', 'stays', 'keyboard', 'clicks', 'severalScreens', 'fullScreenApp', 'menuBarHidden', 'notchReadFrom', 'applies']) assert.ok(typeof fixed[k] === 'string' && fixed[k].length > 20, `the reference says: ${k}`);
}

// ---- the sidecar tells the page with the home, at the start and with each request, and sends nothing else new
{
  const side = fs.readFileSync(new URL('../sidekick.mjs', import.meta.url), 'utf8');
  const homes = side.match(/ui\(\{ kind: 'home',[^\n]*/g) ?? [];
  assert.equal(homes.length, 2, 'the start and each request');
  for (const l of homes) assert.match(l, /^ui\(\{ kind: 'home', home: homeFor\(HOME\), place: placeFor\(HOME\) \}\);/);
  assert.equal((side.match(/placeFor\(/g) ?? []).length, 2, 'the setting is read for the page only');
}

// ---- pi's Send card: where it opens in each place (send-card.js, with a small stand-in document)
{
  const card = (Ladoa, near) => {
    const made = [];
    const el = () => { const e = { style: {}, className: '', classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, addEventListener() {}, append() {}, remove() {}, children: [], offsetWidth: 540, offsetHeight: 300, getBoundingClientRect: () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }) }; made.push(e); return e; };
    const c = { document: { createElement: el, body: el(), head: el() }, innerWidth: 1500, innerHeight: 980, requestAnimationFrame() {}, setTimeout() {}, setInterval: () => 1, clearInterval() {}, performance: { now: () => 0 }, console };
    const { place, ...rest } = Ladoa;
    c.window = c; c.window.Ladoa = rest;
    vm.createContext(c); vm.runInContext(read('ladoa/home.js'), c); vm.runInContext(read('ladoa/send-card.js'), c);
    if (place !== undefined) rest.setPlace(place); // as host.js does with the sidecar's message
    rest.sendCard.open({ prompt: 'x' }, { near });
    const node = made.find((e) => e.className === 'sc');
    return [parseFloat(node.style.left), parseFloat(node.style.top)];
  };
  const safe = { top: 36, left: 0, bottom: 80, right: 0 }, near = { cursor: [900, 500], buddy: { x: 117, y: 790, r: 49 } };
  const corner = card({ safe }, near);
  assert.deepEqual(card({ safe, place: 'corner', notch: { x: 650, w: 200, h: 36 } }, near), corner, 'the corner: where it opens today, notch or not');
  assert.deepEqual(corner, [68, 427], 'above the orb');
  assert.deepEqual(card({ safe, place: 'notch', notch: { x: 650, w: 200, h: 36 } }, near), [480, 44], 'the island: centred under the notch, a little below it');
  assert.deepEqual(card({ safe, place: 'notch', notch: null }, near), [480, 44], 'no notch: centred at the top');
  assert.deepEqual(card({ safe, place: 'notch', notch: null }, null), [480, 44], 'wherever the pointer and the orb are');
}

// ---- what is not touched: the island's own code asks the shell for nothing new and sends the sidecar nothing
{
  const host = read('ladoa/host.js'), agent = read('ladoa/agent.js'), home = read('ladoa/home.js');
  assert.match(host, /if \(m\.kind === 'home'\) \{ Ladoa\.setPlace\?\.\(m\.place\); getAgent\(\)\?\.setHome\?\.\(m\.home\); return; \}/);
  assert.equal((host.match(/setPlace/g) ?? []).length, 1, 'host.js only passes the setting on');
  for (const [name, src] of [['home.js', home], ['agent.js', agent]]) for (const w of ['invoke(', 'sidecar_send', 'fetch(', 'XMLHttpRequest', 'WebSocket', 'localStorage']) assert.ok(!src.includes(w), `${name} has no ${w}`);
  const shell = fs.readFileSync(new URL('../../src-tauri/src/notch.rs', import.meta.url), 'utf8');
  // the shell's reading: the screen's own measures, by these four names and no other call
  const asked = [...shell.matchAll(/msg_send!\[[^\]]*\]/g)].map((m) => m[0].replace(/\s+/g, ' '));
  assert.deepEqual(asked.sort(), ['msg_send![class!(NSScreen), screens]', 'msg_send![list, count]', 'msg_send![list, objectAtIndex: i]', 'msg_send![s, auxiliaryTopLeftArea]', 'msg_send![s, auxiliaryTopRightArea]', 'msg_send![s, frame]', 'msg_send![s, respondsToSelector: sel!(auxiliaryTopLeftArea)]', 'msg_send![s, safeAreaInsets]'].sort());
  for (const w of ['CGWindowList', 'CGDisplayCreateImage', 'ScreenCaptureKit', 'AXUIElement', 'NSPasteboard', 'Command::new', 'std::fs', 'std::net']) assert.ok(!shell.includes(w), `notch.rs has no ${w}`);
  const main = fs.readFileSync(new URL('../../src-tauri/src/main.rs', import.meta.url), 'utf8');
  // the window is the one it was: same level, not focusable, click-through; nothing about it differs by place
  assert.match(main, /\.always_on_top\(true\)\s*\.visible_on_all_workspaces\(true\)\s*\.skip_taskbar\(true\)\s*\.focused\(false\)\s*\.focusable\(false\)/);
  assert.ok(!/setLevel/.test(main) && !/setLevel/.test(shell), 'no window level is set anywhere');
  assert.ok(!/"place"|\bplace\b.*notch/.test(main.replace(/\/\/[^\n]*/g, '')), 'the shell never reads the setting');
}
console.log('the island (the rule, the setting, the shell\'s numbers): passed');
