import { descriptions, fishConversation, wrongItem } from './dialogue.js';

export const ITEMS = [
  { id: 'comb', name: 'pearl-toothed comb', home: 'workbench' },
  { id: 'crescent', name: 'cork crescent', home: 'windowsill' },
  { id: 'twine', name: 'knotted twine', home: 'drawer' },
  { id: 'thimble', name: 'brass thimble', home: 'windowsill' },
  { id: 'lavender', name: 'dried lavender', home: 'teacup' }
];
export const SHOTS = ['title', 'mid', 'win'];
export function createState(shot = '') {
  const s = {
    mode: 'title', remaining: 720, inventory: [], selected: null,
    fringe: false, wheelClear: false, drained: false, weight: false, hoisted: false,
    dialogue: [], speaker: 'NELL', line: 0, sound: null,
    shot: SHOTS.includes(shot) ? shot : '', seed: 1741, revision: 2
  };
  if (shot === 'mid') {
    s.mode = 'playing';
    s.inventory = ['comb', 'crescent'];
    s.remaining = 587;
    say(s, fishConversation(s), 'THE MACKEREL');
  }
  if (shot === 'win') {
    s.mode = 'win';
    s.inventory = ITEMS.map(i => i.id);
    s.fringe = s.wheelClear = s.drained = s.weight = s.hoisted = true;
    s.remaining = 482;
  }
  return s;
}
export function say(s, lines, speaker = 'NELL', sound = 'chime') {
  s.dialogue = Array.isArray(lines) ? lines : [lines];
  s.line = 0; s.speaker = speaker; s.sound = sound;
}
export function start(s) {
  s.mode = 'playing'; s.shot = '';
  say(s, 'The sea was folded away overnight. Now it is unravelling. I should ask the fish.');
}
export function restart(s) {
  Object.assign(s, createState()); start(s);
}
export function progress(s) { return Number(s.fringe) + Number(s.drained) + Number(s.hoisted); }
export function tick(s, seconds) {
  if (s.mode !== 'playing' || s.shot) return;
  s.remaining = Math.max(0, s.remaining - Math.max(0, seconds));
  if (s.remaining === 0) { s.mode = 'fail'; s.selected = null; s.sound = 'creak'; }
}
export function selectItem(s, id) {
  if (s.mode !== 'playing') return;
  if (!s.inventory.includes(id)) {
    const i = ITEMS.find(i => i.id === id);
    say(s, `I should pick up the ${i.name} from the ${i.home}.`); return;
  }
  if (id === 'crescent' && s.weight) { say(s, 'The cork crescent is doing its job in the pulley.'); return; }
  s.selected = s.selected === id ? null : id;
  say(s, s.selected ? `${ITEMS.find(i => i.id === id).name} selected. Now choose something in the room.` : 'Hands free. Click an object to examine it.');
}
export function interact(s, target) {
  if (s.mode !== 'playing') return;
  s.sound = null;
  const pickup = ITEMS.find(i => i.id === target);
  if (pickup && !s.inventory.includes(target)) {
    s.inventory.push(target); s.selected = null;
    say(s, descriptions[target], 'NELL', 'pickup'); return;
  }
  if (s.selected) { useItem(s, s.selected, target); return; }
  if (target === 'fish') { say(s, fishConversation(s), 'THE MACKEREL'); return; }
  if (target === 'wheel') {
    if (!s.wheelClear) { say(s, descriptions.wheel, 'NELL', 'creak'); return; }
    if (s.drained) { say(s, 'The floor is dry. The wheel looks offensively pleased with itself.'); return; }
    s.drained = true; say(s, 'One turn. The stray water slips down the drain. The floorboards breathe again.', 'NELL', 'drain'); return;
  }
  if (target === 'rope') {
    if (!s.weight) { say(s, 'No counterweight. The rope has the unhelpful weight of the whole sea.', 'NELL', 'creak'); return; }
    if (!s.fringe || !s.drained) { say(s, !s.fringe ? 'I must mend the fringe before hoisting, or I will pull the whole sea apart.' : 'The floor water belongs in the basin. I need to turn the cleared drain wheel first.'); return; }
    s.hoisted = true; s.mode = 'win'; s.selected = null; s.sound = 'success'; return;
  }
  if (target === 'fringe' && s.fringe) { say(s, 'The last loose wave is tucked in. Not a drop escapes the fringe.'); return; }
  if (target === 'socket' && s.weight) { say(s, 'A perfect little moon. Now the rope can lift the sea, once the other faults are fixed.'); return; }
  say(s, descriptions[target] || 'An attic full of things that should not be my responsibility.');
}
export function useItem(s, item, target) {
  if (!s.inventory.includes(item) || s.mode !== 'playing') return;
  if (item === 'comb' && target === 'fringe') {
    if (s.fringe) { say(s, 'Already combed. No need to give the ocean a middle parting.'); return; }
    s.fringe = true; s.selected = null;
    say(s, 'Over, under, home. The loose wave tightens into the weave, and the dripping stops.', 'NELL', 'repair'); return;
  }
  if (item === 'comb' && target === 'wheel') {
    if (s.wheelClear) { say(s, 'The spokes are clear. I can put the comb away and turn the wheel.'); s.selected = null; return; }
    s.wheelClear = true; s.selected = null;
    say(s, 'The comb lifts a blue knot out of the spokes. The wheel is free — click it to turn.', 'NELL', 'repair'); return;
  }
  if (item === 'crescent' && target === 'socket') {
    if (s.weight) { say(s, 'One moon is quite enough for this pulley.'); return; }
    s.weight = true; s.selected = null;
    say(s, 'The cork moon settles into its socket. A creak, a balance. The hoist rope is ready.', 'NELL', 'creak'); return;
  }
  say(s, wrongItem(item, target));
}
export function advanceDialogue(s) {
  if (s.line < s.dialogue.length - 1) s.line++;
  else { s.dialogue = []; s.line = 0; }
}
