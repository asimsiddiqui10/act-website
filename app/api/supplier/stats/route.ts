import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/middleware";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    
    if (user instanceof NextResponse) {
      return user;
    }

    if (user.role !== "SUPPLIER") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [activePOs, pendingPOs, completedPOs, totalRevenueResult] =
      await Promise.all([
        prisma.purchaseOrder.count({
          where: {
            supplierId: user.id,
            status: { in: ["ASSIGNED", "IN_PROGRESS", "SHIPPED"] },
          },
        }),
        prisma.purchaseOrder.count({
          where: {
            supplierId: user.id,
            status: "PENDING",
          },
        }),
        prisma.purchaseOrder.count({
          where: {
            supplierId: user.id,
            status: "COMPLETED",
          },
        }),
        prisma.purchaseOrder.aggregate({
          where: {
            supplierId: user.id,
            status: "COMPLETED",
          },
          _sum: {
            totalAmount: true,
          },
        }),
      ]);

    return NextResponse.json({
      stats: {
        activePOs,
        pendingPOs,
        completedPOs,
        totalRevenue: totalRevenueResult._sum.totalAmount || 0,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

