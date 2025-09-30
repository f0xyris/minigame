export const DEBUG = true

export const COLORS = {
  background: 0x1e7f1e,
  hero: 0xff3b30,
  animal: 0xffffff,
  yard: 0xffd94a,
} as const

export const YARD = {
  margin: 24,
  widthMin: 120,
  widthRatio: 0.15,
  cornerRadius: 16,
  flashMs: 120,
}

export const SPAWN = {
  enabled: true,
  initialMin: 5,
  initialMax: 10,
  maxTotal: 30,
  intervalMinS: 1.5,
  intervalMaxS: 4.0,
}

export const GAMEPLAY = {
  heroSpeed: 660,
  animalSpeed: 270,
  patrolSpeed: 180,
  followRadius: 90,
  maxGroup: 5,
  heroRadius: 18,
  animalRadius: 12,
  catchUpThreshold: 120,
  catchUpMaxMultiplier: 3,
}

export type ReadonlyColor = typeof COLORS[keyof typeof COLORS]

export const AUDIO = {
  dingVolume: 0.2,
  dingFrequency: 880,
}

export const CONFIG = {
  colors: COLORS,
  yard: YARD,
  spawn: SPAWN,
  gameplay: GAMEPLAY,
  audio: AUDIO,
  debug: { enabled: DEBUG },
} as const


