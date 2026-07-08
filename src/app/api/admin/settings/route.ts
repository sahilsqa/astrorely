import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  return NextResponse.json(settings);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const settings = await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      phone: body.phone,
      phoneDisplay: body.phoneDisplay,
      whatsapp: body.whatsapp,
      email: body.email,
      defaultCalendlyUrl: body.defaultCalendlyUrl,
      upiQrUrl: body.upiQrUrl,
      taglineEn: body.taglineEn,
      taglineHi: body.taglineHi,
      responseTimeHours: Number(body.responseTimeHours) || 24,
    },
    update: {
      phone: body.phone,
      phoneDisplay: body.phoneDisplay,
      whatsapp: body.whatsapp,
      email: body.email,
      defaultCalendlyUrl: body.defaultCalendlyUrl,
      upiQrUrl: body.upiQrUrl,
      taglineEn: body.taglineEn,
      taglineHi: body.taglineHi,
      responseTimeHours: Number(body.responseTimeHours) || 24,
    },
  });

  return NextResponse.json(settings);
}
