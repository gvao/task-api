import { beforeAll, describe, expect, it } from "vitest";
import { createDatabase } from "./postgres";
import { IDatabase } from "pg-promise";
import { IClient } from "pg-promise/typescript/pg-subset";
import { runMigrations } from "./migrations/migrate.ts";

describe.skip("Postgres", () => {
    let db: IDatabase<{}, IClient>

    beforeAll(async () => {
        db = createDatabase()
        try {
            // await runMigrations()
            await db.$pool.connect()
            console.log("Connected to the database")
        } catch (error) {
            console.error("Failed to connect to the database:", error)
        }
    })

    it.skip("should connect to the database", async () => {
        const { rows } = await db.query("SELECT * FROM migrations")
        expect(rows).toBeDefined()
        expect(Array.isArray(rows)).toBe(true)
        expect(rows).toHaveLength(1)
    });

    it("create first table", async () => {

    })

})