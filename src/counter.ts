import { Text } from 'pixi.js'

export default class ScoreCounter {
  private value: number
  private readonly text: Text

  constructor(x: number, y: number, style?: Record<string, unknown>) {
    this.value = 0
    const mergedStyle = {
      fill: 0xffffff,
      fontSize: 22,
      fontFamily: 'Arial',
      fontWeight: '700',
      ...(style ?? {}),
    } as Record<string, unknown>
    this.text = new Text({
      text: 'Score: 0',
      style: mergedStyle,
    })
    this.text.position.set(x, y)
  }

  get view(): Text {
    return this.text
  }

  add(points: number = 1): void {
    this.value += points
    this.text.text = `Score: ${this.value}`
  }

  reset(): void {
    this.value = 0
    this.text.text = 'Score: 0'
  }
}
