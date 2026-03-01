import { CommandName } from "../task/tasks.routes"

export type CommandHandler = (payload: any) => Promise<unknown>

export interface CommandBus {
    dispatch(command: CommandName, payload: any): unknown
    cadasterHandler(command: CommandName, handler: CommandHandler): void
}

export function CreateCommandBus(): CommandBus {
    const commandHandlers: Map<string, CommandHandler> = new Map()

    return {
        dispatch(command: CommandName, payload: any) {
            const handler = commandHandlers.get(command)
            if (!handler) {
                throw new Error(`No handler for command ${command}`)
            }
            return handler(payload)
        },

        cadasterHandler(command: CommandName, handler: CommandHandler) {
            if (commandHandlers.has(command)) {
                throw new Error(`Command ${command} already has a handler`)
            }
            commandHandlers.set(command, handler)
        }
    }

}

