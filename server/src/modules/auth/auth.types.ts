import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { userTable } from "../../db/schema";

export type NewUser = InferInsertModel<typeof userTable>;
export type TUser = InferSelectModel<typeof userTable>
