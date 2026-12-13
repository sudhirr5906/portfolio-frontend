import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const PORTFOLIO_PATHS = [
  "/",
  "/about",
  "/skills",
  "/projects",
  "/experience",
  "/services",
  "/contact",
];

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const authHeader = request.headers.get("x-revalidate-secret");

  if (secret && authHeader !== secret) {
    return NextResponse.json(
      { success: false, data: null, message: "Unauthorized" },
      { status: 401 }
    );
  }

  let body: { slug?: string } = {};
  try {
    body = (await request.json()) as { slug?: string };
  } catch {
    // Empty body is valid; revalidates all portfolio pages
  }

  for (const path of PORTFOLIO_PATHS) {
    revalidatePath(path);
  }
  if (body.slug) {
    revalidatePath(`/projects/${body.slug}`);
  }

  return NextResponse.json({
    success: true,
    data: { revalidated: true },
    message: "Cache revalidated",
  });
}
