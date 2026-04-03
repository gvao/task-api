import { Task } from "../../task.domain";
import { GetRepository, GetByIdRepository } from "../../../shared/repository.interface";
import { CommandHandler } from "../../../shared/commandBus";

type GetTasks = CommandHandler

export const MakeGetTasks = (
    taskRepository: { get: GetRepository<Task>, getById: GetByIdRepository<Task> }
): GetTasks => async ({ page= 1, limit = 10, startDate, endDate}) => {
    const tasks = await taskRepository.get({ page, limit, startDate, endDate })
    return tasks
}

