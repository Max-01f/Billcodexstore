import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export const getCachedCategories = unstable_cache(
  async () => {
    return prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        _count: { select: { products: { where: { isActive: true } } } },
      },
    });
  },
  ["billcodex-categories"],
  { revalidate: 60 }
);

export const getCachedActiveProducts = unstable_cache(
  async () => {
    return prisma.product.findMany({
      where: { isActive: true },
      orderBy: [{ isFeatured: "desc" }, { popularityScore: "desc" }],
      include: {
        category: true,
        variants: {
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          include: {
            _count: {
              select: { inventory: { where: { isSold: false } } },
            },
          },
        },
      },
    });
  },
  ["billcodex-active-products"],
  { revalidate: 30 }
);
