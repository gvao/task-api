import { GetRepository, GetByIdRepository } from "../../../shared/repository.interface"
import { Task } from "../../task.domain"

type GetTaskById = (props: { id: string }) => Promise<Task | null>

export const MakeGetTaskById = (
    taskRepository: { get: GetRepository<Task>, getById: GetByIdRepository<Task> }
): GetTaskById => async ({ id }) => {
    const task = await taskRepository.getById(id)
    return task || null
}
