export interface IDatabase {
    exec: (sql: string, params?: any[]) => Promise<void>
    query: (sql: string, params?: any[]) => Promise<any[]>
}