import pg from "pg";
import decrypt from "dotenv";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    // port: parseInt(process.env.DB_PORT, 10),
    database: process.env.DB_DATABASE,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    // idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
    // connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
    // ssl: process.env.DB_SSL ? { rejectUnauthorized: false } : false, // Use SSL if specified in environment variables
});
