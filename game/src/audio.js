// WORD FORGE sounds: tiny WebAudio blips generated in code — no audio files, no
// network. The context is created on the first user gesture only, so a silent
// screenshot run never touches audio.
let context = null;

function audio() {
  if (context) return context;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
    return context;
  } catch {
    return null;
  }
}

function blip(freq, seconds, type = 'sine', gainValue = 0.08) {
  const ctx = audio();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + seconds);
  } catch {
    // Sound is decoration: a failure here must never break the game.
  }
}

export function playPick() { blip(660, 0.08, 'triangle'); }
export function playWrong() { blip(140, 0.25, 'sawtooth', 0.06); }
export function playForge() { blip(523, 0.12, 'sine'); setTimeout(() => blip(784, 0.18, 'sine'), 90); }
export function playWin() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => blip(f, 0.22, 'sine'), i * 110)); }
export function playLose() { [392, 330, 262].forEach((f, i) => setTimeout(() => blip(f, 0.25, 'triangle'), i * 130)); }
