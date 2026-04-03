export type SaveRepository<T> = (entity: T) => Promise<void>
export type GetRepository<T> = (query?: { page?: number, limit?: number, startDate?: string, endDate?: string }) => Promise<T[]>
export type GetByIdRepository<T> = (idEntity: string) => Promise<T | undefined>
export type RemoveByIdRepository<T> = (idEntity: string) => Promise<void>

export interface Repository<T> {
    save: SaveRepository<T>,
    get: GetRepository<T>,
    getById: GetByIdRepository<T>,
    removeById: RemoveByIdRepository<T>
}