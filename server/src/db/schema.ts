import { pgTable, serial, text, timestamp, uniqueIndex, } from "drizzle-orm/pg-core";



export const userTable = pgTable("users", {
    id: serial("id").primaryKey(),
    username: text("username").notNull().unique(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
},
    (table) => ({
        userIndex: uniqueIndex("user_index").on(table.username, table.email, table.id),
    })
);