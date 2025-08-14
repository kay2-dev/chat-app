import dotEnv from "dotenv";

dotEnv.config();

export const appConfig = {
    port: process.env.PORT || 3000,
    dbUrl: process.env.DATABASE_URL || "mongodb://localhost:27017/chat-app",
    jwtSecret: process.env.JWT_SECRET || "your_jwt_secret",
    jwtExpiration: process.env.JWT_EXPIRATION || "1d",
    origin: process.env.ORIGIN_URL || 'http://localhost:5173/'
}

