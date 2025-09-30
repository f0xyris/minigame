import { Text } from 'pixi.js' 

export default class ScoreCounter {
  private valueNum = 0
  private readonly textObj: Text

  constructor(x: number, y: number) {
    this.textObj = new Text({
      text: 'Score: 0',
      style: { fill: 0xffffff, fontSize: 22, fontFamily: 'Arial', fontWeight: '700' },
    })
    this.textObj.position.set(x, y)
  }

  get view(): Text { return this.textObj }
  get value(): number { return this.valueNum }

  add(points = 1) {
    this.valueNum += points
    this.updateLabel()
  }

  reset() { this.valueNum = 0; this.updateLabel() }

  private updateLabel() { this.textObj.text = `Score: ${this.valueNum}` }
}



