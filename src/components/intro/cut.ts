/**
 * Geometry of the cut: the line a thrown jet leaves behind, and the two halves
 * of the screen on either side of it.
 */
export type Point = { x: number; y: number };

export type Cut = {
  /** The whole cut, running from off screen behind the jet to off screen ahead. */
  line: Point[];
  /** Index in `line` where the jet starts. Everything after it is its flight. */
  launch: number;
  /** clip-path polygons for the two halves. */
  clips: [string, string];
  /** How far each half travels to leave the screen. */
  shifts: [Point, Point];
};

const SAMPLES = 48;

export function makeCut(from: Point, dir: Point, w: number, h: number, bend: number): Cut {
  const n = { x: -dir.y, y: dir.x };

  // Distance from `from` to the screen edge along a ray, so the flight ends just past it.
  const reach = (dx: number, dy: number) => {
    const tx = dx > 0 ? (w - from.x) / dx : dx < 0 ? -from.x / dx : Infinity;
    const ty = dy > 0 ? (h - from.y) / dy : dy < 0 ? -from.y / dy : Infinity;
    return Math.min(tx, ty) + 60;
  };
  const back = reach(-dir.x, -dir.y);
  const ahead = reach(dir.x, dir.y);

  // An S through the launch point: one broad arc a side plus a small flutter.
  // Each side's size follows its length, so both leave the launch at the same
  // slope and the line has no knee there.
  const at = (along: number): Point => {
    const span = along < 0 ? back : ahead;
    const t = along / span;
    const off = bend * (span / Math.max(back, ahead)) * (Math.sin(Math.PI * t) + 0.2 * Math.sin(3 * Math.PI * t));
    return { x: from.x + dir.x * along + n.x * off, y: from.y + dir.y * along + n.y * off };
  };

  const launch = Math.max(2, Math.round((SAMPLES * back) / (back + ahead)));
  const line: Point[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    line.push(at(i <= launch ? -back * (1 - i / launch) : (ahead * (i - launch)) / (SAMPLES - launch)));
  }

  const far = 3 * Math.max(w, h);
  const corners = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: 0, y: h },
    { x: w, y: h },
  ].map((c) => (c.x - from.x) * n.x + (c.y - from.y) * n.y);
  const slack = Math.abs(bend) * 1.3 + 24;

  const half = (side: 1 | -1) => {
    const first = line[0];
    const last = line[line.length - 1];
    const pts = [
      { x: first.x - dir.x * far, y: first.y - dir.y * far },
      ...line,
      { x: last.x + dir.x * far, y: last.y + dir.y * far },
      { x: last.x + dir.x * far + n.x * far * side, y: last.y + dir.y * far + n.y * far * side },
      { x: first.x - dir.x * far + n.x * far * side, y: first.y - dir.y * far + n.y * far * side },
    ];
    return `polygon(${pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(",")})`;
  };

  const shift = (side: 1 | -1): Point => {
    const distance = Math.max(0, ...corners.map((c) => c * side)) + slack;
    return { x: n.x * side * distance, y: n.y * side * distance };
  };

  return { line, launch, clips: [half(1), half(-1)], shifts: [shift(1), shift(-1)] };
}

/** Point and heading at `t` (0..1) along the flight part of the cut. */
export function alongFlight(cut: Cut, t: number) {
  const span = cut.line.length - 1 - cut.launch;
  const at = cut.launch + Math.min(1, Math.max(0, t)) * span;
  const i = Math.min(cut.line.length - 2, Math.floor(at));
  const k = at - i;
  const a = cut.line[i];
  const b = cut.line[i + 1];
  return {
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
    angle: Math.atan2(b.y - a.y, b.x - a.x),
  };
}
