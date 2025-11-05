import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/middleware";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  category: z.enum([
    "DOWNHOLE",
    "FLOWLINE",
    "TUBULAR_DRILLING",
    "COILED_TUBING",
    "WIRELINE",
    "FRACTURING",
    "CEMENTING",
  ]),
  sku: z.string().min(1),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  imageUrl: z.string().url().optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const user = await requireRole(request, ["ADMIN"]);
    
    if (user instanceof NextResponse) {
      return user;
    }

    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireRole(request, ["ADMIN"]);
    
    if (user instanceof NextResponse) {
      return user;
    }

    const body = await request.json();
    const data = productSchema.parse(body);

    const product = await prisma.product.create({
      data,
    });

    return NextResponse.json({ product });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

