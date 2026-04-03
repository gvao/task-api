export type Task = {
    id: string
    title: string
    date: Date,
}

export type TaskCreateDTO = & Pick<Task, "title"> & { date: string }

const validDate = (date: Date) => !isNaN(date.getTime())

export const createTask = ({ title, date }: TaskCreateDTO): Task => {

    if (!validDate(new Date(date))) throw new Error("Invalid date")

    return {
        id: crypto.randomUUID(),
        title,
        date: new Date(date),
    }
}
