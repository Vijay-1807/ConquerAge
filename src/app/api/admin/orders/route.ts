import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const offset = (page - 1) * limit;

    const ordersList = await db.query.orders.findMany({
      where: status ? eq(orders.status, status as "pending" | "processing" | "shipped" | "delivered" | "cancelled") : undefined,
      with: {
        user: true,
        items: {
          with: {
            product: true,
            variant: true,
          },
        },
        payments: true,
      },
      orderBy: [desc(orders.createdAt)],
      limit,
      offset,
    });

    const allOrders = await db.query.orders.findMany({
      where: status ? eq(orders.status, status as "pending" | "processing" | "shipped" | "delivered" | "cancelled") : undefined,
    });

    return NextResponse.json({
      orders: ordersList,
      pagination: {
        page,
        limit,
        total: allOrders.length,
        totalPages: Math.ceil(allOrders.length / limit),
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch orders";
    const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
