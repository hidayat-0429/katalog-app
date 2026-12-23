import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const productCount = await prisma.product.count();
    return NextResponse.json({ ok: true, products: productCount });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
