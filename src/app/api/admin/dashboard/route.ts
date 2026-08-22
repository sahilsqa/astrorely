import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { ensureAstrologersCatalog } from "@/lib/ensure-astrologers";
import { prisma } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [inquiryCount, serviceCount, recentInquiries] = await Promise.all([
      prisma.inquiry.count(),
      prisma.service.count({ where: { active: true } }),
      prisma.inquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

    let astrologerCount = 0;
    try {
      astrologerCount = (await ensureAstrologersCatalog()).filter((person) => person.active).length;
    } catch (error) {
      console.error("Admin astrologer count failed:", error);
    }

    return NextResponse.json({
      inquiryCount,
      serviceCount,
      astrologerCount,
      recentInquiries,
    });
  } catch (error) {
    console.error("Admin dashboard failed:", error);
    return NextResponse.json(
      {
        inquiryCount: 0,
        serviceCount: 0,
        astrologerCount: 0,
        recentInquiries: [],
        error: "Failed to load dashboard",
      },
      { status: 500 }
    );
  }
}
