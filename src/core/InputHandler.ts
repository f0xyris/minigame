export class InputHandler {
  public isDown = false
  public x = 0
  public y = 0

  private readonly canvas: HTMLCanvasElement
  private readonly getRenderSize: () => { w: number; h: number }

  constructor(canvas: HTMLCanvasElement, getRenderSize: () => { w: number; h: number }) {
    this.canvas = canvas
    this.getRenderSize = getRenderSize
    canvas.addEventListener('pointerdown', (e) => {
      this.isDown = true
      this.updateFromEvent(e)
    })
    canvas.addEventListener('pointermove', (e) => {
      if (!this.isDown) return
      this.updateFromEvent(e)
    })
    window.addEventListener('pointerup', () => (this.isDown = false))
    window.addEventListener('pointercancel', () => (this.isDown = false))
    window.addEventListener('blur', () => (this.isDown = false))
  }

  private updateFromEvent(e: PointerEvent) {
    const rect = this.canvas.getBoundingClientRect()
    const size = this.getRenderSize()
    this.x = (e.clientX - rect.left) * (size.w / rect.width)
    this.y = (e.clientY - rect.top) * (size.h / rect.height)
  }
}
