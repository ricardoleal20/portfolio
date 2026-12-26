// Six-second choreography. The idle loop and interactive toss share one clock.
// Coordinates are in the original engraving's 1402 × 1122 artboard.
const duration = 6,
  tau = 2 * Math.PI,
  rad = Math.PI / 180;
const { sin, cos, abs, min, max, exp } = Math;
const clamp = (x) => min(1, max(0, x));
const smooth = (x) => {
  x = clamp(x);
  return x * x * (3 - 2 * x);
};
const cycle = (t, period = duration) => ((t % period) + period) % period;
const bell = (t, t0, width) => exp(-(((t - t0) / width) ** 2));

// Shape-preserving cubic interpolation. Finite tangents at either side of
// the wrap give continuous velocity without duplicating the last frame.
function poseAt(keys, time) {
  const n = keys.length;
  let i = 0;
  while (i + 1 < n && keys[i + 1][0] <= time) i++;
  const a = keys[i],
    b = keys[(i + 1) % n],
    c = keys[(i + 2) % n],
    prev = keys[(i + n - 1) % n];
  const dt = cycle(b[0] - a[0]),
    u = cycle(time - a[0]) / dt;
  const slope = (p, q, k) => (q[k] - p[k]) / cycle(q[0] - p[0]);
  const tangent = (p, q) => (p * q <= 0 ? 0 : (2 * p * q) / (p + q));
  return a.slice(1).map((v, j) => {
    const k = j + 1,
      s = slope(a, b, k);
    return (
      v +
      (b[k] - v) * smooth(u) +
      dt * u * (1 - u) * ((1 - u) * tangent(slope(prev, a, k), s) - u * tangent(s, slope(b, c, k)))
    );
  });
}
// Local joint angles at the shoulder, elbow and wrist, plus protraction.
// Two different gestures: a downward bat and an upward flick.
const foreleg = [
  [0, -3, 2, 8, 0, 0],
  [0.42, -4, 4, 14, 7, 6],
  [0.69, 0, 12, 24, 12, 14],
  [0.9, 6, 1, -12, -8, 0],
  [1.085, -6, -14, -26, -18, 8],
  [1.38, -11, -12, -23, -6, 12],
  [1.85, -15, -23, -35, 0, 7],
  [2.47, -9, -17, -19, 2, 6],
  [2.95, -4, 5, 6, 4, 2],
  [3.25, -3, 10, 20, 7, 7],
  [3.48, 12, 8, 5, -8, 0],
  [3.64, 16, 9, 2, -16, -3],
  [3.94, 7, -4, -14, -6, 1],
  [4.28, -5, -10, -20, 0, 5],
  [4.85, -6, 3, 11, 4, 5],
  [5.29, -6, 6, 21, 8, 8],
  [5.78, -5, 5, 14, 2, 3],
];
const neck = [
  [0, 0, 0, 0],
  [0.45, -3, 5, 7],
  [0.73, 1, 1, 1],
  [1.02, -4, -10, 5],
  [1.65, -15, 0, 20],
  [2.02, -17, 4, 25],
  [2.66, -8, 1, 8],
  [3.12, 1, 5, 0],
  [3.6, 5, -9, 0],
  [3.95, -7, -8, 10],
  [4.37, -16, 6, 19],
  [4.76, -10, 11, 16],
  [5.21, 5, 25, 3],
  [5.62, 6, 8, 0],
];
const advance = (x, y, a, dx, dy) => [x + cos(a) * dx - sin(a) * dy, y + sin(a) * dx + cos(a) * dy];
function jointsAt(t, swat = 0) {
  const [sh, el, wr, dx, dy] = poseAt(foreleg, t),
    a = (sh + 5 * swat) * rad,
    b = (el + 8 * swat) * rad,
    c = (wr + 11 * swat) * rad;
  const root = [550 + dx - 9 * swat, 554 + dy];
  const elbow = advance(...root, a, -118, -14);
  const wrist = advance(...elbow, b, -111, -97);
  const paw = advance(...wrist, c, -43, -42);
  return { root, elbow, wrist, paw, a, b, c };
}

