export function distance(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(ax - bx, ay - by)
}

export function moveTowards(x: number, y: number, tx: number, ty: number, step: number): { x: number; y: number } {
  const dx = tx - x
  const dy = ty - y
  const d = Math.hypot(dx, dy)
  if (d < 1e-3) return { x, y }
  const nx = dx / d
  const ny = dy / d
  const s = Math.min(step, d)
  return { x: x + nx * s, y: y + ny * s }
}

export function scaleSpeedPxPerSec(speedPxPerSec: number, dtMs?: number): number {
  if (!dtMs) return speedPxPerSec / 60
  const clamped = Math.min(dtMs, 32) // cap at ~30 FPS to avoid big jumps
  return (speedPxPerSec * clamped) / 1000
}
