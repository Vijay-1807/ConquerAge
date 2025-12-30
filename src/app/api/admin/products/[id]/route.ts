import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products, productVariants } from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;

    const product = await db.query.products.findFirst({
      where: eq(products.id, id),
      with: {
        variants: true,
        category: true,
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch product";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await request.json();

    const { name, description, price, compareAtPrice, sku, categoryId, status, images, metadata, variants } = body;

    const existing = await db.query.products.findFirst({
      where: eq(products.id, id),
    });

    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await db.update(products).set({
      name: name ?? existing.name,
      description: description ?? existing.description,
      price: price?.toString() ?? existing.price,
      compareAtPrice: compareAtPrice?.toString() ?? existing.compareAtPrice,
      sku: sku ?? existing.sku,
      categoryId: categoryId ?? existing.categoryId,
      status: status ?? existing.status,
      images: images ?? existing.images,
      metadata: metadata ?? existing.metadata,
      updatedAt: new Date(),
    }).where(eq(products.id, id));

    if (variants !== undefined) {
      await db.delete(productVariants).where(eq(productVariants.productId, id));

      if (variants.length > 0) {
        await db.insert(productVariants).values(
          variants.map((v: { name: string; sku?: string; price?: number; color?: string; colorCode?: string; size?: string; image?: string; inventoryCount?: number }) => ({
            productId: id,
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
    }

    const updatedProduct = await db.query.products.findFirst({
      where: eq(products.id, id),
      with: { variants: true, category: true },
    });

    return NextResponse.json({ product: updatedProduct });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update product";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;

    const existing = await db.query.products.findFirst({
      where: eq(products.id, id),
    });

    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await db.delete(products).where(eq(products.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete product";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
