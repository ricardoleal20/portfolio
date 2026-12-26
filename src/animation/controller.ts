import { createScene } from './scene.js';
import { Interaction, WIDTH, HEIGHT } from './interaction';

export function mountScene(field: HTMLDivElement) {
  const canvas = field.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  const handle = field.querySelector<HTMLElement>('.orb-hit')!;
  if (!ctx || !window.Path2D) return;

  const coarse = matchMedia('(pointer: coarse)').matches;
  const scene = createScene(coarse ? 820 : 1400);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = new Interaction();
  const art = new Map<boolean, HTMLImageElement>();
  const listeners = new AbortController();
  const { signal } = listeners;
  let image: HTMLImageElement | undefined;
  let dark = false;
  let visible = false;
  let frame = 0;
  let last = performance.now();
  let active: number | null = null;

  function draw() {
    if (!ctx || !image) return;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    scene.paint(ctx, motion.time, image, dark, motion.input);
    const ball = motion.ball;
    handle.style.left = (100 * ball.x) / WIDTH + '%';
    handle.style.top = (100 * ball.y) / HEIGHT + '%';
    handle.hidden = ball.back;
  }

  function resize() {
    if (!ctx) return;
    const width = Math.max(1, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)));
    canvas.width = width;
    canvas.height = Math.round((width * HEIGHT) / WIDTH);
    ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    draw();
  }

  function tick(now: number) {
    const elapsed = now - last;
    if (elapsed >= 1000 / (coarse ? 30 : 60) - 0.8) {
      last = now;
      // Advance the same clock even after a hidden tab, a scroll or a theme change.
      // Only skip drawing frames that cannot be seen.
      motion.step((elapsed / 1000) * (reduce.matches ? 0.35 : 1));
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function refresh() {
    if (visible && !document.hidden && image) {
      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function setArt(isDark: boolean, url: string) {
    dark = isDark;
    image = undefined;
    field.classList.remove('is-ready');
    refresh();
    function show(img: HTMLImageElement) {
      if (signal.aborted || isDark !== dark) return;
      image = img;
      try {
        draw();
      } catch (error) {
        image = undefined;
        console.warn('Using the static engraving.', error);
        return;
      }
      field.classList.add('is-ready');
      refresh();
    }
    const cached = art.get(dark);
    if (cached) {
      if (cached.complete && cached.naturalWidth) show(cached);
      return;
    }
    const img = new Image();
    art.set(dark, img);
    img.onload = () => show(img);
    img.onerror = () => art.delete(isDark);
    img.src = url;
  }

  function point(event: PointerEvent) {
    const b = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - b.left) * WIDTH) / b.width,
      y: ((event.clientY - b.top) * HEIGHT) / b.height,
    };
  }

  function cancel() {
    if (active !== null && field.hasPointerCapture(active)) field.releasePointerCapture(active);
    active = null;
    motion.cancel();
  }

  field.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || e.button !== 0 || active !== null) return;
      if (e.target !== canvas && e.target !== handle) return;
      active = e.pointerId;
      field.setPointerCapture(active);
      motion.press(point(e), e.target === handle);
    },
    { signal },
  );
  field.addEventListener(
    'pointermove',
    (e) => {
      if (!e.isPrimary) return;
      if (active === e.pointerId || (active === null && e.pointerType === 'mouse')) motion.move(point(e));
    },
    { signal },
  );
  field.addEventListener(
    'pointerup',
    (e) => {
      if (active !== e.pointerId) return;
      active = null;
      motion.release();
    },
    { signal },
  );
  field.addEventListener(
    'pointerleave',
    (e) => {
      if (e.pointerType === 'mouse') motion.leave();
    },
    { signal },
  );
  for (const event of ['pointercancel', 'lostpointercapture'] as const) {
    field.addEventListener(
      event,
      (e) => {
        if (active === e.pointerId) cancel();
      },
      { signal },
    );
  }
  window.addEventListener(
    'blur',
    () => {
      if (active !== null) cancel();
      else motion.leave();
    },
    { signal },
  );
  document.addEventListener('visibilitychange', refresh, { signal });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  viewport.observe(canvas);
  resize();
  refresh();

  return {
    setArt,
    toss() {
      motion.play();
    },
    destroy() {
      listeners.abort();
      cancelAnimationFrame(frame);
      size.disconnect();
      viewport.disconnect();
      for (const img of art.values()) img.onload = img.onerror = null;
    },
  };
}
