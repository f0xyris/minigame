import { Application, Container, Graphics } from 'pixi.js'
import { CONFIG } from '../config.ts'
import { EventBus } from './EventBus.ts'
import { Hero } from '../entities/Hero.ts'
import { Animal } from '../entities/Animal.ts'
import { Yard } from '../entities/Yard.ts'
import ScoreCounter from '../ui/ScoreCounter.ts'
import { distance } from '../utils/math.ts'
import { Spawner } from './Spawner.ts'
import { InputHandler } from './InputHandler.ts'
import { AudioManager } from './AudioManager.ts'

export type GameEvents = {
  animalDelivered: { count: number }
}

export class Game {
  public readonly scene = new Container()
  public readonly ui = new Container()

  private readonly background = new Graphics()
  private readonly yard = new Yard()
  private readonly hero: Hero
  private readonly animals: Animal[] = []
  private readonly heroGroup: Animal[] = []
  private readonly bus = new EventBus<GameEvents>()
  private readonly score = new ScoreCounter(16, 12)
  private readonly audio = new AudioManager()
  private spawner!: Spawner
  private input!: InputHandler
  private readonly app: Application
  private accumulatorMs = 0
  private readonly fixedDtMs = 1000 / 120 // 120 Hz physics for smoother motion
  private readonly maxStepsPerFrame = 5

  constructor(app: Application) {
    this.app = app
    this.scene.addChild(this.background)
    this.scene.addChild(this.yard.view)
    this.hero = new Hero(120, app.renderer.height * 0.5)
    this.scene.addChild(this.hero.view)
    const animalsLayer = new Container()
    this.scene.addChild(animalsLayer)

    this.ui.addChild(this.score.view)

    this.input = new InputHandler(app.canvas, () => ({ w: app.renderer.width, h: app.renderer.height }))

    this.spawner = new Spawner(animalsLayer, () => ({ w: app.renderer.width, h: app.renderer.height }), this.yard.view, this.animals)

    this.bus.on('animalDelivered', ({ count }) => {
      this.score.add(count)
      this.yard.flash()
      this.audio.playDing()
    })

    this.layout()
    this.spawner.initialSpawn()
    this.spawner.startLoop()
  }

  layout() {
    this.background.clear()
    this.background.rect(0, 0, this.app.renderer.width, this.app.renderer.height)
    this.background.fill(CONFIG.colors.background)

    this.yard.layout(this.app.renderer.width, this.app.renderer.height)
  }

  update(dtMs: number) {
    const clamped = Math.min(dtMs, 50)
    this.accumulatorMs += clamped
    let steps = 0
    while (this.accumulatorMs >= this.fixedDtMs && steps < this.maxStepsPerFrame) {
      this.step(this.fixedDtMs)
      this.accumulatorMs -= this.fixedDtMs
      steps++
    }
    if (steps === 0) {
      this.step(clamped)
      this.accumulatorMs = 0
    }
    this.yard.update(dtMs)
  }

  private step(dtMs: number) {
    if (this.input.isDown) {
      this.hero.targetX = this.input.x
      this.hero.targetY = this.input.y
    }
    this.hero.update(dtMs)

    if (CONFIG.debug.enabled) {
      const dbg = (this.ui.getChildByName('dbg') as Graphics) || new Graphics({ label: 'dbg' })
      if (!dbg.parent) this.ui.addChild(dbg)
      dbg.clear()
      dbg.circle(this.hero.view.x, this.hero.view.y, CONFIG.gameplay.followRadius)
      dbg.stroke({ color: 0xffffff, alpha: 0.2, width: 1 })
    }

    for (const a of this.animals) {
      if (a.state !== 'follow' && this.heroGroup.length < CONFIG.gameplay.maxGroup) {
        if (distance(a.view.x, a.view.y, this.hero.view.x, this.hero.view.y) <= CONFIG.gameplay.followRadius) {
          a.follow()
          this.heroGroup.push(a)
        }
      }
    }

    const chain = this.heroGroup.slice(0, CONFIG.gameplay.maxGroup)
    chain.forEach((a, i) => {
      const leader = i === 0 ? { x: this.hero.view.x, y: this.hero.view.y } : { x: chain[i - 1].view.x, y: chain[i - 1].view.y }
      a.chase(leader.x, leader.y, dtMs)
    })

    for (const a of this.animals) a.patrol(() => this.randomSpawnPoint(), dtMs)

    for (let i = chain.length - 1; i >= 0; i--) {
      const a = chain[i]
      if (this.yardContains(a.view.x, a.view.y)) {
        this.removeAnimal(a)
        this.bus.emit('animalDelivered', { count: 1 })
      }
    }
  }

  private yardContains(x: number, y: number): boolean {
    const b = this.yard.getBounds()
    return x >= b.x && y >= b.y && x <= b.x + b.width && y <= b.y + b.height
  }

  private removeAnimal(a: Animal) {
    const idx = this.animals.indexOf(a)
    if (idx >= 0) this.animals.splice(idx, 1)
    const gi = this.heroGroup.indexOf(a)
    if (gi >= 0) this.heroGroup.splice(gi, 1)
    a.view.destroy()
  }

  private randomSpawnPoint() {
    const margin = 32
    let x = 0
    let y = 0
    const b = this.yard.getBounds()
    do {
      x = Math.random() * (this.app.renderer.width - margin * 2) + margin
      y = Math.random() * (this.app.renderer.height - margin * 2) + margin
    } while (x > b.x - 32)
    return { x, y }
  }
}
