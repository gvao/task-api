import { CommandHandler } from "../../../shared/commandBus";
import { EventBus } from "../../../shared/event-bus";
import { Repository } from "../../../shared/repository.interface";
import { Task } from "../../task.domain";

export const MakeRemoveTaskById = (
    taskRepository: Repository<Task>,
    eventBus: EventBus
): CommandHandler => async (input: { id: string }) => {
    await taskRepository.removeById(input.id)
    eventBus.publish({ type: "task-removed", payload: { id: input.id } })
    return {
        message: `task removed by id: ${input.id}`
    }
}