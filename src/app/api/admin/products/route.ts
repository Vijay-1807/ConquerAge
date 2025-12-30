import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products, productVariants, categories } from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = (page - 1) * limit;

    const productsList = await db.query.products.findMany({
      with: {
        variants: true,
        category: true,
      },
      orderBy: [desc(products.createdAt)],
      limit,
      offset,
    });

    const allProducts = await db.query.products.findMany();

    return NextResponse.json({
      products: productsList,
      pagination: {
        page,
        limit,
        total: allProducts.length,
        totalPages: Math.ceil(allProducts.length / limit),
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch products";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();

    const body = await request.json();
    const { name, description, price, compareAtPrice, sku, categoryId, status, images, metadata, variants } = body;

    if (!name || !price) {
      return NextResponse.json(
        { error: "Name and price are required" },
        { status: 400 }
      );
    }

    const slug = generateSlug(name);
    
    const existingSlug = await db.query.products.findFirst({
      where: eq(products.slug, slug),
    });

    const finalSlug = existingSlug ? `${slug}-${Date.now()}` : slug;

    const [product] = await db.insert(products).values({
      name,
      slug: finalSlug,
      description,
      price: price.toString(),
      compareAtPrice: compareAtPrice?.toString(),
      sku,
      categoryId,
      status: status || "active",
      images: images || [],
      metadata: metadata || {},
    }).returning();

    if (variants && variants.length > 0) {
      await db.insert(productVariants).values(
        variants.map((v: { name: string; sku?: string; price?: number; color?: string; colorCode?: string; size?: string; image?: string; inventoryCount?: number }) => ({
          productId: product.id,
          name: v.name,
          sku: v.sku,
          price: v.price?.toString(),
          color: v.color,
          colorCode: v.colorCode,
          size: v.size,
          image: v.image,
          inventoryCount: v.inventoryCount || 0,
        }))
      );
    }

    const createdProduct = await db.query.products.findFirst({
      where: eq(products.id, product.id),
      with: { variants: true, category: true },
    });

    return NextResponse.json({ product: createdProduct }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create product";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
