## Herdsman — Mini-game Prototype (TypeScript + PixiJS)

A simple 2D prototype where the player (red circle) herds animals (white circles) into a yard (yellow area) on a green field. Built with Vite, TypeScript, and PixiJS.

### Features (AC)

- **Game field**: green background; responsive to window resize.
- **Main Hero**: red circle; click or hold LMB to move toward cursor while held.
- **Animals**: white circles spawning at random positions; initial 5–10.
- **Yard**: yellow area on the right; reaching it increments score and flashes.
- **Score UI**: top-left, updates on successful deliveries (ding sound).
- **Follow behavior**: animals near the hero follow in a chain; **max group size is 5**.
- **Spawn generator**: periodically spawns animals at random times/positions (avoids yard), with a **configurable max total**.
- **Patrol behavior**: non-following animals wander between random targets.
- **DEBUG overlay**: follow radius visualization.

### Quick Start

```bash
npm i
npm run dev
# open the printed local URL in your browser

# Production build
npm run build
npm run preview
```

### Controls

- Click to set a target.
- Hold left mouse button to make the hero continuously follow the cursor.
- Animals within a follow radius join the group (up to 5). Deliver them into the yard to score.

### Tech Stack

- **Language**: TypeScript (strict mode)
- **Renderer**: PixiJS 8
- **Bundler/Dev**: Vite

### Project Structure

```
src/
  config.ts                # CONFIG (colors, yard, spawn, gameplay, audio, debug)
  main.ts                  # Thin bootstrap (init Pixi, create Game, wire ticker)
  style.css                # Fullscreen canvas + UI overlay

  core/
    Game.ts               # Orchestrates update, input, spawn, scoring, layout
    EventBus.ts           # Observer with on/off/once
    InputHandler.ts       # Pointer state + world coords mapping
    Spawner.ts            # Initial/random spawn with strategy hook
    AudioManager.ts       # WebAudio wrapper (ding, volume)

  entities/
    Hero.ts               # Player hero (target + dt movement)
    Animal.ts             # Animal with simple state (idle/follow)
    Yard.ts               # Destination with flash fade + contains()

  ui/
    ScoreCounter.ts       # HUD score

  utils/
    math.ts               # distance, moveTowards, scaleSpeedPxPerSec

index.html                 # Mount point; loads src/main.ts
```

### Configuration

See `src/config.ts`. Unified `CONFIG` object contains:

- `colors`: background, hero, animal, yard
- `yard`: margin, widthMin, widthRatio, cornerRadius, flashMs
- `spawn`: enabled, intervalMinS/MaxS, maxTotal, initialMin/Max
- `gameplay`: hero/animal/patrol speeds (px/s), radii, followRadius, maxGroup
- `audio`: dingVolume, dingFrequency
- `debug`: enabled

### Architecture Overview

- **Bootstrap**: `src/main.ts` initializes Pixi and constructs `Game`.
- **Game**: central orchestrator, holds `scene`, `ui`, `InputHandler`, `Spawner`, and entities.
- **Loop**: `Game.update(dt)` handles input-driven targeting, acquisition into `heroGroup`, chain movement, patrol, delivery, events, audio, and yard flash; `Game.layout()` handles resize.
- **Decoupling**: `EventBus` emits `animalDelivered`, `ScoreCounter` updates via handler; `AudioManager` plays a short ding.

### OOP & SOLID

- **SRP**: separation of responsibilities (Hero/Animal/Yard, Input, Spawner, Audio, UI, Game).
- **OCP**: behavior and balance are controlled via `CONFIG` and spawn strategies; add new systems without modifying existing modules.
- **LSP/ISP**: composition over inheritance; minimal public APIs.
- **DIP**: `Game` depends on abstractions (EventBus, AudioManager); UI updates via events.

### Patterns & Best Practices

- **Observer**: `EventBus` (`on/off/once`).
- **State**: `Animal` — `idle`/`follow`.
- **Strategy**: `Spawner` supports strategy swapping.
- **Data-driven config**: all parameters live in `CONFIG`.
- **Pure utilities**: `utils/math.ts`.
