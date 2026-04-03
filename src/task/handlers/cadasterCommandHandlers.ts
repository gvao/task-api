import { Task } from "../task.domain";

import { CommandBus } from "../../shared/commandBus";
import { EventBus } from "../../shared/event-bus";
import { Repository } from "../../shared/repository.interface";

import { MakeGetTaskById } from "./read/get-task-by-id.handler";
import { MakeGetTasks } from "./read/get-tasks.handle";

import { MakeCreateTaskHandler } from "./write/create-task.handle";
import { MakeRemoveTaskById } from "./write/remove-task-by-id.handle";

export function cadasterTaskCommandHandlers(commandBus: CommandBus, eventBus: EventBus, taskRepository: Repository<Task>) {
    commandBus.cadasterHandler("create-task", MakeCreateTaskHandler(taskRepository, eventBus))
    commandBus.cadasterHandler("get-tasks", MakeGetTasks(taskRepository))
    commandBus.cadasterHandler("get-task-by-id", MakeGetTaskById(taskRepository))
    commandBus.cadasterHandler("remove-task-by-id", MakeRemoveTaskById(taskRepository, eventBus))
}