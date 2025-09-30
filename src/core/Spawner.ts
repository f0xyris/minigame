import { Container, Graphics } from 'pixi.js'
import { CONFIG } from '../config.ts'
import { Animal } from '../entities/Animal.ts'

export type SpawnStrategy = (w: number, h: number, yardBounds: ReturnType<Graphics['getBounds']>) => { x: number; y: number }

export const randomStrategy: SpawnStrategy = (w, h, yardBounds) => {
  const margin = 32
  let x = 0
  let y = 0
  do {
    x = Math.random() * (w - margin * 2) + margin
    y = Math.random() * (h - margin * 2) + margin
  } while (x > yardBounds.x - 32)
  return { x, y }
}

export class Spawner {
  private timer: number | null = null
  private readonly layer: Container
  private readonly getBounds: () => { w: number; h: number }
  private readonly yardView: Graphics
  private readonly animals: Animal[]
  private strategy: SpawnStrategy

  constructor(layer: Container, getBounds: () => { w: number; h: number }, yardView: Graphics, animals: Animal[], strategy: SpawnStrategy = randomStrategy) {
    this.layer = layer
    this.getBounds = getBounds
    this.yardView = yardView
    this.animals = animals
    this.strategy = strategy
  }

  initialSpawn() {
    const count = Math.floor(CONFIG.spawn.initialMin + Math.random() * (CONFIG.spawn.initialMax - CONFIG.spawn.initialMin + 1))
    for (let i = 0; i < count; i++) this.spawnOne()
  }

  spawnOne() {
    const size = this.getBounds()
    const b = this.yardView.getBounds()
    const p = this.strategy(size.w, size.h, b)
    const patrol = this.strategy(size.w, size.h, b)
    const a = new Animal(p.x, p.y, patrol.x, patrol.y)
    this.layer.addChild(a.view)
    this.animals.push(a)
  }

  startLoop() {
    if (!CONFIG.spawn.enabled) return
    const schedule = () => {
      if (this.animals.length >= CONFIG.spawn.maxTotal) return
      const delay = (CONFIG.spawn.intervalMinS + Math.random() * (CONFIG.spawn.intervalMaxS - CONFIG.spawn.intervalMinS)) * 1000
      this.timer = window.setTimeout(() => {
        if (this.animals.length < CONFIG.spawn.maxTotal) this.spawnOne()
        schedule()
      }, delay)
    }
    schedule()
  }

  stopLoop() {
    if (this.timer) window.clearTimeout(this.timer)
    this.timer = null
  }
}
