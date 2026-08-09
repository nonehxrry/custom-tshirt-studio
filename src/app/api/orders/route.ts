import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyJwt } from "@/lib/auth";

export async function GET(req: Request) {
  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const token = authorization.split(" ")[1];
  const payload = verifyJwt(token);
  const userId = payload?.userId as string | undefined;
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const token = authorization.split(" ")[1];
  const payload = verifyJwt(token);
  const userId = payload?.userId as string | undefined;
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { items, shippingAddress, paymentMethod } = body as {
    items?: Array<{
      productId: string;
      productName: string;
      color: string;
      size: string;
      quantity: number;
      unitPrice: number;
      subtotal: number;
      customization: unknown;
      thumbnail: string;
    }>;
    shippingAddress?: Record<string, string>;
    paymentMethod?: string;
  };

  if (!items || items.length === 0) {
    return NextResponse.json({ message: "Cart must contain at least one item." }, { status: 400 });
  }

  if (!shippingAddress || !paymentMethod) {
    return NextResponse.json({ message: "Shipping address and payment method are required." }, { status: 400 });
  }

  const total = items.reduce((sum, item) => sum + item.subtotal, 0) + 99;
  const shippingString = JSON.stringify(shippingAddress);

  const order = await prisma.order.create({
    data: {
      userId,
      total,
      shippingAddress: shippingString,
      paymentMethod,
      items: {
        create: items.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          subtotal: item.subtotal,
          customization: JSON.stringify(item.customization),
          thumbnail: item.thumbnail,
        })),
      },
    },
  });

  return NextResponse.json({ orderId: order.id });
}
