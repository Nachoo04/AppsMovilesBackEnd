import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

router.get("/", async (_req, res) => {
  const items = await prisma.product.findMany({ orderBy: { id: "asc", } });
  res.json(items);
});

router.post("/", async (req, res) => {
  const { title, image, price } = req.body ?? {};
  if (typeof title !== "string" || typeof image !== "string" || typeof price !== "number") {
    return res.status(400).json({ error: "Expect { title: string, image: string, price: number }" });
  }
  const created = await prisma.product.create({ data: { title, image, price } });
  res.status(201).json(created);
});

export default router;
