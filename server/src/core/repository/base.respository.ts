import { PgTable } from "drizzle-orm/pg-core";
import { db } from "../../db";
import { eq } from "drizzle-orm";

export abstract class BaseRepository<TTable extends PgTable<any>, TRow> {
    protected readonly db = db;
    protected readonly table: TTable;

    constructor (table: TTable) {
        this.table = table;
    }

    async findAll (): Promise<TRow[]> {
        // @ts-expect-error: Drizzle type inference limitation
        return this.db.select().from(this.table);
    }

    async findById (id: string): Promise<TRow | null> {
        console.log(id)
        // @ts-expect-error: Drizzle type inference limitation
        const result = await this.db.select().from(this.table).where(eq(this.table.id, id));

        return result[ 0 ] || null;
    }

    async create (data: Partial<TRow>) {
        // @ts-expect-error: Drizzle type inference limitation
        await this.db.insert(this.table).values(data).returning();
    }

    async update (id: string, data: Partial<TRow>): Promise<TRow | null> {
        // @ts-expect-error: Drizzle type inference limitation
        const [ updated ] = await this.db.update(this.table).set(data).where({ id }).returning();
        return updated || null;
    }

    async delete (id: string): Promise<boolean> {
        // @ts-expect-error: Drizzle type inference limitation
        const result = await this.db.delete(this.table).where({ id }).returning();
        return result.length > 0;
    }
}