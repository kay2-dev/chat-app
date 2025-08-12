import { InferInsertModel } from "drizzle-orm";
import { userTable } from "../../db/schema";

export type NewUser = InferInsertModel<typeof userTable>;
