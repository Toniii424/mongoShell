import { resolve } from "node:path";
import { config } from "dotenv";



export const NODE_ENV = process.env.NODE_ENV;
const envpaths = {
    development: `.env.development`,
    production: `.env.production`,
}
config({ path: resolve(`./config/${envpaths[NODE_ENV]}`) });

//db
export const PORT = process.env.PORT??5000;
export const DB_URI=process.env.DB_URI;

// export const DB_PORT = parseInt(process.env.DB_PORT);

export const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS ?? 10);
