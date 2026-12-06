// No browser is installed here. This checks module boot, Canvas API arguments,
// deterministic draw commands, and actual bound input handlers in a small DOM stand-in.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createState } from '../game/src/logic.js';
import { render } from '../game/src/render.js';

function drawingContext() {
  let depth = 0, calls = 0, digest = createHash('sha256');
  const words = [];
  const record = (method, args) => {
    for (const n of args.flat()) if (typeof n === 'number') assert.ok(Number.isFinite(n), `${method}: finite coordinate`);
    calls++; digest.update(JSON.stringify([method, args]));
  };
  const base = { font: '18px Georgia', globalAlpha: 1 };
  const context = new Proxy(base, {
    get(target, key) {
      if (key in target) return target[key];
      if (key === 'save') return () => { depth++; record('save', []); };
      if (key === 'restore') return () => { assert.ok(depth > 0, 'balanced canvas restore'); depth--; record('restore', []); };
      if (key === 'measureText') return value => ({ width: [...value].length * (parseFloat(base.font.match(/[\d.]+px/)?.[0]) || 18) * .53 });
      if (key === 'fillText') return (...args) => { words.push(args); record('fillText', args); };
      if (key === 'createLinearGradient' || key === 'createRadialGradient') return (...args) => {
        record(key, args); const stops = [];
        return { stops, addColorStop(at, color) { assert.ok(at >= 0 && at <= 1); stops.push([at, color]); record('stop', [at, color]); } };
      };
      if (['beginPath', 'closePath', 'moveTo', 'lineTo', 'bezierCurveTo', 'rect', 'roundRect', 'ellipse', 'arc', 'fill', 'stroke', 'strokeRect', 'clip', 'translate', 'rotate', 'scale', 'setLineDash'].includes(key)) return (...args) => {
        if (key === 'ellipse') assert.ok(args[2] >= 0 && args[3] >= 0, 'nonnegative ellipse radii');
        record(key, args);
      };
      throw new Error(`Unexpected Canvas API: ${String(key)}`);
    },
    set(target, key, value) {
      if (typeof value === 'number') assert.ok(Number.isFinite(value), `${key} is finite`);
      target[key] = value; record(`set:${String(key)}`, [value]); return true;
    }
  });
  return { context, words, finish() { assert.equal(depth, 0); return { calls, hash: digest.digest('hex') }; } };
}
function view(s) { return { hover: null, pointer: null, keyboard: false, focus: -1, muted: false, water: s.drained ? 0 : 1, hoist: s.mode === 'win' ? 1 : 0 }; }
test('all screenshot hooks render identical commands twice, including exact mid dialogue', () => {
  for (const shot of ['title', 'mid', 'win']) {
    const s = createState(shot), a = drawingContext(), b = drawingContext();
    render(a.context, s, view(s), 2.75); render(b.context, createState(shot), view(s), 2.75);
    const first = a.finish(), second = b.finish(); assert.deepEqual(first, second); assert.ok(first.calls > 1000);
    if (shot === 'mid') {
      const strings = a.words.map(w => w[0]);
      assert.ok(strings.includes("Please hurry. I'm becoming breakfast-shaped."));
      for (const item of ['pearl-toothed comb', 'cork crescent', '01  LOOSE THREAD', '02  DRAIN WHEEL', '03  MOON SOCKET']) assert.ok(strings.includes(item), item);
    }
  }
});
test('main module binds mouse and keyboard, completes game, replays, and floods', async () => {
  const canvasEvents = {}, windowEvents = {}, announcements = { textContent: '' };
  const draw = drawingContext(); let queued, clock = 1000;
  const canvas = {
    style: {}, focus() {}, getContext: () => draw.context,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }),
    addEventListener: (name, callback) => { canvasEvents[name] = callback; }
  };
  globalThis.document = { getElementById: id => id === 'game' ? canvas : announcements };
  globalThis.window = { addEventListener: (name, callback) => { windowEvents[name] = callback; } };
  globalThis.location = { search: '?shot=title' };
  globalThis.requestAnimationFrame = callback => { queued = callback; };
  await import('../game/src/main.js?input-smoke');
  const frame = (seconds = .02) => { clock += seconds * 1000; queued(clock); };
  const click = (x, y) => { canvasEvents.pointerdown({ clientX: x, clientY: y, preventDefault() {} }); frame(); };
  const key = key => { windowEvents.keydown({ key, preventDefault() {} }); frame(); };
  frame(); key('Tab'); key('Enter');
  click(216, 490); click(1201, 410); // collect both important tools
  click(800, 471); assert.match(announcements.textContent, /breakfast-shaped/);
  click(500, 581); assert.match(announcements.textContent, /pearl-toothed comb/); key('Escape');
  click(280, 663); click(565, 445); assert.match(announcements.textContent, /dripping stops/);
  click(280, 663); click(237, 369); assert.match(announcements.textContent, /blue knot/);
  click(237, 369); assert.match(announcements.textContent, /floorboards/);
  click(570, 663); click(1094, 359); assert.match(announcements.textContent, /cork moon/);
  click(1001, 451); assert.match(announcements.textContent, /Every wave, back home/);
  for (let i = 0; i < 32; i++) frame(.08); // paint hoist and final harbour
  key('r'); assert.match(announcements.textContent, /folded away overnight/);
  frame(721); assert.match(announcements.textContent, /attic flooded/);
  key('r'); assert.match(announcements.textContent, /folded away overnight/);
  key('m'); key('m'); key('ArrowLeft'); key('Escape');
  assert.ok(draw.finish().calls > 10000);
});
test('keyboard pickup keeps focus on the same item as it moves into inventory', async () => {
  const { bindInput } = await import('../game/src/input.js');
  const { start, interact, selectItem } = await import('../game/src/logic.js');
  const keys = {}, s = createState(), v = view(s); start(s);
  globalThis.window = { addEventListener: (event, fn) => { keys[event] = fn; } };
  const canvas = { addEventListener() {} };
  bindInput(canvas, () => s, (id, source) => source === 'inventory' ? selectItem(s, id) : interact(s, id), v);
  const key = key => keys.keydown({ key, preventDefault() {} });
  for (let i = 0; i < 7; i++) key('Tab');
  assert.equal(v.hover.id, 'comb'); key('Enter'); assert.ok(s.inventory.includes('comb'));
  assert.equal(v.hover.id, 'comb'); assert.equal(v.hover.y, 630); key('Enter'); assert.equal(s.selected, 'comb');
});
