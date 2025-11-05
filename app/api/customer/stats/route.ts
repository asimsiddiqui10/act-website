import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/middleware";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    
    if (user instanceof NextResponse) {
      return user;
    }

    if (user.role !== "CUSTOMER") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [activeOrders, shippedOrders, pendingOrders, totalSpentResult] =
      await Promise.all([
        prisma.order.count({
          where: {
            customerId: user.id,
            status: { in: ["PROCESSING", "SHIPPED"] },
          },
        }),
        prisma.order.count({
          where: {
            customerId: user.id,
            status: "SHIPPED",
          },
        }),
        prisma.order.count({
          where: {
            customerId: user.id,
            status: "PENDING",
          },
        }),
        prisma.order.aggregate({
          where: {
            customerId: user.id,
          },
          _sum: {
            totalAmount: true,
          },
        }),
      ]);

    return NextResponse.json({
      stats: {
        activeOrders,
        shippedOrders,
        pendingOrders,
        totalSpent: totalSpentResult._sum.totalAmount || 0,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

