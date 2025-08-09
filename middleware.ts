import { NextRequest, NextResponse } from "next/server";

/**
 * NOTE:
 * - Next.js middleware runs in the Edge runtime. Using "jsonwebtoken" there may not work.
 * - We only check presence of the token cookie here and redirect unauthenticated users from protected pages.
 * - Full token verification (role checks) happens in API route handlers above.
 */

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Protect dashboard and admin pages client-side (basic presence check)
  const protectedPages = pathname.startsWith("/dashboard") || pathname.startsWith("/admin");
  if (protectedPages) {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"]
};
