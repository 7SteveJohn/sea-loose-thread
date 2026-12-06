import { targets, contains } from './hotspots.js';

export function bindInput(canvas, getState, act, view) {
  function point(event) {
    const box = canvas.getBoundingClientRect();
    return [(event.clientX - box.left) * 1280 / box.width, (event.clientY - box.top) * 720 / box.height];
  }
  canvas.addEventListener('pointermove', event => {
    const [x, y] = point(event);
    view.hover = targets(getState()).find(h => contains(h, x, y)) || null;
    view.pointer = [x, y]; canvas.style.cursor = view.hover ? 'pointer' : 'default';
  });
  canvas.addEventListener('pointerleave', () => { view.hover = null; });
  canvas.addEventListener('pointerdown', event => {
    event.preventDefault(); canvas.focus(); view.keyboard = false;
    const [x, y] = point(event), target = targets(getState()).find(h => contains(h, x, y));
    if (target) act(target.id, target.y >= 630 ? 'inventory' : 'room');
    else act('clear');
  });
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (['Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' ', 'Escape', 'r', 'R', 'm', 'M'].includes(event.key)) event.preventDefault();
    const list = targets(getState());
    if (event.key === 'Tab' || event.key.startsWith('Arrow')) {
      const backwards = event.shiftKey || event.key === 'ArrowLeft' || event.key === 'ArrowUp';
      const current = view.keyboard && view.hover ? list.findIndex(h => h.id === view.hover.id && h.y === view.hover.y) : -1;
      view.focus = current < 0 ? (backwards ? list.length - 1 : 0) : (current + (backwards ? -1 : 1) + list.length) % list.length;
      view.keyboard = true; view.hover = list[view.focus]; return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      const target = view.keyboard ? list.find(h => h.id === view.hover?.id && h.y === view.hover?.y) : list[0];
      if (target) {
        act(target.id, target.y >= 630 ? 'inventory' : 'room');
        if (view.keyboard) {
          const updated = targets(getState());
          view.hover = updated.find(h => h.id === target.id) || updated[0];
          view.focus = updated.indexOf(view.hover);
        }
      }
    }
    if (event.key === 'Escape') act('clear');
    if (event.key.toLowerCase() === 'r') act('restart');
    if (event.key.toLowerCase() === 'm') act('mute');
  });
}
