import { levels } from "./levels";

export const WIDTH = 400;
export const HEIGHT = 480;
export const LIMIT = 88;
export const DROP_Y = 35;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

export function createBoard() {
  return {
    balls: [], current: 0, next: 0, aim: WIDTH / 2, score: 0,
    cooldown: 0, danger: 0, ended: false, serial: 0, highest: 0,
  };
}

export function aimAt(board, x) {
  const r = levels[board.current].radius;
  board.aim = clamp(x, r, WIDTH - r);
}

function ball(board, level, x, y) {
  return { id: ++board.serial, level, x, y, vx: 0, vy: 0, touched: false, flash: 0 };
}

export function drop(board) {
  if (board.cooldown > 0 || board.ended) return;
  board.balls.push(ball(board, board.current, board.aim, DROP_Y));
  board.current = board.next;
  const options = Math.min(4, Math.max(2, board.highest + 1));
  board.next = Math.floor(Math.random() * options);
  aimAt(board, board.aim);
  board.cooldown = 0.34;
}

function contain(b) {
  const r = levels[b.level].radius;
  if (b.x < r || b.x > WIDTH - r) {
    b.x = clamp(b.x, r, WIDTH - r);
    b.vx *= -0.25;
  }
  if (b.y >= HEIGHT - r) {
    b.y = HEIGHT - r;
    b.vy = b.vy > 40 ? -b.vy * 0.12 : Math.min(b.vy, 0);
    b.vx *= 0.94;
    b.touched = true;
  }
}

function collide(board, a, b, dx, dy, distance) {
  if (a.level === b.level && a.level + 1 < levels.length) {
    const level = a.level + 1;
    const merged = ball(board, level, (a.x + b.x) / 2, (a.y + b.y) / 2);
    merged.vx = (a.vx + b.vx) * 0.4;
    merged.vy = Math.min(0, (a.vy + b.vy) * 0.4) - 30;
    merged.touched = a.touched || b.touched;
    merged.flash = 0.25;
    contain(merged);
    board.balls = board.balls.filter(item => item !== a && item !== b);
    board.balls.push(merged);
    board.highest = Math.max(board.highest, level);
    board.score += 2 ** level;
    return true;
  }
  const ra = levels[a.level].radius, rb = levels[b.level].radius;
  const nx = distance ? dx / distance : 0, ny = distance ? dy / distance : 1;
  // Split separation and impulse by inverse mass (mass scales with area).
  const share = rb * rb / (ra * ra + rb * rb);
  const overlap = ra + rb - distance;
  a.x -= nx * overlap * share;
  a.y -= ny * overlap * share;
  b.x += nx * overlap * (1 - share);
  b.y += ny * overlap * (1 - share);
  const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (speed < 0) {
    const impulse = -speed * 1.10;
    a.vx -= nx * impulse * share;
    a.vy -= ny * impulse * share;
    b.vx += nx * impulse * (1 - share);
    b.vy += ny * impulse * (1 - share);
  }
  if (a.touched || b.touched) a.touched = b.touched = true;
  return false;
}

// Run at a fixed tick so input and stacking behave the same across refresh rates.
export function step(board, dt) {
  if (board.ended) return;
  board.cooldown = Math.max(0, board.cooldown - dt);
  for (const b of board.balls) {
    b.vy += 930 * dt;
    b.vx *= 0.998;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.flash = Math.max(0, b.flash - dt);
    contain(b);
  }
  for (let pass = 0; pass < 5; pass++) {
    const balls = board.balls;
    pairs: for (let i = 0; i < balls.length; i++) {
      const a = balls[i];
      for (let j = i + 1; j < balls.length; j++) {
        const b = balls[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const radii = levels[a.level].radius + levels[b.level].radius;
        if (dx * dx + dy * dy >= radii * radii) continue;
        if (collide(board, a, b, dx, dy, Math.hypot(dx, dy))) break pairs;
      }
    }
    board.balls.forEach(contain);
  }
  const over = board.balls.some(b => b.touched && b.y - levels[b.level].radius < LIMIT);
  board.danger = over ? board.danger + dt : 0;
  if (board.danger >= 2) board.ended = true;
}
