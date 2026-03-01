import { CommandBus } from "../../shared/commandBus";
import { EventBus } from "../../shared/event-bus";
import { MakeGetTaskById } from "./read/get-task-by-id.handler";
import { MakeGetTasks } from "./read/get-tasks.handle";
import { TaskRepository } from "../repositories/taskRepositoryInMemory";
import { MakeCreateTaskHandler } from "./write/create-task.handle";
import { MakeRemoveTaskById } from "./write/remove-task-by-id.handle";

export function cadasterTaskCommandHandlers(commandBus: CommandBus, eventBus: EventBus, taskRepository: TaskRepository) {
    commandBus.cadasterHandler("create-task", MakeCreateTaskHandler(taskRepository, eventBus))
    commandBus.cadasterHandler("get-tasks", MakeGetTasks(taskRepository))
    commandBus.cadasterHandler("get-task-by-id", MakeGetTaskById(taskRepository))
    commandBus.cadasterHandler("remove-task-by-id", MakeRemoveTaskById(taskRepository, eventBus))
}