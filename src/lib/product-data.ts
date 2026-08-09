import { prisma } from "./prisma";
import { products as staticProducts } from "./data";

const deserializeList = (value: string) => value.split(",").filter(Boolean);

export async function getProducts() {
  try {
    const dbProducts = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    if (dbProducts.length === 0) {
      return staticProducts;
    }
    return dbProducts.map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      description: item.description,
      basePrice: item.basePrice,
      rating: item.rating,
      reviewCount: item.reviewCount,
      images: deserializeList(item.images),
      colors: deserializeList(item.colors),
      sizes: deserializeList(item.sizes),
      categories: deserializeList(item.categories),
    }));
  } catch {
    return staticProducts;
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const item = await prisma.product.findUnique({
      where: { slug },
    });
    if (!item) return staticProducts.find((product) => product.slug === slug) ?? null;
    return {
      id: item.id,
      slug: item.slug,
      name: item.name,
      description: item.description,
      basePrice: item.basePrice,
      rating: item.rating,
      reviewCount: item.reviewCount,
      images: deserializeList(item.images),
      colors: deserializeList(item.colors),
      sizes: deserializeList(item.sizes),
      categories: deserializeList(item.categories),
    };
  } catch {
    return staticProducts.find((product) => product.slug === slug) ?? null;
  }
}
