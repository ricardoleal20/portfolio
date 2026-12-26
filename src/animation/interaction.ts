import { contactAt, duration, sphereAt } from './scene.js';

export const WIDTH = 1402,
  HEIGHT = 1122;
type Point = { x: number; y: number };
type Orb = ReturnType<typeof sphereAt>;
type Toss = { from: Point; hit: Point; age: number };

export interface SceneInput extends Point {
  focus: Point;
  attention: number;
  force: number;
  pet: number;
  swat: number;
  toy: Orb | null;
  burst: (Point & { age: number }) | null;
}

const reach = 0.46;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function smooth(t: number) {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
}
function orb({ x, y }: Point): Orb {
  return {
    x: Math.max(54, Math.min(WIDTH - 54, x)),
    y: Math.max(54, Math.min(HEIGHT - 54, y)),
    r: 53,
    z: 0,
    back: false,
  };
}

// Pointer handling is independent of the DOM and frame rate. The playhead
// never jumps when a visitor picks up the sphere or releases it.
export class Interaction {
  time = 0;
  readonly input: SceneInput = {
    x: 0,
    y: 0,
    focus: sphereAt(0),
    attention: 0,
    force: 0,
    swat: 0,
    pet: 0,
    toy: null,
    burst: null,
  };
  private target: Point | null = null;
  private linger = 0;
  private petAge = Infinity;
  private toss: Toss | null = null;
  private held = false;
  private pressed = false;

  get ball() {
    return this.input.toy ?? sphereAt(this.time);
  }

  move(point: Point) {
    this.target = point;
    this.linger = Infinity;
    if (this.held) this.input.toy = orb(point);
  }

  press(point: Point, grab: boolean) {
    this.pressed = true;
    this.held = grab;
    this.move(point);
    if (grab) {
      this.input.swat = 0;
      this.toss = null;
    } else if (((point.x - 585) / 202) ** 2 + ((point.y - 215) / 200) ** 2 <= 1) {
      this.petAge = 0;
    } else {
      this.input.burst = { ...point, age: 0 };
    }
  }

  release() {
    if (this.held) this.play();
    this.pressed = false;
    this.linger = 0.5;
  }

  leave() {
    if (!this.pressed) this.linger = Math.min(this.linger, 0.12);
  }

  cancel() {
    this.held = this.pressed = false;
    this.target = this.toss = this.input.toy = null;
    this.input.swat = 0;
    this.linger = 0;
  }

  // Both the keyboard button and a released sphere use the same toss.
  // Aim for the pad where it will be at contact, accounting for the swat.
  play() {
    const [x, y] = contactAt((this.time + reach) % duration, 1);
    const from = this.ball;
    this.toss = { from, hit: { x, y }, age: 0 };
    this.input.toy = orb(from);
    this.held = this.pressed = false;
    this.input.burst = { ...from, age: 0 };
    this.target = null;
  }

  private advanceToss(dt: number) {
    const toss = this.toss;
    if (!toss) return;
    const { from, hit } = toss;
    const before = toss.age;
    toss.age += dt;
    const since = toss.age - reach;
    const u = Math.min(1, toss.age / reach);
    const s = this.input;
    // Lift the wrist, bat the toy, relax. Preserve all three bone lengths.
    s.swat = smooth((u - 0.51) / 0.49) * (1 - smooth(since / 0.31)) - 0.5 * Math.sin(Math.PI * u);
    if (since < 0) {
      s.toy = orb({
        x: mix(from.x, hit.x, u),
        y: mix(from.y, hit.y, u) - 4 * u * (1 - u) * Math.min(132, from.y * 0.43),
      });
      return;
    }
    if (before < reach) s.burst = { x: hit.x + 43, y: hit.y + 17, age: since };
    const next = sphereAt(this.time);
    const blend = smooth((since - 0.09) / 0.69);
    s.toy = orb({
      x: mix(hit.x - 108 * (1 - Math.exp(-5 * since)), next.x, blend),
      y: mix(hit.y + since * (620 - 315 * since), next.y, blend),
    });
    s.toy.r = mix(53, next.r, blend);
    s.toy.back = blend > 0.9 && next.back;
    if (blend === 1) {
      s.toy = null;
      this.toss = null;
    }
  }

  step(dt: number) {
    this.time = (this.time + dt) % duration;
    const s = this.input;
    this.linger -= dt;
    if (this.linger <= 0) this.target = null;
    if (s.burst && (s.burst.age += dt) > 0.84) s.burst = null;
    this.advanceToss(dt);
    this.petAge += dt;
    s.pet = smooth(this.petAge / 0.15) * (1 - smooth((this.petAge - 0.22) / 0.27));

    const ball = this.ball;
    const aim = s.toy ?? this.target;
    const follow = 1 - Math.exp(-14 * dt);
    const strength = s.toy ? 1.9 : this.pressed ? 1.55 : aim ? 0.88 : 0;
    if (aim) {
      const speed = s.force < 0.02 ? 1 : follow;
      s.x = mix(s.x, aim.x, speed);
      s.y = mix(s.y, aim.y, speed);
    }
    s.force = mix(s.force, strength, follow);
    s.attention = mix(s.attention, aim ? 1 : 0, 1 - Math.exp(-9 * dt));
    s.focus = { x: mix(ball.x, s.x, s.attention), y: mix(ball.y, s.y, s.attention) };
  }
}
