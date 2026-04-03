import { Repository } from "../../../shared/repository.interface"
import { Task } from "../../task.domain"

const tasksList: Set<Task> = new Set()

export type TaskRepository = Repository<Task>

const getTasksInArray = () => Array.from(tasksList.values())

export function createRepositoryInMemory(): TaskRepository {
    return {
        async save(task: Task) { tasksList.add(task) },
        async get(query): Promise<Task[]> {
            const { page = 1, limit = 10, startDate = new Date().toDateString(), endDate = new Date().toDateString() } = query || {}
            const tasks = getTasksInArray()
            const start = (page - 1) * limit
            const end = start + limit
            let filteredTasks = tasks
            const result = []

            for (const task of filteredTasks) {
                const initialDateTimeStamp = new Date(startDate!).getTime()
                const endDateTimeStamp = new Date(endDate!).getTime()
                const taskDateTimeStamp = task.date.getTime()
                const isAfterInitialDate = initialDateTimeStamp <= taskDateTimeStamp
                const isBeforeEndDate = taskDateTimeStamp <= endDateTimeStamp

                if (isAfterInitialDate && isBeforeEndDate) result.push(task)

            }

            return result.slice(start, end)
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