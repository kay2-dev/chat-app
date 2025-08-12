import { BaseRepository } from "../../core/repository/base.respository";
import { userTable } from "../../db/schema";
import { NewUser } from "./auth.types";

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

    async updateUser (id: string, data: Partial<NewUser>) {
        return await this.update(id, data);
    }

    async deleteUser (id: string) {
        return await this.delete(id);
    }
}