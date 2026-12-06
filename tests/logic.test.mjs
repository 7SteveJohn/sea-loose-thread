import test from 'node:test';
import assert from 'node:assert/strict';
import { createState, start, restart, tick, interact, selectItem, useItem, progress } from '../game/src/logic.js';
import { fishConversation } from '../game/src/dialogue.js';

const playing = () => { const s = createState(); start(s); return s; };
test('collect all five tools and keepsakes, exactly once', () => {
  const s = playing();
  for (const id of ['comb', 'crescent', 'twine', 'thimble', 'lavender']) { interact(s, id); interact(s, id); }
  assert.deepEqual(s.inventory, ['comb', 'crescent', 'twine', 'thimble', 'lavender']);
});
test('comb on fringe seals leak and clears selected tool', () => {
  const s = playing(); interact(s, 'comb'); selectItem(s, 'comb'); interact(s, 'fringe');
  assert.equal(s.fringe, true); assert.equal(s.selected, null); assert.equal(progress(s), 1);
});
test('jammed wheel cannot turn; comb clears it; separate click drains floor', () => {
  const s = playing(); interact(s, 'wheel'); assert.equal(s.drained, false);
  interact(s, 'comb'); selectItem(s, 'comb'); interact(s, 'wheel');
  assert.equal(s.wheelClear, true); assert.equal(s.drained, false);
  interact(s, 'wheel'); assert.equal(s.drained, true);
});
test('moon fits socket; hoist refuses unfinished repairs; all three fixes win', () => {
  const s = playing(); interact(s, 'rope'); assert.equal(s.mode, 'playing');
  interact(s, 'crescent'); selectItem(s, 'crescent'); interact(s, 'socket');
  assert.equal(s.weight, true); interact(s, 'rope'); assert.equal(s.mode, 'playing');
  interact(s, 'comb'); selectItem(s, 'comb'); interact(s, 'fringe');
  interact(s, 'rope'); assert.equal(s.mode, 'playing');
  selectItem(s, 'comb'); interact(s, 'wheel'); interact(s, 'wheel'); interact(s, 'rope');
  assert.equal(s.hoisted, true); assert.equal(s.mode, 'win'); assert.equal(progress(s), 3);
});
test('wrong item gives an in-character reply without losing the item', () => {
  const s = playing(); interact(s, 'thimble'); selectItem(s, 'thimble'); interact(s, 'fringe');
  assert.match(s.dialogue[0], /next Thursday/); assert.equal(s.fringe, false); assert.ok(s.inventory.includes('thimble'));
});
test('restart resets puzzle, inventory, countdown, selection, and screenshot mode', () => {
  const s = createState('win'); restart(s);
  assert.equal(s.mode, 'playing'); assert.equal(s.remaining, 720); assert.deepEqual(s.inventory, []);
  for (const key of ['fringe', 'wheelClear', 'drained', 'weight', 'hoisted']) assert.equal(s[key], false);
  assert.equal(s.selected, null); assert.equal(s.shot, '');
});
test('countdown floods at zero and replay always remains possible', () => {
  const s = playing(); tick(s, 719); assert.equal(s.mode, 'playing'); tick(s, 1);
  assert.equal(s.mode, 'fail'); assert.equal(s.remaining, 0); restart(s); assert.equal(s.mode, 'playing');
});
test('fish remembers repairs and includes exact breakfast line', () => {
  const s = playing(); assert.equal(fishConversation(s)[0], "Please hurry. I'm becoming breakfast-shaped.");
  const before = fishConversation(s); s.fringe = s.wheelClear = s.drained = true;
  assert.notDeepEqual(before, fishConversation(s)); assert.match(fishConversation(s).join(' '), /dry floor/);
});
test('title, mid and win hooks are deterministic and frozen', () => {
  for (const shot of ['title', 'mid', 'win']) {
    const a = createState(shot), b = createState(shot); assert.deepEqual(a, b);
    tick(a, 100); assert.deepEqual(a, b);
  }
  const mid = createState('mid'); assert.deepEqual(mid.inventory, ['comb', 'crescent']);
  assert.equal(mid.dialogue[0], "Please hurry. I'm becoming breakfast-shaped.");
  assert.equal(createState('title').mode, 'title'); assert.equal(createState('win').mode, 'win');
});
test('uncollected items cannot be used and fitted moon stays fitted', () => {
  const s = playing(); useItem(s, 'comb', 'fringe'); assert.equal(s.fringe, false);
  interact(s, 'crescent'); selectItem(s, 'crescent'); interact(s, 'socket'); selectItem(s, 'crescent');
  assert.equal(s.selected, null); assert.equal(s.weight, true);
});
