import { CONFIG } from '../config.ts'

let ctx: AudioContext | null = null

export class AudioManager {
  private volume = CONFIG.audio.dingVolume

  private ensureCtx() {
    if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v))
  }

  playDing(freq = CONFIG.audio.dingFrequency) {
    this.ensureCtx()
    const osc = ctx!.createOscillator()
    const gain = ctx!.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, ctx!.currentTime)
    gain.gain.value = this.volume
    osc.connect(gain)
    gain.connect(ctx!.destination)
    const now = ctx!.currentTime
    osc.start(now)
    osc.stop(now + 0.12)
  }
}

