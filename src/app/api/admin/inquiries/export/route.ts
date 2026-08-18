import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { service: true },
  });

  const header = "Name,Phone,Astrologer,Service,Locale,Created At\n";
  const rows = inquiries
    .map((inquiry) => {
      const created = inquiry.createdAt.toISOString();
      return [
        `"${inquiry.name.replace(/"/g, '""')}"`,
        `"${inquiry.phone.replace(/"/g, '""')}"`,
        `"${(inquiry.astrologerName || "").replace(/"/g, '""')}"`,
        `"${inquiry.serviceName.replace(/"/g, '""')}"`,
        inquiry.locale,
        created,
      ].join(",");
    })
    .join("\n");

  return new NextResponse(header + rows, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="astrorely-inquiries.csv"',
    },
  });
}
