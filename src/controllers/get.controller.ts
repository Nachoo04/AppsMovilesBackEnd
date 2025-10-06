import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();


export const getProducts = async (_req: Request, res: Response) => {
  try {
    const items = await prisma.product.findMany({ orderBy: { id: "asc" } });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: "Error fetching products" });
  }
};