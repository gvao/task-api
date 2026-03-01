import { Repository } from "../../../shared/repository.interface"
import { EventBus } from "../../../shared/event-bus"
import { createTask, Task, TaskCreateDTO } from "../../task.domain"
import { CommandHandler } from "../../../shared/commandBus"

export const MakeCreateTaskHandler = (
    TaskRepository: Repository<Task>,
    eventBus: EventBus,
): CommandHandler => async ({ title, dateISOString }: TaskCreateDTO) => {
    const task = createTask({ title, dateISOString })
    TaskRepository.save(task)
        .catch(error => { throw new Error(error) })
        .finally(() => {
            eventBus.publish({ type: "task-created", payload: task })
        })

    return task
}