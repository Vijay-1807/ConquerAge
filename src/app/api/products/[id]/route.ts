import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const product = await db.query.products.findFirst({
      where: eq(products.id, id),
      with: {
        variants: true,
        category: true,
        reviews: {
          with: {
            user: true,
          },
          limit: 10,
        },
      },
    });

    if (!product) {
      const productBySlug = await db.query.products.findFirst({
        where: eq(products.slug, id),
        with: {
          variants: true,
          category: true,
          reviews: {
            with: {
              user: true,
            },
            limit: 10,
          },
        },
      });

      if (!productBySlug) {
        return NextResponse.json(
          { error: "Product not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ product: productBySlug });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}