// The two impact positions are derived from the toe pads. Independent
// incoming and outgoing tangents model the impulse at contact.
const strikes = [0.9, 3.48];
function contactAt(t, swat = 0) {
  const { paw, c } = jointsAt(t, swat);
  return advance(...paw, c, -97, -33);
}
const contacts = strikes.map((t) => contactAt(t));
const flight = [
  // time, x, y, incoming velocity, optional post-impact velocity
  [0, 172, 337, 42, 60],
  [0.6, 154, 388, 4, 58],
  [0.9, ...contacts[0], 66, -26, -350, 491],
  [1.33, 71, 572, 3, 417],
  [1.95, 202, 781, 264, 122, 249, -349],
  [2.53, 248, 610, -85, -286],
  [3.02, 175, 442, -27, -268],
  [3.48, ...contacts[1], 125, -153, -530, -160],
  [3.9, 77, 422, -13, 510],
  [4.24, 138, 679, 504, 636],
  [4.58, 490, 768, 1400, -95],
  [5.0, 1094, 501, 1238, -922],
  [5.28, 1311, 254, -24, -655],
  [5.58, 887, 162, -2230, 370],
  [5.88, 208, 315, -668, 285],
  [6, 172, 337, 42, 60],
];
function sphereAt(time) {
  let i = 0;
  const t = cycle(time);
  while (i < flight.length - 2 && flight[i + 1][0] <= t) i++;
  const a = flight[i],
    b = flight[i + 1],
    dt = b[0] - a[0],
    u = (t - a[0]) / dt;
  const coord = (k) =>
    a[k] + smooth(u) * (b[k] - a[k]) + u * (1 - u) * dt * ((1 - u) * (a[k + 4] ?? a[k + 2]) - u * b[k + 2]);
  const z = smooth((t - 5.1) / 0.38) * (1 - smooth((t - 5.79) / 0.21));
  return { x: coord(1), y: coord(2), z, r: 53 - 23 * z, back: t > 5.31 && t < 5.87 };
}

// Each animated piece is an independent rigid ink plate. Only the joint
// overlap is feathered. Cache the plates once per illustration.
function makeRig(image, dark) {
  const make = (box, outline, fade) => {
    const [x, y, w, h] = box;
    const part =
      typeof document === 'undefined' ? new OffscreenCanvas(w, h) : document.createElement('canvas');
    part.width = w;
    part.height = h;
    const g = part.getContext('2d');
    g.save();
    g.translate(-x, -y);
    if (outline) g.clip(new Path2D(outline));
    g.drawImage(image, x, y, w, h, x, y, w, h);
    const pixels = g.getImageData(0, 0, w, h),
      data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      if (!data[i + 3]) continue;
      const xx = x + ((i / 4) % w),
        yy = y + Math.floor(i / (4 * w));
      const tone = dark ? data[i] : 255 - data[i];
      // Preserve the dense areas of the dark cat's mask and coat.
      const ink =
        dark &&
        ((xx - 591) ** 2 / 140 ** 2 + (yy - 242) ** 2 / 116 ** 2 < 1 ||
          (xx - 776) ** 2 / 185 ** 2 + (yy - 700) ** 2 / 318 ** 2 < 1 ||
          (xx - 287) ** 2 / 54 ** 2 + (yy - 410) ** 2 / 36 ** 2 < 1 ||
          (xx - 367) ** 2 / 78 ** 2 + (yy - 488 - (xx - 367) * 0.94) ** 2 / 58 ** 2 < 1)
          ? 1
          : clamp((tone - 3) / 11);
      data[i + 3] = Math.round(data[i + 3] * ink * (fade ? fade(xx, yy) : 1));
    }
    g.restore();
    g.clearRect(0, 0, w, h);
    g.putImageData(pixels, 0, 0);
    return (ctx, pivot, pos, angle = 0) => {
      ctx.save();
      if (pivot) {
        ctx.translate(...pos);
        ctx.rotate(angle);
        ctx.translate(-pivot[0], -pivot[1]);
      }
      ctx.drawImage(part, x, y);
      ctx.restore();
    };
  };
  const body = make(
    [370, 277, 840, 845],
    'M544 304 L782 282 Q825 327 875 365 L1074 493 L1100 814 Q1082 977 1040 1031 L1210 1047 V1122 H370 L373 962 L518 920 L529 683 L568 664 Q532 561 453 474 Z',
    (x, y) =>
      smooth((y - 289) / 69) *
      smooth((x - 466 + max(0, 710 - y) * 0.35) / 77) *
      smooth((x - 537 + max(0, 685 - y) * 0.61 + max(0, y - 672) * 0.6) / 38),
  );
  const head = make(
    [348, 0, 518, 467],
    'M348 0 H865 V402 Q752 436 530 410 L460 459 L402 405 L348 367Z',
    (x, y) =>
      x < 495
        ? smooth(y < 329 ? 1 : (x - y + 20) / 27)
        : smooth((402 - y) / 59) * smooth((862 - x) / 51) * smooth((1196 - x - y) / 54),
  );
  const shoulder = make(
    [317, 402, 394, 293],
    'M322 394 L455 467 L537 415 L656 438 L690 570 L665 694 H351Z',
    (x, y) =>
      smooth((680 - x) / 95) * smooth((y - 423) / 63) * smooth((x - 383) / 62) * smooth((691 - y) / 25),
  );
  const forearm = make(
    [216, 307, 339, 389],
    'M221 475 L309 331 L374 396 L458 472 L554 492 L542 691 L306 629Z',
    (x, y) => smooth((507 - x - (y - 544) * 0.24) / 81) * smooth((x - 245 + (y - 441) * 0.5) / 65),
  );
  const paw = make([176, 310, 265, 236], 'M176 310 H289 L374 396 L440 461 L327 546 H176Z', (x, y) =>
    smooth((394 - x - (y - 432) * 0.53) / 58),
  );

  // Linked vertebrae: each segment inherits the location of the previous
  // tip. A phase delay travels up the tail, with a separate curl at the end.
  const tailBase = make([958, 734, 310, 325], 'M1037 858 L1080 746 H1258 L1212 1021 L1017 1040 Z', (x, y) =>
    smooth((y - 751) / 71),
  );
  const tail1 = make(
    [1064, 560, 212, 351],
    'M1070 824 L1100 562 H1264 V917 L1070 905Z',
    (x, y) => smooth((879 - y) / 67) * smooth((y - 565) / 65),
  );
  const tail2 = make(
    [1060, 368, 232, 361],
    null,
    (x, y) => smooth((703 - y) / 76) * smooth((x - 1060) / 25) * smooth((y - 369) / 65),
  );
  const tail3 = make(
    [1050, 180, 284, 336],
    'M1050 180 H1240 V360 L1202 394 L1231 522 H1050Z',
    (x, y) => smooth((510 - y) / 76) * smooth((1239 - x) / 54),
  );
  const tip = make(
    [1144, 156, 235, 230],
    'M1144 157 H1378 V386 L1150 350Z',
    (x, y) => smooth((x - 1150 - max(0, y - 288) * 0.87) / 46) * smooth((y - 161) / 18),
  );
  return { body, head, shoulder, forearm, paw, tailBase, tail1, tail2, tail3, tip };
}

