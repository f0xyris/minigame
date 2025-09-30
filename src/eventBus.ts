export type GameEvents = {
  animalDelivered: { count: number }
}

type Listener<T> = (payload: T) => void

export class EventBus<EvMap extends Record<string, unknown>> {
  private readonly listeners: Map<keyof EvMap, Set<Listener<any>>> = new Map()

  on<K extends keyof EvMap>(event: K, cb: Listener<EvMap[K]>): () => void {
    const set = this.listeners.get(event) ?? new Set()
    set.add(cb as Listener<any>)
    this.listeners.set(event, set)
    return () => set.delete(cb as Listener<any>)
  }

  emit<K extends keyof EvMap>(event: K, payload: EvMap[K]): void {
    const set = this.listeners.get(event)
    if (!set) return
    for (const cb of set) cb(payload)
  }
}

