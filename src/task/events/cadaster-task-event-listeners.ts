import { EventBus } from "../../shared/event-bus"

export const cadasterTaskEventListeners = (eventBus: EventBus) => {

    eventBus.subscribe(console.log)

    // eventBus.subscribe(event => {
    //     if (event.type === "task-created") console.log("Task created:", event.payload)
    // })

    // eventBus.subscribe(event => {
    //     if (event.type === "task-removed") console.log("Task removed:", event.payload)
    // })

}