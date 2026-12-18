import { prisma } from "../config/prisma.js";

export const getAllProducts = async ({ search, category } = {}) => {
  return prisma.product.findMany({
    where: {
      AND: [
        search
          ? {
              name: {
                contains: search,
                mode: "insensitive",
              },
            }
          : {},
        category && category !== "Semua"
          ? {
              category: {
                equals: category,
                mode: "insensitive",
              },
            }
          : {},
      ],
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getProductById = async (id) => {
  return prisma.product.findUnique({
    where: { id },
  });
};

export const getAllCategories = async () => {
  const products = await prisma.product.findMany({
    distinct: ["category"],
    select: {
      category: true,
    },
    orderBy: {
      category: "asc",
    },
  });

  return ["Semua", ...products.map((item) => item.category)];
};
