type BindValue = string | number | null | ArrayBuffer | Uint8Array;
type SqlCursor = {
  toArray(): Record<string, unknown>[];
  one(): Record<string, unknown>;
  rowsWritten: number;
};

interface SqlStorage {
  exec(query: string, ...values: BindValue[]): SqlCursor;
  databaseSize: number;
}

interface DurableStorage {
  sql: SqlStorage;
  transactionSync<T>(callback: () => T): T;
}

export class CloudflareSqlDatabase {
  readonly isCloudflare = true;

  constructor(
    private readonly storage: DurableStorage,
  ) {}

  prepare(query: string) {
    return {
      all: (...values: BindValue[]) => this.storage.sql.exec(query, ...values).toArray(),
      get: (...values: BindValue[]) => this.storage.sql.exec(query, ...values).toArray()[0],
      run: (...values: BindValue[]) => {
        const cursor = this.storage.sql.exec(query, ...values) as SqlCursor;
        cursor.toArray();
        const inserted = this.storage.sql.exec("SELECT last_insert_rowid() AS id").one() as { id: number };
        return { changes: cursor.rowsWritten, lastInsertRowid: inserted.id };
      },
    };
  }

  exec(query: string) {
    const cursor = this.storage.sql.exec(query) as SqlCursor;
    cursor.toArray();
  }

  transaction<T>(callback: () => T) {
    return () => this.storage.transactionSync(callback);
  }

  get databaseSize(): number {
    return this.storage.sql.databaseSize;
  }
}
