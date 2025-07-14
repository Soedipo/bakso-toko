import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import routes from "./routes/index.js";
import path from "path";
import { upload, uploadProductImage } from "./controllers/productController.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors("/{*any}"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/images/products", express.static(path.join(process.cwd(), "images/products")));

app.use("/api-v1", routes);

app.use("/{*any}", (req, res) => {
	res.status(404).json({
		status: "404 not found",
		message: "Route not found",
	});
});


app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
