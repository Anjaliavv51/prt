import { sameOrigin } from "@/lib/admin-request";
import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { getPortfolioContent, savePortfolioContent, PortfolioContent } from "@/lib/portfolio-data";

export async function GET() {
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const content = await getPortfolioContent();
  return NextResponse.json({ content });
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  const auth = await getAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body: Partial<PortfolioContent> = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid content payload" }, { status: 400 });
    }

    const result = await savePortfolioContent(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error || "Save failed" }, { status: result.conflict ? 409 : result.unavailable ? 503 : 400 });
    }

    return NextResponse.json({
      success: true,
      message: "Portfolio content updated successfully",
      content: result.content || await getPortfolioContent(),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update content";
    console.error("Error saving content:", err);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
