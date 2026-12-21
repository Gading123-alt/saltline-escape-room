// All sound is synthesised live: brass, wood, chain, bell, water.
// Nothing loads, nothing loops from a file. Audio starts on first click
// (browser rule) and every action answers at once.

let ac = null;
let master = null;

export function wakeAudio() {
  if (ac) { if (ac.state === "suspended") ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ac = new AC();
  master = ac.createGain();
  master.gain.value = 0.5;
  master.connect(ac.destination);
}

function tone(freq, dur, type, gain, slideTo) {
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type || "sine";
  o.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
  g.gain.setValueAtTime(gain || 0.2, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g); g.connect(master);
  o.start(); o.stop(ac.currentTime + dur + 0.02);
}

function noiseBurst(dur, filterFreq, gain, type) {
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = type || "lowpass";
  f.frequency.value = filterFreq;
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(f); f.connect(g); g.connect(master);
  src.start();
}

export function clickWood() { noiseBurst(0.07, 900, 0.25); tone(180, 0.08, "triangle", 0.12, 120); }
export function clickBrass() { tone(1320, 0.09, "square", 0.05); noiseBurst(0.04, 4200, 0.1, "highpass"); }
export function pickupChime() { tone(880, 0.16, "sine", 0.16); setTimeout(() => tone(1318, 0.22, "sine", 0.14), 70); }
export function softChime() { tone(1046, 0.5, "sine", 0.12); tone(1568, 0.6, "sine", 0.07); }
export function wrongBuzz() { tone(140, 0.28, "sawtooth", 0.1, 110); tone(147, 0.28, "sawtooth", 0.08, 116); }

export function clunkLock() {
  noiseBurst(0.16, 500, 0.5);
  tone(82, 0.34, "sine", 0.5, 52);
  setTimeout(() => { noiseBurst(0.1, 2400, 0.22, "bandpass"); tone(196, 0.2, "triangle", 0.2, 130); }, 90);
}

export function chainRattle() {
  for (let i = 0; i < 7; i++) {
    setTimeout(() => noiseBurst(0.05, 3200 + Math.random() * 1800, 0.13, "highpass"), i * 55);
  }
}

export function ratchetTurn() {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => { clickBrass(); tone(240 + i * 14, 0.07, "triangle", 0.08); }, i * 95);
  }
}

export function dialClick(index) {
  tone(620 + index * 170, 0.07, "square", 0.06);
  noiseBurst(0.03, 5000, 0.08, "highpass");
}

export function waterRush() {
  noiseBurst(1.6, 700, 0.4);
  noiseBurst(2.2, 380, 0.3);
  for (let i = 0; i < 9; i++) {
    setTimeout(() => tone(300 + Math.random() * 500, 0.3, "sine", 0.05, 140), 150 + i * 170);
  }
}

export function bellToll(times) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      tone(392, 1.8, "sine", 0.3);
      tone(587, 1.3, "sine", 0.14);
      tone(784, 0.9, "sine", 0.08);
      noiseBurst(0.06, 2600, 0.1, "bandpass");
    }, i * 720);
  }
}

export function dawnChord() {
  [261.6, 329.6, 392, 523.3, 659.3].forEach((f, i) => {
    setTimeout(() => tone(f, 2.6, "triangle", 0.16), i * 160);
  });
}

export function dripPlink() {
  tone(1500 + Math.random() * 700, 0.14, "sine", 0.045, 700);
}

export function audioReady() { return !!ac; }
