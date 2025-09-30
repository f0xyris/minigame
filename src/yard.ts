import { Graphics } from 'pixi.js'
import { COLORS, YARD } from './config.ts'

export class Yard {
  public readonly view: Graphics

  constructor() {
    this.view = new Graphics()
  }

  layout(width: number, height: number): void {
    const yardWidth = Math.max(YARD.widthMin, Math.floor(width * YARD.widthRatio))
    const margin = YARD.margin
    this.view.clear()
    this.view.roundRect(width - yardWidth - margin, margin, yardWidth, height - margin * 2, YARD.cornerRadius)
    this.view.fill(COLORS.yard)
  }

  getBounds() {
    return this.view.getBounds()
  }

  flash(): void {
    const original = this.view.alpha
    this.view.alpha = 0.7
    setTimeout(() => {
      this.view.alpha = original
    }, YARD.flashMs)
  }
}

