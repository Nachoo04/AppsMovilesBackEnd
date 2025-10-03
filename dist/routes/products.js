"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const router = (0, express_1.Router)();
router.get("/", async (_req, res) => {
    const items = await prisma.product.findMany({ orderBy: { createdAt: "asc" } });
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
exports.default = router;
