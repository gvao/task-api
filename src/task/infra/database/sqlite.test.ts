import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createDatabaseSqlite } from "./sqlite";

describe("sqlite", () => {
    const sqlite = createDatabaseSqlite()
    beforeAll(() => {
        sqlite.exec(
            `
            CREATE TABLE IF NOT EXISTS migrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL
            )
            `
        )
    })

    it("insert migration record", () => {
        expect(() => {
            sqlite.exec(`INSERT INTO migrations (name) VALUES (?)`, ["migration-1"])
        }).not.toThrow()
    })

    it("", async () => {
        const result = await sqlite.query(`SELECT * FROM migrations`)
        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            id: 1,
            name: "migration-1"
        })
    })

    afterAll(() => {
        sqlite.exec(`DROP TABLE IF EXISTS migrations`)
    })
})