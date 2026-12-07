import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_PREFIXES = ["/admin", "/api/admin"];

export default function proxy(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const isAdminLogin = pathname === "/admin/login";
  const isApiLogin = pathname === "/api/admin/login";
  const isApiLogout = pathname === "/api/admin/logout";

  const protectedRoute =
    PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  if (protectedRoute && !isAdminLogin && !isApiLogin && !isApiLogout) {
    const cookie = request.cookies.get("admin_session")?.value;
    if (!cookie) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
