import { Graphics } from 'pixi.js'
import { COLORS, GAMEPLAY } from './config.ts'

export type AnimalState = 'idle' | 'follow'

export class Hero {
  public readonly view: Graphics
  public targetX: number
  public targetY: number

  constructor(x: number, y: number) {
    const g = new Graphics()
    g.circle(0, 0, GAMEPLAY.heroRadius)
    g.fill(COLORS.hero)
    g.position.set(x, y)
    this.view = g
    this.targetX = x
    this.targetY = y
  }

  update(dtMs?: number): void {
    const speed = GAMEPLAY.heroSpeed * (dtMs ? dtMs / 16.6667 : 1)
    const { x, y } = moveTowards(this.view.x, this.view.y, this.targetX, this.targetY, speed)
    this.view.position.set(x, y)
  }
}

export class Animal {
  public readonly view: Graphics
  public state: AnimalState = 'idle'
  public patrolTx: number
  public patrolTy: number

  constructor(x: number, y: number, patrolTx: number, patrolTy: number) {
    const g = new Graphics()
    g.circle(0, 0, GAMEPLAY.animalRadius)
    g.fill(COLORS.animal)
    g.position.set(x, y)
    this.view = g
    this.patrolTx = patrolTx
    this.patrolTy = patrolTy
  }

  follow(): void {
    this.state = 'follow'
  }

  patrol(nextTarget: () => { x: number; y: number }, dtMs?: number): void {
    if (this.state === 'follow') return
    const speed = GAMEPLAY.patrolSpeed * (dtMs ? dtMs / 16.6667 : 1)
    const m = moveTowards(this.view.x, this.view.y, this.patrolTx, this.patrolTy, speed)
    this.view.position.set(m.x, m.y)
    if (distance(this.view.x, this.view.y, this.patrolTx, this.patrolTy) < 4) {
      const np = nextTarget()
      this.patrolTx = np.x
      this.patrolTy = np.y
    }
  }

  chase(leaderX: number, leaderY: number, dtMs?: number): void {
    if (this.state !== 'follow') return
    const speed = GAMEPLAY.animalSpeed * (dtMs ? dtMs / 16.6667 : 1)
    const m = moveTowards(this.view.x, this.view.y, leaderX, leaderY, speed)
    this.view.position.set(m.x, m.y)
  }
}

export function distance(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(ax - bx, ay - by)
}

export function moveTowards(x: number, y: number, tx: number, ty: number, speed: number): { x: number; y: number } {
  const dx = tx - x
  const dy = ty - y
  const d = Math.hypot(dx, dy)
  if (d < 1e-3) return { x, y }
  const nx = dx / d
  const ny = dy / d
  const step = Math.min(speed, d)
  return { x: x + nx * step, y: y + ny * step }
}
