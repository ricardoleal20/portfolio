import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export const InteractiveParticleSim: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [temperature, setTemperature] = useState(1.2);
  const [particleCount, setParticleCount] = useState(compact ? 45 : 70);
  const [interactionMode, setInteractionMode] = useState<'attract' | 'repel' | 'none'>('attract');
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  const initParticles = (width: number, height: number, count: number) => {
    const list: Particle[] = [];
    const colors = ['#89AACC', '#4E85BF', '#B0D0FF', '#6B9FD8', '#E2ECF8'];
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * (width - 40) + 20,
        y: Math.random() * (height - 40) + 20,
        vx: (Math.random() - 0.5) * 1.8 * temperature,
        vy: (Math.random() - 0.5) * 1.8 * temperature,
        radius: Math.random() * 2.5 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    particlesRef.current = list;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initParticles(rect.width, rect.height, particleCount);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 24;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const particles = particlesRef.current;
      const maxDistance = 75;

      // Draw Lennard-Jones interaction bonds
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particles[i].x;
          const dy = particles[j].y - particles[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.45;
            ctx.strokeStyle = `rgba(137, 170, 204, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isRunning) {
          // Mouse interaction (Lennard-Jones style external potential)
          if (mouseRef.current.active) {
            const mdx = mouseRef.current.x - p.x;
            const mdy = mouseRef.current.y - p.y;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mDist < 160 && mDist > 5) {
              const force = (160 - mDist) / 160;
              const dir = interactionMode === 'attract' ? 1 : interactionMode === 'repel' ? -1 : 0;
              p.vx += (mdx / mDist) * force * 0.4 * dir;
              p.vy += (mdy / mDist) * force * 0.4 * dir;
            }
          }

          // Damping to prevent divergence
          p.vx *= 0.992;
          p.vy *= 0.992;

          p.x += p.vx;
          p.y += p.vy;

          // Boundary bouncing
          if (p.x - p.radius < 0) {
            p.x = p.radius;
            p.vx = -p.vx * 0.85;
          } else if (p.x + p.radius > width) {
            p.x = width - p.radius;
            p.vx = -p.vx * 0.85;
          }
          if (p.y - p.radius < 0) {
            p.y = p.radius;
            p.vy = -p.vy * 0.85;
          } else if (p.y + p.radius > height) {
            p.y = height - p.radius;
            p.vy = -p.vy * 0.85;
          }
        }

        // Particle halo
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.8);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Particle core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isRunning, temperature, particleCount, interactionMode]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    mouseRef.current.active = false;
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    initParticles(rect.width, rect.height, particleCount);
  };

  return (
    <div className="relative w-full h-full min-h-[300px] flex flex-col justify-between overflow-hidden rounded-2xl bg-surface/80 border border-stroke">
      {/* Top HUD */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-wider text-muted uppercase">
            MD L-J Potential · {particleCount} Atoms
          </span>
        </div>
        <div className="pointer-events-auto flex items-center gap-1.5 bg-black/50 backdrop-blur-md rounded-full px-2.5 py-1 border border-white/5">
          <button
            onClick={() => setInteractionMode((m) => (m === 'attract' ? 'repel' : m === 'repel' ? 'none' : 'attract'))}
            className="text-[10px] text-text-primary uppercase tracking-wider hover:text-white transition-colors"
            title="Toggle cursor force"
          >
            Force: {interactionMode}
          </button>
        </div>
      </div>

      {/* Main Simulation Canvas */}
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full h-full cursor-crosshair touch-none"
      />

      {/* Bottom Controls */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-auto bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/10">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="text-muted hover:text-text-primary transition-colors p-1"
            aria-label={isRunning ? 'Pause simulation' : 'Play simulation'}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={handleReset}
            className="text-muted hover:text-text-primary transition-colors p-1"
            aria-label="Reset simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-muted font-mono">
          <span>T: {temperature.toFixed(1)}k</span>
          <input
            type="range"
            min="0.3"
            max="3.0"
            step="0.1"
            value={temperature}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setTemperature(val);
              particlesRef.current.forEach((p) => {
                p.vx = (Math.random() - 0.5) * 2 * val;
                p.vy = (Math.random() - 0.5) * 2 * val;
              });
            }}
            className="w-16 accent-[#4E85BF] h-1 rounded bg-stroke cursor-pointer"
          />
        </div>

        <div className="text-[10px] text-muted flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#89AACC]" />
          <span className="hidden sm:inline">Drag to interact</span>
        </div>
      </div>
    </div>
  );
};
