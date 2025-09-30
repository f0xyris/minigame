import { Graphics } from 'pixi.js'
import { CONFIG } from '../config.ts'
import { moveTowards, scaleSpeedPxPerSec } from '../utils/math.ts'

export class Hero {
  public readonly view: Graphics
  public targetX: number
  public targetY: number

  constructor(x: number, y: number) {
    const g = new Graphics()
    g.circle(0, 0, CONFIG.gameplay.heroRadius)
    g.fill(CONFIG.colors.hero)
    g.position.set(x, y)
    this.view = g
    this.targetX = x
    this.targetY = y
  }

  update(dtMs?: number): void {
    const step = scaleSpeedPxPerSec(CONFIG.gameplay.heroSpeed, dtMs)
    const next = moveTowards(this.view.x, this.view.y, this.targetX, this.targetY, step)
    this.view.position.set(next.x, next.y)
  }
}



