export type Listener<T> = (payload: T) => void

export class EventBus<EvMap extends Record<string, unknown>> {
  private readonly listeners = new Map<keyof EvMap, Set<Listener<any>>>()

  on<K extends keyof EvMap>(event: K, cb: Listener<EvMap[K]>): () => void {
    const set = this.listeners.get(event) ?? new Set()
    set.add(cb as Listener<any>)
    this.listeners.set(event, set)
    return () => this.off(event, cb as Listener<any>)
  }

  off<K extends keyof EvMap>(event: K, cb: Listener<EvMap[K]>): void {
    const set = this.listeners.get(event)
    if (!set) return
    set.delete(cb as Listener<any>)
  }

  once<K extends keyof EvMap>(event: K, cb: Listener<EvMap[K]>): () => void {
    const wrap = (payload: EvMap[K]) => {
      this.off(event, wrap as Listener<any>)
      ;(cb as Listener<any>)(payload)
    }
    return this.on(event, wrap as Listener<any>)
  }

  emit<K extends keyof EvMap>(event: K, payload: EvMap[K]): void {
    const set = this.listeners.get(event)
    if (!set) return
    for (const cb of set) cb(payload)
  }
}

