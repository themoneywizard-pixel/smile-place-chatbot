import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("admin_token");
  const isLoginPage = request.nextUrl.pathname === "/admin/login";
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");

  // ถ้าไม่มี token และพยายามเข้า /admin (ไม่ใช่หน้า login)
  if (isAdminRoute && !isLoginPage && !token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // ถ้ามี token อยู่แล้วแต่เข้าหน้า login → redirect ไป dashboard
  if (isLoginPage && token) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
