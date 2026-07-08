import { NextResponse } from "next/server";
import { getPublicConfig } from "@/lib/config";

export async function GET() {
  try {
    const config = await getPublicConfig();
    return NextResponse.json(config);
  } catch (error) {
    console.error("Config fetch error:", error);
    return NextResponse.json({ error: "Failed to load config" }, { status: 500 });
  }
}
