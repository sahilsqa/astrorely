import { NextResponse } from "next/server";
import { readAstrologerPhoto } from "@/lib/astrologer-photos";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const astrologer = await readAstrologerPhoto(slug);
    const photoData = astrologer?.photoData;
    if (!photoData || photoData.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return new NextResponse(new Uint8Array(photoData), {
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
