import "dotenv/config";
import { prisma } from "./src/config/prisma.js";

try {
  await prisma.$connect();

  const products = await prisma.product.findMany();

  console.log("Prisma connected successfully!");
  console.log("Products table accessible:", true);
  console.log("Total products:", products.length);
} catch (error) {
  console.error("Database test failed:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
