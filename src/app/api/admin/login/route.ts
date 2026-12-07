import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, adminSessionCookieOptions, createSessionToken } from "@/lib/auth/session";
import { verifyAdminCredentials } from "@/lib/auth/credentials";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const username = String(formData.get("username") ?? "");
    const password = String(formData.get("password") ?? "");

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
    }

    const result = verifyAdminCredentials(username, password);
    if (!result.ok) {
      return NextResponse.json(
        { error: result.locked ? "Too many login attempts. Try again later." : "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, token, adminSessionCookieOptions());
    return response;
  } catch (err) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
