import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { astrologerPublicSelect } from "@/lib/config";
import { ensureAstrologersCatalog, fillEmptyCatalogFields } from "@/lib/ensure-astrologers";

function jsonSafe<T>(value: T): T {
  return JSON.parse(
    JSON.stringify(value, (_key, item) => (typeof item === "bigint" ? Number(item) : item))
  ) as T;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const astrologers = fillEmptyCatalogFields(await ensureAstrologersCatalog());
    return NextResponse.json(jsonSafe(astrologers));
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

  try {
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
  } catch (error) {
    console.error("Admin astrologer create failed:", error);
    return NextResponse.json({ error: "Failed to save astrologer" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  if (!body.id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  try {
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
  } catch (error) {
    console.error("Admin astrologer update failed:", error);
    return NextResponse.json({ error: "Failed to save astrologer" }, { status: 500 });
  }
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
