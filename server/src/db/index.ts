import { drizzle } from 'drizzle-orm/node-postgres';
import { appConfig } from '../config/confilg';


export const db = drizzle(appConfig.dbUrl)