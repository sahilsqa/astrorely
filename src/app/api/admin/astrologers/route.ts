import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { astrologerPublicSelect } from "@/lib/config";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const astrologers = await prisma.astrologer.findMany({
      orderBy: { sortOrder: "asc" },
      select: astrologerPublicSelect,
    });
    return NextResponse.json(astrologers);
  } catch (error) {
    console.error("Admin astrologer list failed:", error);
    return NextResponse.json({ error: "Failed to load astrologers" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const astrologer = await prisma.astrologer.create({
    data: {
      slug: body.slug,
      nameEn: body.nameEn,
      nameHi: body.nameHi,
      titleEn: body.titleEn,
      titleHi: body.titleHi,
      photo: body.photo || "/astrologer-placeholder.svg",
      calendlyUrl: body.calendlyUrl,
      hoursEn: body.hoursEn || "",
      hoursHi: body.hoursHi || "",
      bioEn: body.bioEn || "",
      bioHi: body.bioHi || "",
      isTarot: Boolean(body.isTarot),
      sortOrder: Number(body.sortOrder) || 0,
      active: body.active !== false,
    },
    select: astrologerPublicSelect,
  });

  return NextResponse.json(astrologer);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  if (!body.id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  const astrologer = await prisma.astrologer.update({
    where: { id: body.id },
    data: {
      slug: body.slug,
      nameEn: body.nameEn,
      nameHi: body.nameHi,
      titleEn: body.titleEn,
      titleHi: body.titleHi,
      photo: body.photo,
      calendlyUrl: body.calendlyUrl,
      hoursEn: body.hoursEn || "",
      hoursHi: body.hoursHi || "",
      bioEn: body.bioEn || "",
      bioHi: body.bioHi || "",
      isTarot: Boolean(body.isTarot),
      sortOrder: Number(body.sortOrder) || 0,
      active: Boolean(body.active),
    },
    select: astrologerPublicSelect,
  });

  return NextResponse.json(astrologer);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  await prisma.astrologer.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
