import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createProduct = async (req: Request, res: Response) => {
  const { title, image, price } = req.body ?? {};
  
  if (typeof title !== "string" || typeof image !== "string" || typeof price !== "number") {
    return res.status(400).json({ error: "Expect { title: string, image: string, price: number }" });
  }

  try {
    const created = await prisma.product.create({
      data: { title, image, price },
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: "Error creating product" });
  }
};
