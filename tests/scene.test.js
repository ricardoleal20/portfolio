import { expect, test } from 'bun:test';
import { Interaction, WIDTH, HEIGHT } from '../src/animation/interaction.ts';
import { duration, sphereAt, jointsAt, strikes, contactAt, headAt } from '../src/animation/scene.js';

const distance = ([x, y], [a, b]) => Math.hypot(x - a, y - b);
function advance(motion, seconds, frames = 60) {
  for (let i = 0; i < frames; i++) motion.step(seconds / frames);
}

test('the loop stays in bounds, has two contacts and joins with continuous velocity', () => {
  for (let frame = 0; frame < duration * 120; frame++) {
    const t = frame / 120;
    const { x, y, r } = sphereAt(t);
    expect(Math.min(x, y, WIDTH - x, HEIGHT - y)).toBeGreaterThan(r);
    expect(sphereAt(t + duration).x).toBeCloseTo(x, 6);
    expect(sphereAt(t + duration).y).toBeCloseTo(y, 6);
    const { root, elbow, wrist, paw } = jointsAt(t);
    expect(distance(root, elbow)).toBeCloseTo(Math.hypot(118, 14));
    expect(distance(elbow, wrist)).toBeCloseTo(Math.hypot(111, 97));
    expect(distance(wrist, paw)).toBeCloseTo(Math.hypot(43, 42));
  }
  expect(strikes).toHaveLength(2);
  for (const t of strikes) {
    const { x, y, r } = sphereAt(t);
    expect(Math.abs(distance([x, y], jointsAt(t).paw) - (r + 49.5))).toBeLessThan(0.1);
    expect(sphereAt(t - 0.002).x).toBeLessThan(x);
    expect(sphereAt(t + 0.002).x).toBeLessThan(x);
  }
  const eps = 0.00001;
  for (const key of ['x', 'y']) {
    const center = sphereAt(0)[key];
    const incoming = (center - sphereAt(duration - eps)[key]) / eps;
    const outgoing = (sphereAt(eps)[key] - center) / eps;
    expect(Math.abs(incoming - outgoing)).toBeLessThan(0.1);
  }
});

test('a touch that lasts less than one frame attracts dust, then releases it', () => {
  const m = new Interaction();
  m.press({ x: 130, y: 910 }, false);
  m.release();
  advance(m, 0.3);
  expect(m.input.force).toBeGreaterThan(0.8);
  expect(m.input.attention).toBeGreaterThan(0.8);
  expect(m.input.burst).not.toBeNull();
  advance(m, 1.3);
  expect(m.input.burst).toBeNull();
  expect(m.input.force).toBeLessThan(0.01);
});

test('a stroke closes her eyes and returns attention to the orbit', () => {
  const m = new Interaction();
  m.press({ x: 590, y: 202 }, false);
  m.release();
  advance(m, 0.2);
  expect(m.input.pet).toBe(1);
  expect(m.input.burst).toBeNull();
  advance(m, 0.9);
  expect(m.input.pet).toBe(0);
  expect(m.input.attention).toBeLessThan(0.01);
  expect(headAt(0, { x: 1000, y: 40 }, 1)[0]).toBeGreaterThan(headAt(0, { x: 230, y: 830 }, 1)[0]);
});

test('drag and release meets the moving paw at every phase, including wrapping the loop', () => {
  for (let i = 0; i < 60; i++) {
    const m = new Interaction();
    m.time = i / 10;
    m.press(m.ball, true);
    m.move({ x: 930, y: 890 });
    advance(m, 0.1);
    expect(m.ball.x).toBe(930);
    expect(m.ball.y).toBe(890);
    m.release();
    advance(m, 0.46, 46);
    const [x, y] = contactAt(m.time, m.input.swat);
    expect(m.ball.x).toBeCloseTo(x, 4);
    expect(m.ball.y).toBeCloseTo(y, 4);
    advance(m, 0.1);
    expect(m.input.burst.age).toBeCloseTo(0.1);
    advance(m, 1);
    expect(m.input.toy).toBeNull();
    expect(m.ball).toEqual(sphereAt(m.time));
  }
});

test('keyboard throws, off-canvas dragging and cancellation recover', () => {
  const m = new Interaction();
  m.play();
  advance(m, 0.4);
  expect(m.input.swat).toBeGreaterThan(0);
  m.press(m.ball, true);
  m.move({ x: -50, y: 1300 });
  expect(m.ball.x).toBeGreaterThan(m.ball.r);
  expect(m.ball.y).toBeLessThan(HEIGHT - m.ball.r);
  m.cancel();
  expect(m.ball).toEqual(sphereAt(m.time));
  expect(m.input.toy).toBeNull();
});
