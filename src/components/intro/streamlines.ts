/**
 * The cover's own airflow: the same hairlines as the page background, faster
 * and a little brighter, bending hard around whatever is in their way.
 */
export type Obstacle = { x: number; y: number; strength: number };

export function drawStreamlines(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  flow: number,
  spacing: number,
  color: string,
  obstacles: Obstacle[],
) {
  const step = 18;
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  for (let i = 0, y0 = spacing / 2; y0 < h + spacing; i++, y0 += spacing) {
    const phase = i * 0.73;
    for (let x = -step; x <= w + step; x += step) {
      let y =
        y0 +
        3.2 * Math.sin(x * 0.0065 - flow * 0.9 + phase) +
        1.6 * Math.sin(x * 0.017 - flow * 1.7 + phase * 2.3);
      for (const o of obstacles) {
        const dx = x - o.x;
        const dy = y - o.y;
        if (Math.abs(dx) > 200 || Math.abs(dy) > 180) continue;
        const along = Math.exp(-(dx * dx) / (2 * 70 * 70));
        const push = (30 * 40 * 40) / (dy * dy + 40 * 40);
        y += (dy >= 0 ? 1 : -1) * push * along * o.strength;
      }
      if (x === -step) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }
  ctx.lineWidth = 1;
  ctx.strokeStyle = color;
  ctx.stroke();
}
