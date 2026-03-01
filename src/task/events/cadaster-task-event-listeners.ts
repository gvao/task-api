import { EventBus } from "../../shared/event-bus"

export const cadasterTaskEventListeners = (eventBus: EventBus) => {
    eventBus.subscribe(event => {
        if (event.type === "task-created") {
            console.log("Task created:", event.payload)
        }
    })
}