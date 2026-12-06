import { createState, start, restart, tick, interact, selectItem, advanceDialogue } from './logic.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { createAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState(new URLSearchParams(location.search).get('shot'));
const audio = createAudio();
const view = { hover: null, pointer: null, keyboard: false, focus: -1, muted: false, water: state.drained ? 0 : 1, hoist: state.mode === 'win' ? 1 : 0 };
let last = performance.now(), elapsed = 0, nextDrip = 1.9;
function announce() {
  document.getElementById('announcement').textContent = state.mode === 'win' ? 'Every wave, back home. Press R to replay.' : state.mode === 'fail' ? 'The attic flooded. Press R to replay.' : `${state.speaker}: ${state.dialogue[state.line] || ''}`;
}
function act(id, source) {
  audio.unlock();
  // A screenshot freezes time, but its scene can still be played normally.
  if (state.shot) state.shot = '';
  state.sound = null;
  if (id === 'mute') { view.muted = audio.toggle(); return; }
  if (id === 'restart' || id === 'replay') {
    restart(state); view.water = 1; view.hoist = 0; view.focus = -1; view.hover = null;
  } else if (id === 'begin') start(state);
  else if (id === 'clear') { state.selected = null; state.dialogue = []; }
  else if (id === 'next') advanceDialogue(state);
  else if (source === 'inventory') selectItem(state, id);
  else interact(state, id);
  if (state.sound) { audio.play(state.sound); state.sound = null; }
  announce();
}
bindInput(canvas, () => state, act, view);
function frame(now) {
  const dt = Math.max(0, (now - last) / 1000); last = now;
  tick(state, dt);
  if (!state.shot) elapsed += Math.min(dt, .1);
  const visualStep = Math.min(dt, .08);
  view.water += ((state.drained ? 0 : 1) - view.water) * Math.min(1, visualStep * 3);
  if (state.mode === 'win' && !state.shot) view.hoist = Math.min(1, view.hoist + visualStep / 2.1);
  if (state.mode === 'playing' && !state.fringe && elapsed > nextDrip) {
    audio.play('drip'); nextDrip = elapsed + 1.9;
  }
  if (state.sound) { audio.play(state.sound); state.sound = null; announce(); }
  render(ctx, state, view, state.shot ? 2.75 : elapsed);
  requestAnimationFrame(frame);
}
announce(); requestAnimationFrame(frame);
