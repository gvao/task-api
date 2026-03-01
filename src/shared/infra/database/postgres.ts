import pgPromise from "pg-promise";
import { config } from "dotenv"

config()

const pgp = pgPromise();

const user = process.env.PG_USER || "pg_user";
const password = process.env.PG_PASSWORD || "pg_password";
const host = process.env.PG_HOST || "localhost"
const port = process.env.PG_PORT || 5432 


export const createDatabase = (databaseName: string = process.env.PG_DATABASE || "postgres") => {
    const connectionString = `postgres://${user}:${password}@${host}:${port}/${databaseName}`;
    return pgp(connectionString);
}

