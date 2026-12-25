import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/site-data";

export async function GET() {
  const data = getPublicSiteData();
  return NextResponse.json({ ok: true, data });
}
