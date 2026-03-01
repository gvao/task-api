import Express from "express"
import { createServer } from "./shared/infra/server"
import { CreateCommandBus, } from "./shared/commandBus"
import { createEventBus } from "./shared/event-bus"
import { createTaskRouter } from "./task/infra/make-task.router"
import { createRepositoryInMemory } from "./task/repositories/taskRepositoryInMemory"
import { cadasterTaskCommandHandlers } from "./task/handlers/cadasterCommandHandlers"
import { cadasterTaskEventListeners } from "./task/events/cadaster-task-event-listeners"

export function bootstrap() {
    let _server: any

    const server = createServer()
    const commandBus = CreateCommandBus()
    const eventBus = createEventBus()
    const taskRepository = createRepositoryInMemory()

    // cadasterTaskEventListeners(eventBus)
    cadasterTaskCommandHandlers(commandBus, eventBus, taskRepository)

    server.use("/tasks", createTaskRouter(commandBus))

    return {
        start: async (port = 3000, callback?: () => void) => { _server = server.listen(port, callback) },
        stop: async (callback?: () => void) => _server.close(callback)
    }
}