import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import routes from "./routes/index.js";
import ServerlessHttp from "serverless-http";

dotenv.config();

const app = express();

app.use(cors("/{*any}"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api-v1", routes);

app.use("/{*any}", (req, res) => {
	res.status(404).json({
		status: "404 not found",
		message: "Route not found",
	});
});

export const handler = ServerlessHttp(app);
