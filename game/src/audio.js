// Small synthesized gestures; sound starts only after a player gesture.
export function createAudio() {
  let context, muted = false;
  function unlock() {
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) context = new AudioContext();
    }
    if (context?.state === 'suspended') context.resume().catch(() => {});
  }
  function tone(hz, duration, offset = 0, type = 'sine', gain = .045, end = hz) {
    if (!context || muted) return;
    const at = context.currentTime + offset;
    const oscillator = context.createOscillator(), envelope = context.createGain();
    oscillator.type = type; oscillator.frequency.setValueAtTime(hz, at);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, end), at + duration);
    envelope.gain.setValueAtTime(.001, at);
    envelope.gain.exponentialRampToValueAtTime(gain, at + .012);
    envelope.gain.exponentialRampToValueAtTime(.001, at + duration);
    oscillator.connect(envelope); envelope.connect(context.destination);
    oscillator.start(at); oscillator.stop(at + duration + .02);
  }
  function play(name) {
    if (name === 'drip') tone(850, .12, 0, 'sine', .018, 330);
    if (name === 'chime' || name === 'pickup') { tone(523, .2); tone(784, .25, .07); }
    if (name === 'repair') [523, 659, 1046].forEach((v, i) => tone(v, .38, i * .09));
    if (name === 'creak') { tone(110, .35, 0, 'triangle', .035, 63); tone(127, .22, .1, 'sawtooth', .009, 80); }
    if (name === 'drain') [180, 145, 108].forEach((v, i) => tone(v, .3, i * .14, 'sine', .035, v / 2));
    if (name === 'success') [262, 330, 392, 523, 659, 784, 1047].forEach((v, i) => tone(v, .65, i * .12, 'triangle', .035));
  }
  return { unlock, play, toggle() { muted = !muted; return muted; }, get muted() { return muted; } };
}
