import { PrismaClient } from "@prisma/client";
import path from "path";
import fs from "fs";

const prisma = new PrismaClient();

type SeedItem = {
  id?: string;
  title: string;
  image: string | { uri?: string };
  price: number;
};

function toUrl(img: SeedItem["image"]): string {
  if (typeof img === "string") return img;
  if (img && typeof img.uri === "string") return img.uri;
  throw new Error("Imagen inválida: se esperaba string o { uri: string }");
}


async function main() {
  const file = path.join(__dirname, "../data/data.json");
  const raw = fs.readFileSync(file, "utf8");
  const items: SeedItem[] = JSON.parse(raw);


for (const it of items) {
  const imageUrl = toUrl(it.image);

  await prisma.product.upsert({
    where: { id: it.id ?? "seed-" + Math.random().toString(36).slice(2) },
    update: {
      title: it.title,
      image: imageUrl,
      price: it.price,
    },
    create: {
      id: it.id, // si no ponés id, Prisma genera cuid()
      title: it.title,
      image: imageUrl,
      price: it.price,
    },
  });
}
  console.log(`Seed OK: ${items.length} productos`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
