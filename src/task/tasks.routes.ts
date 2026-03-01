export const taskRoutesCommands = {
    "create-task": {},
    "get-tasks": {},
    "get-task-by-id": {},
    "remove-task-by-id": {}
} as const

export type CommandName = keyof typeof taskRoutesCommands