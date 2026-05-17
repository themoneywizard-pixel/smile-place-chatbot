import { NextResponse } from "next/server";
import { validateCredentials, generateToken, makeTokenCookie } from "@/lib/auth";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!validateCredentials(username, password)) {
      return NextResponse.json({ error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" }, { status: 401 });
    }

    const token = generateToken(username);
    const cookie = makeTokenCookie(token);

    return NextResponse.json(
      { success: true, message: "เข้าสู่ระบบสำเร็จ" },
      { headers: { "Set-Cookie": cookie } }
    );
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
