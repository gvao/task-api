import { Request, Response } from "express";
import { ExecuteHandler, HttpAdapter, RequestInput } from "../http-adapter.type";

export const expressHttpAdapter = (execute: ExecuteHandler) => async (req: Request, res: Response) => {
    const {
        body, params, query, headers,
        originalUrl, host, protocol, method
    } = req

    const input = {
        ...Object.fromEntries(Object.entries(params)) as RequestInput["params"],
        ...Object.fromEntries(Object.entries(query)) as RequestInput["query"],
        ...headers as RequestInput["headers"],
        ...body,
        originalUrl,
        host,
        protocol,
        method,
    }
    const { status, result } = await execute(input)

    res.status(status).json(result)
}

