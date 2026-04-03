import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { bootstrap } from "./bootstrap";
import { CommandName } from "./task/tasks.routes";

describe("bootstrap", () => {
    const system = bootstrap()
    const PORT = 4000
    const URI = `http://localhost:${PORT}`

    const taskAPI = {
        url: `${URI}/tasks`,
        async call(path: `/${CommandName}` | `/${CommandName}/${string}`, body?: Record<string, unknown>) {
            return await fetch(`${taskAPI.url}${path}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
        }
    }

    beforeAll(async () => {
        await system.start(PORT)
    })

    describe("task end point", () => {
        let taskFakeId: string

        it("create tasks", async () => {
            const fakeData = [
                { title: "any_task1", date: new Date("2026-01-01T16:29:07.770Z") },
                { title: "any_task2", date: new Date("2026-02-10T16:29:07.770Z") },
                { title: "any_task3", date: new Date("2026-02-15T16:29:07.770Z") },
                { title: "any_task4", date: new Date("2026-02-20T16:29:07.770Z") },
                { title: "any_task5", date: new Date("2026-03-28T16:29:07.770Z") },
            ]

            const responses = await Promise.all(fakeData.map(data => taskAPI.call("/create-task", { title: data.title, date: data.date.toISOString() })))
            expect(responses[0].status).toBe(200)
        })

        it("get tasks", async () => {
            const response = await taskAPI.call("/get-tasks", {
                page: 1,
                limit: 10,
                startDate: new Date("2026-02-01").toISOString(),
                endDate: new Date("2026-02-28").toISOString(),
            })
            expect(response.status).toBe(200)
            const result = await response.json()
            expect(result).toHaveLength(3)
            taskFakeId = result[0].id
        })

        it("get task by id", async () => {
            const response = await taskAPI.call(`/get-task-by-id`, { id: taskFakeId })
            expect(response.status).toBe(200)
            const task = await response.json()
            expect(task.id).toBe(taskFakeId)
        })

        it("remove task", async () => {
            const response = await taskAPI.call(`/remove-task-by-id`, { id: taskFakeId })
            expect(response.status).toBe(200)
            const responseGet = await taskAPI.call(`/get-task-by-id`, { id: taskFakeId })
            const task = await responseGet.json()
            expect(task).toBeNull()
        })

    })

    afterAll(async () => { await system.stop() })
})

