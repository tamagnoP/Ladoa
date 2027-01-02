// The island (the owner, 2027-01-02): the real sidecar, in a throwaway home folder, with a stand-in for the page on
// its input. Run: npm run test:all. No model is signed in and nothing leaves the Mac. What it shows: the page is
// told where its messages show with the home, from the settings file as it stands each time a page asks; a value
// that can't be used means the corner, with its line; nothing else the sidecar sends differs by the place, and the
// settings file is never written.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { keepErr } from './keeperr.mjs';
import { activityLog } from './runlog.mjs';
import { fixedClock, started, stopSidecar } from './runclock.mjs';
import { changeSettings, runPlaces, settingsFileOf } from './settingsfiles.mjs';

const SIDECAR = new URL('..', import.meta.url).pathname;
const clock = fixedClock();
const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'island-run-')));
const env = { HOME: home, PATH: process.env.PATH, TMPDIR: process.env.TMPDIR, LANG: 'en_US.UTF-8', LADOA_VERSION: '0.0.0', LADOA_SP_PORT: '1' };
const P = runPlaces(home);
const write = (place) => execFileSync(process.execPath, ['--input-type=module', '-e', `
  import os from 'node:os';
  import { settingsDefaults } from './pi.mjs'; import { writeSettings } from './test/settingsfiles.mjs';
  const d = JSON.parse(JSON.stringify(settingsDefaults(os.homedir())));
  d.voiceEngine = 'system'; d.limits.pageRebuildQuietMinutes = 0;
  d.calendar.syncSeconds = 3600; d.calendar.reviewAt = ''; // nothing driven by the clock during the run (LESSONS)
  ${place === undefined ? 'delete d.overlay;' : `d.overlay = { place: ${JSON.stringify(place)} };`}
  writeSettings(os.homedir(), d);
`], { cwd: SIDECAR, env, stdio: ['ignore', 'inherit', 'inherit'] });
fs.writeFileSync(P.appFile, JSON.stringify({ sound: false, allowActions: false, voice: false, onboarded: true, onboardStep: 0, filesAsked: true, autoListen: false, setupVersion: 2, size: 'default', look: 'jarvis', introDone: true, replies: 'text' }));

/** One start of the sidecar with the file as written: what the page is sent from its ui_ready on. */
async function run(place, again = []) {
  write(place);
  const file = settingsFileOf(home, 'overlay'), before = fs.readFileSync(file, 'utf8');
  const side = keepErr(spawn(process.execPath, clock.args(), { cwd: SIDECAR, env: clock.env(env), stdio: ['pipe', 'pipe', 'pipe'] }));
  const out = [];
  const tell = (m) => side.stdin.write(`${JSON.stringify(m)}\n`);
  readline.createInterface({ input: side.stdout }).on('line', (l) => { try { out.push(JSON.parse(l)); } catch { /* not a message */ } });
  const activity = activityLog(P.records);
  const page = (from = 0) => out.slice(from).filter((m) => m.type === 'ui').map((m) => m.msg);
  try {
    await started(activity, tell, { n: run.n = (run.n ?? 0) + 1 }); await activity.settled();
    const first = page(), homes = [first.find((m) => m.kind === 'home')];
    // the file changed while it runs: the next page that asks (a rebuilt one) is told the new place
    for (const next of again) {
      changeSettings(home, { overlay: { place: next } });
      const from = out.length;
      tell({ type: 'ui_ready' }); await activity.settled();
      homes.push(page(from).find((m) => m.kind === 'home'));
    }
    if (!again.length) assert.equal(fs.readFileSync(file, 'utf8'), before, 'the settings file is as it was written');
    return { first, homes, all: out.slice(), log: await activity.settled() };
  } finally { await stopSidecar(side); }
}
const kinds = (msgs) => msgs.map((m) => m.kind);
const less = (msgs) => JSON.parse(JSON.stringify(msgs.filter((m) => m.kind !== 'home' && m.kind !== 'dial' && m.kind !== 'speech')));
try {
  const corner = await run('corner'), notch = await run('notch', ['corner', 'notch']), none = await run(undefined), bad = await run('island');
  assert.deepEqual({ ...corner.homes[0] }, { kind: 'home', home: 'bottom-left', place: 'corner' });
  assert.deepEqual(notch.homes.map((m) => ({ ...m })), [{ kind: 'home', home: 'bottom-left', place: 'notch' }, { kind: 'home', home: 'bottom-left', place: 'corner' }, { kind: 'home', home: 'bottom-left', place: 'notch' }], 'the place as the file has it, each time a page asks');
  assert.equal(none.homes[0].place, 'corner', 'a file from before the setting: the corner');
  assert.equal(bad.homes[0].place, 'corner', 'a value that can\'t be used: the corner');
  // the page's settings come in the order they did, and the place rides with the home: no new kind of message
  for (const r of [corner, notch, none, bad]) assert.deepEqual(kinds(r.first).filter((k) => ['orb', 'home', 'dial', 'pi', 'settle'].includes(k)).slice(0, 4), ['orb', 'home', 'dial', 'pi']);
  // nothing else the page is sent differs between the two places
  assert.deepEqual(less(notch.first), less(corner.first), 'the same messages for the page, but for the place');
  // nor anything the shell is sent: the same kinds, and no message names the place but the page's own
  const shellKinds = (r) => r.all.filter((m) => m.type !== 'ui').map((m) => m.type);
  assert.deepEqual(shellKinds(notch).slice(0, shellKinds(corner).length), shellKinds(corner));
  for (const m of notch.all) if (!(m.type === 'ui' && m.msg?.kind === 'home')) assert.ok(!/"place"|notch/.test(JSON.stringify(m)), `no other message carries it: ${m.type}`);
  // what is said about the file: nothing for a good value; one line for a missing setting and for a wrong one
  const said = (r) => r.first.filter((m) => m.kind === 'say').map((m) => m.text).join('\n');
  assert.doesNotMatch(said(corner), /overlay/); assert.doesNotMatch(said(notch), /overlay/);
  assert.match(said(none), /voice-and-persona\.json doesn't have: overlay\./);
  // (the wrong value's line is worded in island.test.mjs; here it is one more notice, said or kept for later by the speaking budget)
  const notices = (r) => (r.log.match(/ settings_notice /g) ?? []).length;
  assert.deepEqual([corner, notch, none, bad].map(notices), [0, 0, 1, 2], 'a notice only for the file that lacks it and the one with a wrong value');
} finally {
  clock.done();
  fs.rmSync(home, { recursive: true, force: true });
}
console.log('the island, the sidecar run: passed');
