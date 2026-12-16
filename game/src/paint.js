// paint.js — tiny canvas painter shared by every scene.
// Each scene paints the SAME picture twice; the right-hand twin passes
// `on(i)` true for difference i, so art and answer key can never drift.

export const PANEL_W = 600;
export const PANEL_H = 450;

export class Painter {
  constructor(ctx) { this.g = ctx; }

  sky(top, bottom) {
    const grad = this.g.createLinearGradient(0, 0, 0, PANEL_H);
    grad.addColorStop(0, top); grad.addColorStop(1, bottom);
    this.g.fillStyle = grad; this.g.fillRect(0, 0, PANEL_W, PANEL_H);
  }
  rect(x, y, w, h, color, radius = 0) {
    const g = this.g; g.fillStyle = color; g.beginPath();
    g.roundRect(x, y, w, h, radius); g.fill();
  }
  circle(x, y, r, color) {
    const g = this.g; g.fillStyle = color; g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  ellipse(x, y, rx, ry, color, rot = 0) {
    const g = this.g; g.fillStyle = color; g.beginPath();
    g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill();
  }
  ring(x, y, r, color, width = 3) {
    const g = this.g; g.strokeStyle = color; g.lineWidth = width; g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
  }
  line(x1, y1, x2, y2, color, width = 3) {
    const g = this.g; g.strokeStyle = color; g.lineWidth = width; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  }
  poly(points, color) {
    const g = this.g; g.fillStyle = color; g.beginPath();
    g.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
    g.closePath(); g.fill();
  }
  tri(x, y, w, h, color) { this.poly([[x, y], [x + w, y], [x + w / 2, y - h]], color); }
  text(str, x, y, size, color, align = 'center', font = 'Georgia, serif', weight = '700') {
    const g = this.g; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
    g.font = `${weight} ${size}px ${font}`; g.fillText(str, x, y);
  }
  // Deterministic pseudo-random from a seed, so both twins share every speck.
  rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  speckles(seed, count, x, y, w, h, color, maxR = 2.2) {
    const rand = this.rng(seed);
    for (let i = 0; i < count; i++) {
      this.circle(x + rand() * w, y + rand() * h, 0.6 + rand() * maxR, color);
    }
  }
  bricks(x, y, w, h, base, mortar, bw = 46, bh = 20) {
    this.rect(x, y, w, h, mortar);
    let row = 0;
    for (let yy = y; yy < y + h - 2; yy += bh, row++) {
      const off = row % 2 ? -bw / 2 : 0;
      for (let xx = x + off; xx < x + w; xx += bw) {
        this.rect(Math.max(x, xx + 2), yy + 2, Math.min(bw - 4, x + w - xx - 2), bh - 4, base, 2);
      }
    }
  }
  planks(x, y, w, h, colors, plankH = 26) {
    let i = 0;
    for (let yy = y; yy < y + h; yy += plankH, i++) {
      this.rect(x, yy, w, Math.min(plankH - 2, y + h - yy), colors[i % colors.length]);
    }
  }
  awning(x, y, w, h, c1, c2, stripes = 9) {
    const sw = w / stripes;
    for (let i = 0; i < stripes; i++) {
      this.rect(x + i * sw, y, sw, h, i % 2 ? c2 : c1);
      this.circle(x + i * sw + sw / 2, y + h, sw / 2, i % 2 ? c2 : c1);
    }
  }
  star(x, y, r, color) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r * 0.45 : r;
      pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    this.poly(pts, color);
  }
  heart(x, y, s, color) {
    const g = this.g; g.fillStyle = color; g.beginPath();
    g.moveTo(x, y + s * 0.9);
    g.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s, x, y - s * 0.35);
    g.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y, x, y + s * 0.9);
    g.fill();
  }
  cloud(x, y, s, color) {
    this.ellipse(x, y, 34 * s, 15 * s, color);
    this.ellipse(x - 24 * s, y + 4 * s, 22 * s, 11 * s, color);
    this.ellipse(x + 26 * s, y + 4 * s, 24 * s, 12 * s, color);
    this.ellipse(x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
  }
  bird(x, y, s, color, flip = 1) {
    // A plump little bird: body, head, beak, tail, wing, eye.
    this.poly([[x - 16 * s * flip, y + 2 * s], [x - 30 * s * flip, y - 8 * s], [x - 26 * s * flip, y + 8 * s]], color);
    this.ellipse(x, y, 19 * s, 14 * s, color, -0.25 * flip);
    this.circle(x + 15 * s * flip, y - 11 * s, 10 * s, color);
    this.poly([[x + 23 * s * flip, y - 12 * s], [x + 33 * s * flip, y - 8 * s], [x + 23 * s * flip, y - 5 * s]], '#e8a33d');
    this.ellipse(x - 2 * s * flip, y - 1 * s, 11 * s, 7 * s, 'rgba(0,0,0,.22)', -0.4 * flip);
    this.circle(x + 18 * s * flip, y - 13 * s, 2.1 * s, '#14202a');
  }
  cat(x, y, s, color, flip = 1) {
    this.ellipse(x, y, 22 * s, 13 * s, color);
    this.circle(x + 20 * s * flip, y - 10 * s, 11 * s, color);
    this.tri(x + 11 * s * flip - 5 * s, y - 17 * s, 9 * s, 10 * s, color);
    this.tri(x + 20 * s * flip - 4 * s, y - 18 * s, 9 * s, 10 * s, color);
    const g = this.g; g.strokeStyle = color; g.lineWidth = 6 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 20 * s * flip, y);
    g.quadraticCurveTo(x - 34 * s * flip, y - 16 * s, x - 28 * s * flip, y - 30 * s); g.stroke();
    this.circle(x + 24 * s * flip, y - 11 * s, 1.8 * s, '#14202a');
    this.line(x - 12 * s, y + 11 * s, x - 12 * s, y + 19 * s, color, 6 * s);
    this.line(x + 12 * s, y + 11 * s, x + 12 * s, y + 19 * s, color, 6 * s);
  }
  tree(x, y, s, trunk, leaves, seed = 7) {
    this.rect(x - 6 * s, y - 70 * s, 12 * s, 70 * s, trunk, 4 * s);
    const rand = this.rng(seed);
    for (let i = 0; i < 9; i++) {
      const a = rand() * Math.PI * 2, d = rand() * 42 * s;
      this.circle(x + Math.cos(a) * d, y - 105 * s + Math.sin(a) * d * 0.75, (26 + rand() * 20) * s, leaves[i % leaves.length]);
    }
  }
  lamp(x, y, s, glow) {
    this.line(x, y, x, y - 62 * s, '#26343d', 5 * s);
    this.circle(x, y - 72 * s, 20 * s, glow);
    this.circle(x, y - 72 * s, 9 * s, '#fff3c4');
    this.tri(x - 14 * s, y - 80 * s, 28 * s, 12 * s, '#26343d');
  }
}
