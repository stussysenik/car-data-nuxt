declare module 'node:sqlite' {
  interface StatementSync {
    run(...params: unknown[]): { changes: number; lastInsertRowid: number | bigint }
    get(...params: unknown[]): unknown
    all(...params: unknown[]): unknown[]
  }

  interface Transaction {
    commit(): void
    rollback(): void
  }

  class DatabaseSync {
    constructor(path: string)
    exec(sql: string): void
    prepare(sql: string): StatementSync
    transaction(fn: () => void): Transaction
    close(): void
  }

  export { DatabaseSync }
}
