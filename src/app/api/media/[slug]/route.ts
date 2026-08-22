import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const astrologer = await prisma.astrologer.findUnique({
      where: { slug },
      select: { photoData: true, photoMime: true, photo: true },
    });

    if (!astrologer?.photoData || astrologer.photoData.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return new NextResponse(new Uint8Array(astrologer.photoData), {
      headers: {
        "Content-Type": astrologer.photoMime || "image/jpeg",
        "Cache-Control": "public, max-age=60, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Astrologer photo lookup failed:", error);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
