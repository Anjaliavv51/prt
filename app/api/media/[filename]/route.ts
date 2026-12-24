import { NextResponse } from "next/server";
import { readAsset } from "@/lib/portfolio-storage";

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  try {
    const { filename } = await params;
    const asset = await readAsset(filename, "image");
    if (!asset) return new NextResponse("Not found", { status: 404 });
    return new NextResponse(asset.body, { headers: {
      "Content-Type": asset.contentType,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=86400, immutable",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    }});
  } catch { return new NextResponse("Not found", { status: 404 }); }
}
