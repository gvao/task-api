import Express from "express";


export const createServer = () => {
    const app = Express()
    app.use(Express.json())
    
    return app
} 