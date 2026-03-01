import { Router } from "express"
import { expressHttpAdapter } from "../../shared/infra/express-adapter"
import { CommandBus } from "../../shared/commandBus"
import { CommandName, taskRoutesCommands } from "../tasks.routes"

export function createTaskRouter(commandBus: CommandBus) {
    const router = Router()
    const commandNames = Object.keys(taskRoutesCommands) as CommandName[]

    for (let commandName of commandNames) {
        router.post(`/${commandName}`, expressHttpAdapter(sendInputToCommandBus(commandBus, commandName)))
    }

    return router
}

const sendInputToCommandBus = (commandBus: CommandBus, commandName: CommandName) => async (input: any) => {
    return {
        status: 200,
        result: await commandBus.dispatch(commandName, input)

    }
}