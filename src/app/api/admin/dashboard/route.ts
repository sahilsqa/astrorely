import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [inquiryCount, serviceCount, astrologerCount] = await Promise.all([
    prisma.inquiry.count(),
    prisma.service.count({ where: { active: true } }),
    prisma.astrologer.count({ where: { active: true } }),
  ]);

  const recentInquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return NextResponse.json({
    inquiryCount,
    serviceCount,
    astrologerCount,
    recentInquiries,
  });
}
