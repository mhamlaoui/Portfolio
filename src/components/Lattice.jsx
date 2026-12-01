import { useEffect, useRef } from 'react';

// Background: points of a hexagonal 2D lattice, each nudged by a small moving
// "error" term — a visual nod to the lattice problems behind ML-KEM.
export default function Lattice() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const SPACING = 64;
    let w = 0, h = 0, dpr = 1, pts = [], raf = 0, resizeTimer = 0;

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      const s = SPACING * dpr;
      pts = [];
      for (let j = -1; j * s * 0.866 < h + s; j++) {
        for (let i = -2; i * s < w + s; i++) {
          pts.push({ x: i * s + (j % 2 ? s / 2 : 0), y: j * s * 0.866, p: Math.random() * Math.PI * 2, a: 0.15 + Math.random() * 0.6 });
        }
      }
    }

    function draw(time) {
      const rgb = getComputedStyle(root).getPropertyValue('--lattice-dot').trim() || '122,162,247';
      const s = SPACING * dpr;
      const amp = 6 * dpr;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = dpr;
      const pos = pts.map(p => ({
        x: p.x + Math.cos(time / 2600 + p.p) * amp,
        y: p.y + Math.sin(time / 3100 + p.p) * amp,
        a: p.a
      }));
      for (let i = 0; i < pos.length; i++) {
        const p = pos[i];
        for (let k = i + 1; k < Math.min(i + 60, pos.length); k++) {
          const q = pos[k];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < s * 1.15) {
            ctx.strokeStyle = `rgba(${rgb},${0.07 * (1 - d / (s * 1.15)) + 0.02})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${rgb},${p.a * 0.45})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.4 * dpr, 0, Math.PI * 2); ctx.fill();
      }
    }

    const loop = time => { draw(time); raf = requestAnimationFrame(loop); };
    function start() {
      cancelAnimationFrame(raf);
      build();
      if (reduce.matches || document.hidden) draw(0);
      else raf = requestAnimationFrame(loop);
    }
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(start, 150); };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const themeObserver = new MutationObserver(() => { if (reduce.matches) draw(0); });

    start();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    reduce.addEventListener('change', start);
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', start);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas id="lattice" ref={ref} aria-hidden="true" />;
}
