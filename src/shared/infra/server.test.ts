import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Server } from "node:http"

describe.skip("index", () => {
    let _server: Server | null = null
    beforeAll(async () => {
        const { createServer } = await import("./server")    
        _server = createServer().listen(3000, () => {
            console.log("Server is running on port 3000")
        })

        new Promise(resolve => _server?.on("listening", resolve))
    })
    
    afterAll(async () => {
        _server?.close()
    })
})