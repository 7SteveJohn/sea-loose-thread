// The mackerel remembers the room, rather than reciting a fixed walkthrough.
export function fishConversation(s) {
  const lines = ["Please hurry. I'm becoming breakfast-shaped."];
  if (!s.fringe) lines.push('That bright thread is a runaway wave. A pearl-toothed comb could coax it home.');
  else lines.push('My tail is no longer falling out of the Atlantic. Excellent combing.');
  if (!s.wheelClear) lines.push('The drain wheel has swallowed a knot. Pick its spokes clean with that comb.');
  else if (!s.drained) lines.push('The spokes are clear. Turn the brass wheel before my teacup floats away.');
  else lines.push('A dry floor! I would applaud, but my hands are mostly fish.');
  if (!s.weight) lines.push('The pulley wants a little moon. There is a cork crescent on the windowsill.');
  else if (!s.hoisted) lines.push('The moon fits. Seal the fringe, drain the floor, then pull the hanging rope.');
  return lines;
}

export const descriptions = {
  fringe: 'A wave has snagged on a nail. One loose, luminous thread is leaking an entire sea.',
  wheel: 'Brass drain wheel. Its wide handle refuses to turn: blue thread is tangled in the spokes.',
  socket: 'A wooden pulley with worn brass trim. Its counterweight socket is exactly crescent-shaped.',
  rope: 'The hoist rope. The plaque says: SEAL • DRAIN • LIFT. Sensible advice from a piece of wood.',
  nell: 'Twelve minutes until sunrise. Master said to air the sea. He did not say to unravel it.',
  comb: 'A pearl-toothed comb on the workbench. For parting tides, not hair. Into my pocket it goes.',
  crescent: 'A cork crescent on the windowsill. Light as a moonbeam, but heavier than a missing moon.',
  twine: 'A knot of twine from the drawer. It has the confident air of something already tied.',
  thimble: 'A brass thimble. Small enough for my finger; much too small for an emergency ocean.',
  lavender: 'Dried lavender by the teacup. For calming nerves. The fish appears immune.'
};

export function wrongItem(item, target) {
  const replies = {
    twine: 'Adding another knot would be an ambitious misunderstanding of the problem.',
    thimble: 'I could bail out the sea with this. I would finish next Thursday.',
    lavender: 'The sea smells lovely now. It is still catastrophically on the floor.',
    comb: target === 'fish' ? 'He says his parting is already immaculate.' : 'The comb prefers tangles. This seems to be a different species of trouble.',
    crescent: target === 'fish' ? 'He has requested toast, not a cork moon.' : 'A cork moon cannot mend that. It is rather specialised in being a moon.'
  };
  return replies[item] || 'That seems unlikely, even by attic standards.';
}
