import { BaseRepository } from "../../core/repository/base.respository";
import { userTable } from "../../db/schema";
import { NewUser } from "./auth.types";
import { eq } from "drizzle-orm";

export class UserRepository extends BaseRepository<typeof userTable, NewUser> {

    constructor () {
        super(userTable);
    }

    async registerUser (data: NewUser) {
        return await this.create(data);
    }
    async findUserById (id: string) {
        return await this.findById(id);
    }

    async findByEmail (email: string) {
        return await this.db.select().from(userTable).where(eq(userTable.email, email))
    }
    async updateUser (id: string, data: Partial<NewUser>) {
        return await this.update(id, data);
    }

    async deleteUser (id: string) {
        return await this.delete(id);
    }
}