import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const services = await prisma.service.findMany({
    orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    include: { category: true },
  });

  return NextResponse.json(services);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { services } = await request.json();
  if (!Array.isArray(services)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  await Promise.all(
    services.map((service: {
      id: string;
      nameEn?: string;
      nameHi?: string;
      priceInr?: number;
      active?: boolean;
    }) =>
      prisma.service.update({
        where: { id: service.id },
        data: {
          ...(service.nameEn !== undefined ? { nameEn: service.nameEn } : {}),
          ...(service.nameHi !== undefined ? { nameHi: service.nameHi } : {}),
          ...(service.priceInr !== undefined ? { priceInr: Number(service.priceInr) } : {}),
          ...(service.active !== undefined ? { active: Boolean(service.active) } : {}),
        },
      })
    )
  );

  const updated = await prisma.service.findMany({
    orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    include: { category: true },
  });

  return NextResponse.json(updated);
}
