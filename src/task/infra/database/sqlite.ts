import path from "node:path"
import { DatabaseSync } from "node:sqlite"
import { IDatabase } from "../../../shared/infra/database/database.interface"

const __dirname = new URL(".", import.meta.url).pathname

const pathName = path.resolve(__dirname, "database.db")
console.log("pathName", pathName)

const sqlite = new DatabaseSync(pathName)

export const createDatabaseSqlite = (): IDatabase => ({
    exec: async (sql: string, params?: any[]) => {
        if (params) {
            sqlite.prepare(sql).run(...params)
        } else {
            sqlite.exec(sql)
        }
    },

    query: async (sql: string, params?: any[]) => {
        const prepare = sqlite.prepare(sql)
        if (params) {
            return prepare.all(...params)
        } else {
            return prepare.all()
        }
    }

})
