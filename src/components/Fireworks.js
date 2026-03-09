import React, { useEffect, useRef } from 'react';
import './Fireworks.css';

const COLORS = ['#c8a0d8', '#f2b8d0', '#a8d5a2', '#f7c948', '#dab8e8', '#9b6dbd', '#fff5c2', '#e8cff5'];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function hsl(h, s, l) {
  return `hsl(${h},${s}%,${l}%)`;
}

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = randomBetween(1.5, 5.5);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = randomBetween(0.012, 0.025);
    this.radius = randomBetween(2.5, 4.5);
    this.gravity = 0.06;
    // basketball hex shape chance
    this.shape = Math.random() < 0.15 ? 'circle-outline' : 'circle';
  }

  update() {
    this.vx *= 0.97;
    this.vy *= 0.97;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }

  draw(ctx) {
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;
    ctx.strokeStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    if (this.shape === 'circle-outline') {
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      ctx.fill();
    }
  }
}

class Burst {
  constructor(x, y) {
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.particles = Array.from({ length: randomBetween(30, 55) | 0 }, () =>
      new Particle(x, y, this.color)
    );
    // sparkle trail
    this.done = false;
  }

  update() {
    this.particles.forEach((p) => p.update());
    this.particles = this.particles.filter((p) => p.alpha > 0);
    if (this.particles.length === 0) this.done = true;
  }

  draw(ctx) {
    this.particles.forEach((p) => p.draw(ctx));
  }
}

export default function Fireworks({ active }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ bursts: [], raf: null, active: false });

  useEffect(() => {
    stateRef.current.active = active;
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();

    let lastBurst = 0;
    function loop(ts) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // spawn bursts periodically
      if (ts - lastBurst > randomBetween(500, 1100)) {
        lastBurst = ts;
        const x = randomBetween(canvas.width * 0.1, canvas.width * 0.9);
        const y = randomBetween(canvas.height * 0.1, canvas.height * 0.65);
        stateRef.current.bursts.push(new Burst(x, y));
      }

      stateRef.current.bursts.forEach((b) => { b.update(); b.draw(ctx); });
      stateRef.current.bursts = stateRef.current.bursts.filter((b) => !b.done);

      if (stateRef.current.active) {
        stateRef.current.raf = requestAnimationFrame(loop);
      }
    }

    stateRef.current.raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(stateRef.current.raf);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stateRef.current.bursts = [];
    };
  }, [active]);

  return <canvas ref={canvasRef} className="fireworks-canvas" />;
}
