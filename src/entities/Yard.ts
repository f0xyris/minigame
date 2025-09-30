import { Graphics } from 'pixi.js'
import { CONFIG } from '../config.ts'

export class Yard {
  public readonly view = new Graphics()
  private flashTimer = 0

  layout(width: number, height: number): void {
    const yardWidth = Math.max(CONFIG.yard.widthMin, Math.floor(width * CONFIG.yard.widthRatio))
    const m = CONFIG.yard.margin
    this.view.clear()
    this.view.roundRect(width - yardWidth - m, m, yardWidth, height - m * 2, CONFIG.yard.cornerRadius)
    this.view.fill(CONFIG.colors.yard)
  }

  getBounds() { return this.view.getBounds() }

  flash(): void { this.flashTimer = CONFIG.yard.flashMs }

  update(dtMs?: number) {
    if (!this.flashTimer) return
    this.flashTimer = Math.max(0, this.flashTimer - (dtMs ?? 16))
    const t = this.flashTimer / CONFIG.yard.flashMs
    this.view.alpha = 0.7 + 0.3 * (1 - t)
    if (this.flashTimer === 0) this.view.alpha = 1
  }

  contains(x: number, y: number): boolean {
    const b = this.getBounds()
    return x >= b.x && y >= b.y && x <= b.x + b.width && y <= b.y + b.height
  }
}



