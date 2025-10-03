"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.product.deleteMany();
    await prisma.product.createMany({
        data: [
            { title: "Remera River", image: "https://picsum.photos/seed/p1/800/600", price: 29.99 },
            { title: "Botines", image: "https://picsum.photos/seed/p2/800/600", price: 89.50 },
            { title: "Pelota N°5", image: "https://picsum.photos/seed/p3/800/600", price: 54.00 }
        ]
    });
    console.log("Seed done");
}
main().finally(() => prisma.$disconnect());
