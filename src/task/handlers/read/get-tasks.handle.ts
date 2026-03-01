import { Task } from "../../task.domain";
import { GetRepository, GetByIdRepository } from "../../../shared/repository.interface";
import { CommandHandler } from "../../../shared/commandBus";

type GetTasks = CommandHandler

export const MakeGetTasks = (
    taskRepository: { get: GetRepository<Task>, getById: GetByIdRepository<Task> }
): GetTasks => async (query = {}) => {
    const tasks = await taskRepository.get()
    return tasks
}

