import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { astrologerPublicSelect } from "@/lib/config";
import { prisma } from "@/lib/db";

const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const slug = String(formData.get("slug") || "");
  const file = formData.get("file");

  if (!slug) {
    return NextResponse.json({ error: "Slug required" }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image must be under 6 MB" }, { status: 400 });
  }

  const mime = file.type || "image/jpeg";
  if (!ALLOWED.has(mime)) {
    return NextResponse.json({ error: "Use a JPG, PNG, or WebP image" }, { status: 400 });
  }

  const existing = await prisma.astrologer.findUnique({
    where: { slug },
    select: { id: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Astrologer not found" }, { status: 404 });
  }

  const photoData = Buffer.from(await file.arrayBuffer());
  const photo = `/api/media/${slug}?v=${Date.now()}`;

  try {
    const astrologer = await prisma.astrologer.update({
      where: { slug },
      data: {
        photo,
        photoMime: mime === "image/jpg" ? "image/jpeg" : mime,
        photoData,
      },
      select: astrologerPublicSelect,
    });

    return NextResponse.json({ ok: true, astrologer, url: photo });
  } catch (error) {
    console.error("Astrologer photo upload failed:", error);
    return NextResponse.json(
      { error: "Could not save photo. Compress the image under 4 MB and try again." },
      { status: 500 }
    );
  }
}
