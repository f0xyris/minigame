import { Graphics } from 'pixi.js'
import { CONFIG } from '../config.ts'
import { moveTowards, distance, scaleSpeedPxPerSec } from '../utils/math.ts'

const AnimalStateValues = { Idle: 'idle', Follow: 'follow' } as const
export type AnimalState = typeof AnimalStateValues[keyof typeof AnimalStateValues]
export const AnimalStates = AnimalStateValues

export class Animal {
  public readonly view: Graphics
  public state: AnimalState = AnimalStates.Idle
  public patrolTx: number
  public patrolTy: number

  constructor(x: number, y: number, patrolTx: number, patrolTy: number) {
    const g = new Graphics()
    g.circle(0, 0, CONFIG.gameplay.animalRadius)
    g.fill(CONFIG.colors.animal)
    g.position.set(x, y)
    this.view = g
    this.patrolTx = patrolTx
    this.patrolTy = patrolTy
  }

  follow(): void { this.state = AnimalStates.Follow }

  patrol(nextTarget: () => { x: number; y: number }, dtMs?: number): void {
    if (this.state === AnimalStates.Follow) return
    const step = scaleSpeedPxPerSec(CONFIG.gameplay.patrolSpeed, dtMs)
    const m = moveTowards(this.view.x, this.view.y, this.patrolTx, this.patrolTy, step)
    this.view.position.set(m.x, m.y)
    if (distance(this.view.x, this.view.y, this.patrolTx, this.patrolTy) < 4) {
      const np = nextTarget()
      this.patrolTx = np.x; this.patrolTy = np.y
    }
  }

  chase(leaderX: number, leaderY: number, dtMs?: number): void {
    if (this.state !== AnimalStates.Follow) return
    const dist = distance(this.view.x, this.view.y, leaderX, leaderY)
    const thr = CONFIG.gameplay.catchUpThreshold
    let speed = CONFIG.gameplay.animalSpeed
    if (dist > thr) {
      const over = Math.min((dist - thr) / thr, 1)
      const mult = 1 + over * (CONFIG.gameplay.catchUpMaxMultiplier - 1)
      speed *= mult
    }
    const step = scaleSpeedPxPerSec(speed, dtMs)
    const m = moveTowards(this.view.x, this.view.y, leaderX, leaderY, step)
    this.view.position.set(m.x, m.y)
  }
}


