import { createDatabase } from "../postgres.ts";
import { IDatabase } from "../database.interface"
import fs from "node:fs/promises";
import path from "node:path";

const __dirname = path.dirname(new URL(import.meta.url).pathname)
const [firstFile, ...sqlFiles] = await getMigrationFiles(__dirname)

// const migrationsTable = await createMigrationsTable()


const createMigrateFunction = (database: IDatabase) => async function (fileNames: string[] = sqlFiles) {

    for (const file of fileNames) {
        const filePath = path.join(__dirname, file)
        const number = Number(file.slice(0, 3))
        const fileName = file.replace(".sql", "")
        const query = await getQueryFromFile(filePath)

        // if (exists) {
        //     await database.exec(query)
        //     await migrationsTable.insert(fileName)

        //     console.log(`Migration ${fileName} applied successfully.`)
        // }
    }
}

type MigrationItem = {
    name: string,
    created_at: Date
}

// async function createMigrationsTable(database: IDatabase) {
//     const items: MigrationItem[] = await database.query(`SELECT * FROM migrations`)
//         .catch(async error => {
//             console.error("Failed to query migrations table:", error)
//         })

//     return {
//         async insert(name: string) {
//             await database.query(`INSERT INTO migrations (name) VALUES ($1)`, [name])
//         },
//         notExists(name: string) {
//             return !items.some((item) => item.name === name)
//         }
//     }
// }

async function getQueryFromFile(filePath: string) {
    const query = fs.readFile(filePath, "utf-8")
    return query
}

async function getMigrationFiles(path: string) {
    const files = await fs.readdir(path)
    const sqlFiles = files.filter(file => file.endsWith(".sql"))
    return sqlFiles
}
