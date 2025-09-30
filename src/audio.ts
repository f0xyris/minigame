import { AUDIO } from './config.ts'

let ctx: AudioContext | null = null

export function ding(): void {
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(AUDIO.dingFrequency, ctx.currentTime)
  gain.gain.value = AUDIO.dingVolume
  osc.connect(gain)
  gain.connect(ctx.destination)
  const now = ctx.currentTime
  osc.start(now)
  osc.stop(now + 0.12)
}

