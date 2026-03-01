export type HttpAdapter = (execute: ExecuteHandler) => (req: Request, res: Response) => Promise<void>

export type RequestInput = Record<string, unknown> & any & {
    originalUrl: string,
    host: string,
    protocol: string,
    method: string,
}

export type ResponseOutput = {
    status: number,
    result?: Record<string, unknown> | unknown
}

export type ExecuteHandler = (input: RequestInput) => Promise<ResponseOutput>