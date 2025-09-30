import './style.css'
import { Application } from 'pixi.js'
import { Game } from './core/Game.ts'

const appContainer = document.querySelector<HTMLDivElement>('#app')!
appContainer.innerHTML = ''

const app = new Application()
await app.init({
  background: '#003300',
  resizeTo: window,
  antialias: true,
})
appContainer.appendChild(app.canvas)

const game = new Game(app)
app.stage.addChild(game.scene)
app.stage.addChild(game.ui)

window.addEventListener('resize', () => game.layout())
app.ticker.add(({ deltaMS }) => game.update(deltaMS))

