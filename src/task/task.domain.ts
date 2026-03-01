export type Task = {
    id: string
    title: string
    date: Date,
}

export type TaskCreateDTO = & Pick<Task, "title"> & { dateISOString: string }

export const createTask = ({ title, dateISOString }: TaskCreateDTO): Task => ({
    id: crypto.randomUUID(),
    title,
    date: new Date(dateISOString),
})