function drawTail(ctx, rig, t, pet) {
  const f = (t * tau) / duration;
  const flick = bell(t, 5.21, 0.16) - 0.6 * bell(t, 5.49, 0.19) + pet * 0.72;
  const a = 0.048 * sin(2 * f - 0.6),
    b = 0.14 * sin(2 * f - 1.27) + 0.034 * sin(3 * f);
  const c = 0.205 * sin(2 * f - 2.08) + 0.06 * sin(3 * f - 0.8) - 0.165 * flick;
  const d = 0.38 * sin(2 * f - 2.65) + 0.1 * sin(3 * f - 1.3) - 0.35 * flick;
  const A = [1117, 821],
    B = advance(...A, a, 72, -172);
  const C = advance(...B, b, -48, -217),
    D = advance(...C, c, 39, -161);
  rig.tailBase(ctx);
  rig.tail1(ctx, A, A, a);
  rig.tail2(ctx, [1189, 649], B, b);
  rig.tail3(ctx, [1141, 432], C, c);
  rig.tip(ctx, [1180, 271], D, d);
}
function drawEyes(ctx, t, ball, dark, pet) {
  const lid = max(pet, bell(t, 0.33, 0.063), bell(t, 2.27, 0.081), bell(t, 4.87, 0.077));
  const slide = max(-2, min(8, (ball.x - 260) / 83)),
    drop = max(-2, min(5, (ball.y - 330) / 93));
  for (const [x, y, angle, rx, ry] of [
    [508.5, 276, 0.58, 18.2, 12.4],
    [592.6, 242.5, -0.72, 21, 15.1],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(-rx, -2);
    ctx.bezierCurveTo(-rx * 0.6, -ry * 1.41, rx * 0.57, -ry * 1.2, rx, -3);
    ctx.bezierCurveTo(rx * 0.75, ry * 1.6, -rx * 0.84, ry * 1.45, -rx, -2);
    ctx.closePath();
    ctx.clip();
    // Corneal highlights stay on the light-facing side of the pupil.
    const iris = ctx.createRadialGradient(1, 6, 1, 0, 0, 21);
    iris.addColorStop(0, dark ? '#fbfbff' : '#dad9d4');
    iris.addColorStop(0.72, '#aeb2b8');
    iris.addColorStop(1, '#676974');
    ctx.fillStyle = iris;
    ctx.fill();
    ctx.rotate(-angle);
    const px = -2.7 + slide,
      py = -2.4 + drop;
    ctx.fillStyle = '#090a0f';
    ctx.beginPath();
    ctx.ellipse(px, py, 6.7, 11.6, -0.42, 0, tau);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(px - 3, py - 5.3, 2.6, 0, tau);
    ctx.fill();
    ctx.rotate(angle);
    ctx.fillStyle = dark ? '#1c1e22' : '#292a2e';
    ctx.beginPath();
    ctx.moveTo(-rx - 1, -28);
    ctx.lineTo(rx + 1, -28);
    ctx.lineTo(rx + 1, -20 + lid * 24);
    ctx.quadraticCurveTo(0, -30 + lid * 43, -rx - 1, -20 + lid * 24);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-rx - 1, 29);
    ctx.lineTo(rx + 1, 29);
    ctx.lineTo(rx + 1, 17 - 15 * lid);
    ctx.quadraticCurveTo(0, 26 - 21 * lid, -rx - 1, 17 - 15 * lid);
    ctx.fill();
    if (lid > 0.42) {
      // Engraved lid edge. Endpoints remain fixed at the eye corners.
      ctx.globalAlpha = smooth((lid - 0.42) / 0.52);
      ctx.strokeStyle = '#0a0b0f';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-rx, -2);
      ctx.quadraticCurveTo(0, -28 + 39 * lid, rx, -3);
      ctx.stroke();
      ctx.strokeStyle = dark ? '#aeafb2' : '#67676a';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-rx, -1);
      ctx.quadraticCurveTo(0, -25 + 39 * lid, rx, -2);
      ctx.stroke();
      ctx.strokeStyle = dark ? '#494a4e' : '#555559';
      ctx.lineWidth = 0.72;
      ctx.beginPath();
      for (let u = 1; u < 31; u++) {
        const a = (2 * u) / 31 - 1,
          k = rx * a,
          h = (1 - a * a) * (-15 + 19 * lid) - 1;
        ctx.moveTo(k, h);
        ctx.lineTo(k + 3, h - 4 - 3 * sin(u * 2));
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}
function headAt(t, ball, attention = 0, pet = 0) {
  const [angle, dx, dy] = poseAt(neck, t);
  const nx = Math.tanh((ball.x - 555) / 360),
    ny = Math.tanh((ball.y - 240) / 285);
  const turn = (5 * nx - 12 * ny - angle) * attention;
  return [
    angle + turn + pet * 3,
    dx + (nx * 16 - dx) * attention,
    dy + (ny * 14 + 6 - dy) * attention + pet * 6,
  ];
}
function cat(ctx, rig, t, ball, dark, input) {
  const pet = input?.pet || 0;
  const focus = input?.focus ?? ball;
  drawTail(ctx, rig, t, pet);
  rig.body(ctx);
  const [angle, dx, dy] = headAt(t, focus, input?.attention, pet);
  const breathing = 3 * sin((t * tau) / 3);
  ctx.save();
  ctx.translate(665 + dx, 342 + dy + breathing);
  ctx.rotate(angle * rad);
  ctx.translate(-665, -342);
  rig.head(ctx);
  drawEyes(ctx, t, focus, dark, pet);
  ctx.restore();
  const j = jointsAt(t, input?.swat);
  rig.shoulder(ctx, [550, 554], j.root, j.a);
  rig.forearm(ctx, [432, 540], j.elbow, j.b);
  rig.paw(ctx, [321, 443], j.wrist, j.c);
}

// A pair of projected, precessing orbits. Positive sine lies in front of
// the engraving. Each impulse travels along a trail before dissipating.
function orbit(i, a, f, t) {
  const x = cos(a),
    y = sin(a),
    v = (1 + x) * 0.5;
  let ripple = 0;
  for (const hit of strikes) {
    const age = cycle(t - hit),
      d = age - 0.36 - 1.07 * v;
    if (abs(d) < 0.6) ripple += 28 * sin(d * 12) * exp(-16 * d * d - 1.45 * v);
  }
  if (i === 0)
    return [
      710 + 644 * x + 25 * y,
      614 + (-86 + 14 * sin(f)) * x + 164 * y + 10 * cos(2 * f) + 0.44 * ripple * y,
    ];
  return [701 + 624 * x + 47 * y, 470 + (-325 + 17 * sin(f)) * x + 129 * y + 11 * sin(2 * f) + ripple * y];
}
const dot = (ctx, x, y, r) => {
  ctx.moveTo(x + r, y);
  ctx.arc(x, y, r, 0, tau);
};
function drawOrbits(ctx, front, f, t, blue, ink) {
  for (let i = 0; i < 2; i++) {
    const color = i ? blue : ink;
    ctx.lineWidth = i ? (front ? 2.6 : 1.65) : 1.32;
    ctx.strokeStyle = color;
    ctx.globalAlpha = i ? 0.98 : 0.73;
    ctx.beginPath();
    const start = front ? 0 : Math.PI;
    for (let j = 0; j <= 100; j++) {
      const a = start + (j * Math.PI) / 100;
      const [x, y] = orbit(i, a, f, t);
      if (!j) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    for (let n = 0; n < (i ? 2 : 1); n++) {
      const a = i ? 4.99 - f + n * 3.34 : 0.19 + f;
      if (sin(a) > 0 !== front) continue;
      const [x, y] = orbit(i, a, f, t);
      ctx.fillStyle = blue;
      ctx.beginPath();
      dot(ctx, x, y, (i ? 11.4 : 7.8) + sin(a));
      ctx.fill();
    }
  }
}

function field(count) {
  let seed = 1737;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // Recycle points off the ends of a travelling wave. All frequencies
  // are whole cycles so the wrap is continuous, including the spray.
  const dust = Array.from({ length: count }, (_, i) => ({
    u: rand(),
    h: (rand() + rand() + rand() - 1.5) * 2,
    w: rand() * tau,
    r: 1 + 1.28 * rand() ** 2,
    s: i % 3,
  }));
  const motes = Array.from({ length: 94 }, (_, i) => ({
    a: rand() * tau,
    orbit: i % 2,
    width: (rand() - 0.5) * 214,
    size: 1.4 + rand() ** 4 * 3.3,
    group: i % 4,
  }));
  const spray = Array.from({ length: 51 }, (_, i) => {
    const a = rand() * tau,
      r = 72 + rand() * 233;
    return {
      vx: r * cos(a),
      vy: r * sin(a),
      r: 1.25 + rand() ** 2 * 3,
      life: 0.35 + rand() * 0.48,
      group: i % 3,
    };
  });
  return { dust, motes, spray };
}
function attract(x, y, input) {
  if (!input || input.force < 0.001) return [x, y];
  const dx = input.x - x,
    dy = input.y - y;
  const pull = input.force / (1 + (dx * dx + dy * dy) / 24000) ** 1.5;
  return [x + dx * pull, y + dy * pull];
}
function drawMotes(ctx, field, front, f, t, blue, ink, input) {
  for (let group = 0; group < 4; group++) {
    ctx.beginPath();
    ctx.fillStyle = group === 0 ? blue : ink;
    for (const m of field.motes) {
      if (m.group !== group) continue;
      const a = m.a + (m.orbit ? -f : f);
      if (sin(a) > 0 !== front) continue;
      const [x, y] = orbit(m.orbit, a, f, t);
      const [px, py] = attract(x + 0.46 * m.width * cos(a), y + m.width * sin(a + 0.2), input);
      const edge = clamp(min(px, 1402 - px, py - 85) / 40);
      if (edge > 0) dot(ctx, px, py, m.size * edge * (front ? 1 : 0.8));
    }
    ctx.globalAlpha = group === 2 ? 0.62 : 0.94;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawWave(ctx, field, t, f, blue, input) {
  const rebound = cycle(t - 1.95);
  // A small crest rises to meet the falling orb. After the bounce two
  // opposite travelling waves decay as they spread across the ribbon.
  const crest = bell(t, 1.95, 0.36);
  ctx.fillStyle = blue;
  for (let s = 0; s < 3; s++) {
    ctx.beginPath();
    ctx.globalAlpha = [0.48, 0.73, 0.99][s];
    for (let j = s; j < field.dust.length; j += 3) {
      const p = field.dust[j],
        q = (p.u + t / duration) % 1;
      const u = q * q * (1.62 - 0.62 * q);
      const x = 68 + 1315 * u + sin(p.w + f) * (9 + 14 * (1 - u) ** 9);
      const thick = 7 + 26 * (1 - u) ** 6 + 8 * sin(2 * f - u * 14);
      const bend = sin(2 * f - 8 * u),
        billow = sin(3 * f - 13 * u);
      let y =
        773 +
        243 * (1 - exp(-14 * u)) -
        201 * u -
        166 * u ** 8 +
        29 * bend +
        14 * billow +
        sin(f - 6 * u) * 16;
      const d = x - 202;
      y -= 100 * crest * exp(-((d / 171) ** 2));
      if (rebound < 2.5) {
        const a = (abs(d) - rebound * 603) / 103;
        y +=
          57 *
          exp(-rebound * 0.67 - a * a) *
          cos(2.55 * a) *
          smooth(rebound / 0.1) *
          smooth((2.5 - rebound) * 2);
      }
      y += (p.h + 0.28 * sin(2 * f + p.w)) * max(4, thick);
      const [px, py] = attract(x, y, input);
      const size = p.r * smooth(q * 15) * smooth((1 - q) * 13);
      if (size > 0.1) dot(ctx, px, py, size);
    }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function burst(ctx, field, age, x, y, vx, vy, color) {
  if (age < 0 || age >= 0.84) return;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const p of field.spray) {
    const u = age / p.life;
    if (u >= 1) continue;
    const d = age * (1 - 0.38 * u);
    const px = x + (vx + p.vx) * d,
      py = y + (vy + p.vy) * d + 160 * age ** 2;
    dot(ctx, px, py, p.r * (1 - u * u) * smooth(age / 0.065));
  }
  ctx.fill();
}
function drawSphere(ctx, t, ball, blue, field, interactive) {
  // A sparse wake makes the speed legible on both the fast return
  // and the short, nearly weightless approach to the paw.
  ctx.fillStyle = blue;
  ctx.beginPath();
  for (let i = 0; !interactive && i < 40; i++) {
    const p = field.spray[i],
      past = sphereAt(t - 0.035 - i * 0.0039);
    const x = past.x + p.vx * 0.14,
      y = past.y + p.vy * 0.14;
    if ((x - ball.x) ** 2 + (y - ball.y) ** 2 > (ball.r + 2) ** 2) dot(ctx, x, y, p.r * (1 - i / 47));
  }
  ctx.fill();
  ctx.beginPath();
  dot(ctx, ball.x, ball.y, ball.r);
  ctx.fill();
}

function createScene(count = 1400) {
  const particles = field(count),
    rigs = new WeakMap();
  /** @param {import('./interaction').SceneInput | null} input */
  function paint(ctx, time, image, dark = false, input = null) {
    const t = cycle(time),
      f = (t * tau) / duration;
    if (!rigs.has(image)) rigs.set(image, makeRig(image, dark));
    const rig = rigs.get(image);
    const blue = dark ? '#82a8ff' : '#103cff',
      ink = dark ? '#eeeef6' : '#10111a';
    const ball = input?.toy ?? sphereAt(t);
    ctx.save();
    drawOrbits(ctx, false, f, t, blue, ink);
    drawMotes(ctx, particles, false, f, t, blue, ink, input);
    if (ball.back) drawSphere(ctx, t, ball, blue, particles, input?.toy);
    cat(ctx, rig, t, ball, dark, input);
    drawOrbits(ctx, true, f, t, blue, ink);
    drawMotes(ctx, particles, true, f, t, blue, ink, input);
    drawWave(ctx, particles, t, f, blue, input);
    if (!ball.back) drawSphere(ctx, t, ball, blue, particles, input?.toy);
    if (!input?.toy)
      for (let i = 0; i < strikes.length; i++) {
        const [x, y] = contacts[i];
        burst(ctx, particles, cycle(t - strikes[i]), x + 47, y + 19, -38, i ? -105 : 52, blue);
      }
    if (!input?.toy) burst(ctx, particles, cycle(t - 1.95), 202, 831, 55, -165, blue);
    if (input?.burst) burst(ctx, particles, input.burst.age, input.burst.x, input.burst.y, 0, -60, blue);
    ctx.restore();
  }
  return { paint };
}
export { createScene, duration, sphereAt, jointsAt, strikes, contactAt, headAt };
