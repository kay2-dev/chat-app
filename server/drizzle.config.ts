import { defineConfig } from "drizzle-kit";
import { appConfig } from "./src/config/confilg";

export default defineConfig({
    out: "./drizzle",
    schema: "./src/db/schema.ts",
    dialect: "postgresql",
    dbCredentials: {
        url: appConfig.dbUrl,
    },
});