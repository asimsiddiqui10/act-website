import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/middleware";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const user = await requireRole(request, ["ADMIN"]);
    
    if (user instanceof NextResponse) {
      return user;
    }

    const [totalUsers, totalProducts, totalOrders, totalRevenueResult, recentOrders] =
      await Promise.all([
        prisma.user.count(),
        prisma.product.count({
          where: { isActive: true },
        }),
        prisma.order.count(),
        prisma.order.aggregate({
          _sum: {
            totalAmount: true,
          },
        }),
        prisma.order.count({
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            },
          },
        }),
      ]);

    return NextResponse.json({
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: totalRevenueResult._sum.totalAmount || 0,
        recentOrders,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

