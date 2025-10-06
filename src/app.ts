import "dotenv/config";
import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.route";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/products", productsRouter);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
