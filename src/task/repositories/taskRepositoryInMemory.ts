import { Repository } from "../../shared/repository.interface"
import { Task } from "../task.domain"

const tasksList: Set<Task> = new Set()

export type TaskRepository = Repository<Task>

const getTasksInArray = () => Array.from(tasksList.values())

export function createRepositoryInMemory(): TaskRepository {
    return {
        async save(task: Task) { tasksList.add(task) },
        async get() {
            return getTasksInArray()
        },
        async getById(id) {
            const tasks = getTasksInArray()
            return tasks.find(task => task.id === id)
        },
        async removeById(id) {
            const tasks = getTasksInArray()
            const task = tasks.find(task => task.id === id)
            tasksList.delete(task!)
        }
    }

}