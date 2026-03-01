type DomainEvent = { type: string, payload: unknown }

type DomainEventListener = (event: DomainEvent) => void

export interface EventBus {
    publish(event: DomainEvent): void
    subscribe(listener: DomainEventListener): void
}

export function createEventBus(): EventBus {
    const listeners: Set<DomainEventListener> = new Set()

    return {
        publish(event: DomainEvent) {
            listeners.forEach(handler => handler(event))
        },
        subscribe(handler: DomainEventListener) {
            listeners.add(handler)
        }
    }
}
