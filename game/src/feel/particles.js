// Splashes, foam, sparks, dawn motes, candle smoke, harbour drips.
// One pool, hard cap, every particle dies on schedule.

const pool = [];
const MAX_PARTICLES = 900;

function spawn(p) {
  if (pool.length >= MAX_PARTICLES) pool.splice(0, pool.length - MAX_PARTICLES + 1);
  pool.push(p);
}

export function splashBurst(x, y, count) {
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.7;
    const sp = 1.2 + Math.random() * 4.6;
    spawn({ kind: "drop", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      g: 0.16, life: 46 + Math.random() * 40, age: 0,
      r: 1 + Math.random() * 2.6, hue: 190 + Math.random() * 30 });
  }
}

export function foamRing(x, y) {
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    spawn({ kind: "foam", x, y, vx: Math.cos(a) * (0.7 + Math.random()),
      vy: Math.sin(a) * 0.22, g: 0, life: 70 + Math.random() * 50, age: 0,
      r: 2 + Math.random() * 4, hue: 180 });
  }
}

export function sparkBurst(x, y, count) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 0.8 + Math.random() * 3;
    spawn({ kind: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1,
      g: 0.09, life: 26 + Math.random() * 26, age: 0, r: 1.4, hue: 42 });
  }
}

export function dawnSparkles(x, y, count) {
  for (let i = 0; i < count; i++) {
    spawn({ kind: "mote", x: x + (Math.random() - 0.5) * 260,
      y: y + (Math.random() - 0.5) * 340,
      vx: -0.4 - Math.random() * 0.9, vy: -0.15 - Math.random() * 0.5,
      g: -0.002, life: 130 + Math.random() * 160, age: 0,
      r: 1 + Math.random() * 2.2, hue: 46 });
  }
}

export function dripTrail(x, y, count) {
  for (let i = 0; i < count; i++) {
    spawn({ kind: "drop", x: x + (Math.random() - 0.5) * 60, y,
      vx: 0, vy: 0.6 + Math.random(), g: 0.12,
      life: 60, age: -i * 3, r: 1.3, hue: 200 });
  }
}

export function candleSmoke(x, y) {
  spawn({ kind: "smoke", x, y, vx: 0.12, vy: -0.55, g: -0.004,
    life: 110, age: 0, r: 3 + Math.random() * 3, hue: 0 });
}

export function ambientDrip(width, waterY) {
  spawn({ kind: "drop", x: Math.random() * width, y: 40 + Math.random() * 120,
    vx: 0, vy: 1, g: 0.14, life: 90, age: 0, r: 1.2, hue: 205, floorY: waterY });
}

export function updateParticles() {
  for (let i = pool.length - 1; i >= 0; i--) {
    const p = pool[i];
    p.age += 1;
    if (p.age < 0) continue;
    p.x += p.vx; p.y += p.vy; p.vy += p.g;
    if (p.floorY && p.y > p.floorY) p.age = p.life;
    if (p.age >= p.life) pool.splice(i, 1);
  }
}

export function drawParticles(ctx) {
  for (const p of pool) {
    if (p.age < 0) continue;
    const fade = 1 - p.age / p.life;
    if (p.kind === "drop") {
      ctx.fillStyle = `hsla(${p.hue},80%,82%,${0.75 * fade})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    } else if (p.kind === "foam") {
      ctx.strokeStyle = `hsla(185,60%,88%,${0.55 * fade})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * (1 + p.age / 40), p.r * 0.36, 0, 0, 7); ctx.stroke();
    } else if (p.kind === "spark" || p.kind === "mote") {
      ctx.fillStyle = `hsla(${p.hue},95%,72%,${0.9 * fade})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    } else if (p.kind === "smoke") {
      ctx.fillStyle = `rgba(180,190,195,${0.10 * fade})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r + p.age / 9, 0, 7); ctx.fill();
    }
  }
}

export function particleCount() { return pool.length; }
