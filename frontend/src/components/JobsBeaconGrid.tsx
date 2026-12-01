import { useEffect, useRef } from 'react';

interface SignalBeam {
  horizontal: boolean;
  track: number;
  pos: number;
  speed: number;
  length: number;
  isCoral: boolean;
}

interface BeaconNode {
  col: number;
  row: number;
  age: number;
  maxAge: number;
  isCoral: boolean;
}

export default function JobsBeaconGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gridSize = 56;
    let width = 0;
    let height = 0;
    let animId = 0;
    const mouse = { x: -1000, y: -1000, active: false };

    const beams: SignalBeam[] = [];
    const beacons: BeaconNode[] = [];

    const isDarkTheme = () => document.documentElement.classList.contains('dark');

    const spawnBeam = (): SignalBeam => {
      const cols = Math.max(2, Math.floor(width / gridSize));
      const rows = Math.max(2, Math.floor(height / gridSize));
      const horizontal = Math.random() > 0.45;
      const track = horizontal
        ? Math.floor(Math.random() * rows) * gridSize
        : Math.floor(Math.random() * cols) * gridSize;
      const speed = (Math.random() * 1.4 + 1.1) * (Math.random() > 0.25 ? 1 : -1);
      const length = Math.random() * 90 + 70;
      const pos = speed > 0 ? -length : (horizontal ? width : height) + length;
      return {
        horizontal,
        track,
        pos,
        speed,
        length,
        isCoral: Math.random() > 0.28,
      };
    };

    const spawnBeacon = (): BeaconNode => {
      const cols = Math.max(2, Math.floor(width / gridSize));
      const rows = Math.max(2, Math.floor(height / gridSize));
      return {
        col: Math.floor(Math.random() * (cols - 1)) + 1,
        row: Math.floor(Math.random() * (rows - 1)) + 1,
        age: 0,
        maxAge: Math.floor(Math.random() * 70 + 80),
        isCoral: Math.random() > 0.3,
      };
    };

    const updateSize = () => {
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || 560;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      if (beams.length === 0) {
        for (let i = 0; i < 6; i++) {
          const b = spawnBeam();
          b.pos = Math.random() * (b.horizontal ? width : height);
          beams.push(b);
        }
      }
      if (beacons.length === 0) {
        for (let i = 0; i < 5; i++) {
          const n = spawnBeacon();
          n.age = Math.floor(Math.random() * n.maxAge);
          beacons.push(n);
        }
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(parent);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    parent.addEventListener('mousemove', handleMouseMove);
    parent.addEventListener('mouseleave', handleMouseLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = isDarkTheme();

      // 1. Subtle peripheral ambient glow (never muddy behind center cards)
      const edgeGlow = ctx.createRadialGradient(
        width * 0.85,
        height * 0.15,
        10,
        width * 0.85,
        height * 0.15,
        Math.max(width * 0.45, 320)
      );
      edgeGlow.addColorStop(0, isDark ? 'rgba(253, 74, 50, 0.08)' : 'rgba(253, 74, 50, 0.045)');
      edgeGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = edgeGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Crisp hairline coordinate grid
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(15, 23, 42, 0.045)';
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 3. Traveling luminous signal streaks along grid tracks
      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        if (!prefersReducedMotion) {
          b.pos += b.speed;
        }
        const limit = b.horizontal ? width : height;
        if ((b.speed > 0 && b.pos - b.length > limit) || (b.speed < 0 && b.pos + b.length < 0)) {
          beams[i] = spawnBeam();
          continue;
        }

        const x1 = b.horizontal ? b.pos : b.track;
        const y1 = b.horizontal ? b.track : b.pos;
        const dir = b.speed >= 0 ? -1 : 1;
        const x2 = b.horizontal ? b.pos + dir * b.length : b.track;
        const y2 = b.horizontal ? b.track : b.pos + dir * b.length;

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        const rgb = b.isCoral ? '253, 74, 50' : '245, 158, 11';
        grad.addColorStop(0, `rgba(${rgb}, ${isDark ? 0.65 : 0.45})`);
        grad.addColorStop(0.35, `rgba(${rgb}, ${isDark ? 0.24 : 0.16})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Crisp leading spark dot
        ctx.beginPath();
        ctx.arc(x1, y1, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${isDark ? 0.85 : 0.65})`;
        ctx.fill();
      }

      // 4. Pulsing live-opportunity beacons on grid intersections
      for (let i = 0; i < beacons.length; i++) {
        const n = beacons[i];
        if (!prefersReducedMotion) {
          n.age += 1;
        }
        if (n.age >= n.maxAge) {
          beacons[i] = spawnBeacon();
          continue;
        }
        const progress = n.age / n.maxAge;
        const fade = Math.sin(progress * Math.PI);
        const bx = n.col * gridSize;
        const by = n.row * gridSize;
        const rgb = n.isCoral ? '253, 74, 50' : '245, 158, 11';

        ctx.beginPath();
        ctx.arc(bx, by, 3 + progress * 14, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${fade * (isDark ? 0.35 : 0.25)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${fade * (isDark ? 0.85 : 0.65)})`;
        ctx.fill();
      }

      // 5. Subtle cursor proximity intersection highlight
      if (mouse.active) {
        const nearestCol = Math.round(mouse.x / gridSize);
        const nearestRow = Math.round(mouse.y / gridSize);
        const nx = nearestCol * gridSize;
        const ny = nearestRow * gridSize;
        const dist = Math.hypot(mouse.x - nx, mouse.y - ny);
        if (dist < gridSize * 0.9) {
          const alpha = (1 - dist / (gridSize * 0.9)) * (isDark ? 0.45 : 0.3);
          ctx.beginPath();
          ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 74, 50, ${alpha})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
