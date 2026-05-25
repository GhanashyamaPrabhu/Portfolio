import { useEffect, useRef } from 'react';
import './ParticleBackground.css';

const PARTICLE_COUNT = 72;
const MAX_DIST       = 140;
const COLORS         = ['#00d4ff', '#7c3aed', '#a78bfa', '#38bdf8', '#ffffff'];

function rand(min, max) { return Math.random() * (max - min) + min; }

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let raf;
    let mouse = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMouseMove);

    // Build particles
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:    rand(0, canvas.width),
      y:    rand(0, canvas.height),
      vx:   rand(-0.28, 0.28),
      vy:   rand(-0.28, 0.28),
      r:    rand(1.2, 2.4),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: rand(0.4, 0.9),
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Move particles
      particles.forEach(p => {
        // Gentle mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          p.x += (dx / d) * 0.6;
          p.y += (dy / d) * 0.6;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0)             { p.x = canvas.width;  }
        if (p.x > canvas.width)  { p.x = 0; }
        if (p.y < 0)             { p.y = canvas.height; }
        if (p.y > canvas.height) { p.y = 0; }
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a  = particles[i];
          const b  = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d  = Math.sqrt(dx * dx + dy * dy);

          if (d < MAX_DIST) {
            const opacity = (1 - d / MAX_DIST) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
            ctx.lineWidth   = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw dots
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}
