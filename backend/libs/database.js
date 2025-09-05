import pg from "pg";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const { Pool } = pg;

let sslConfig = false;

if (process.env.DB_SSL === "require") {
	if (process.env.DB_CA_CERT_PATH || process.env.DB_CA_CERT_BASE64) {
		// Use CA cert if provided
		sslConfig = {
			rejectUnauthorized: true,
			ca: process.env.DB_CA_CERT_PATH
				? fs.readFileSync(process.env.DB_CA_CERT_PATH).toString()
				: Buffer.from(process.env.DB_CA_CERT_BASE64, 'base64').toString('utf-8'),
		};
	} else {
		// Fallback: accept any cert (less secure)
		sslConfig = { rejectUnauthorized: false };
	}
}

export const pool = new Pool({
	host: process.env.DB_HOST,
	port: process.env.DB_PORT,
	// port: parseInt(process.env.DB_PORT, 10),
	database: process.env.DB_DATABASE,
	user: process.env.DB_USERNAME,
	password: process.env.DB_PASSWORD,
	idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
	connectionTimeoutMillis: 15000, // Return an error after 2 seconds if connection could not be established
	ssl: sslConfig, // Use SSL if specified in environment variables
});
