import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products, productVariants, categories } from "@/lib/db/schema";
import { eq, ilike, or, desc, asc, and, gte, lte } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const status = searchParams.get("status") || "active";

    const conditions = [];

    if (status) {
      conditions.push(eq(products.status, status as "active" | "draft" | "archived"));
    }

    if (search) {
      conditions.push(
        or(
          ilike(products.name, `%${search}%`),
          ilike(products.description, `%${search}%`)
        )
      );
    }

    if (category) {
      const cat = await db.query.categories.findFirst({
        where: eq(categories.slug, category),
      });
      if (cat) {
        conditions.push(eq(products.categoryId, cat.id));
      }
    }

    if (minPrice) {
      conditions.push(gte(products.price, minPrice));
    }

    if (maxPrice) {
      conditions.push(lte(products.price, maxPrice));
    }

    let orderBy;
    switch (sort) {
      case "price-asc":
        orderBy = asc(products.price);
        break;
      case "price-desc":
        orderBy = desc(products.price);
        break;
      case "name-asc":
        orderBy = asc(products.name);
        break;
      case "name-desc":
        orderBy = desc(products.name);
        break;
      case "oldest":
        orderBy = asc(products.createdAt);
        break;
      default:
        orderBy = desc(products.createdAt);
    }

    const offset = (page - 1) * limit;

    const productsList = await db.query.products.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
      with: {
        variants: true,
        category: true,
      },
      orderBy: [orderBy],
      limit,
      offset,
    });

    const totalProducts = await db.query.products.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
    });

    return NextResponse.json({
      products: productsList,
      pagination: {
        page,
        limit,
        total: totalProducts.length,
        totalPages: Math.ceil(totalProducts.length / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
