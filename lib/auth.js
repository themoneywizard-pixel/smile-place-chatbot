/**
 * Auth Helper Functions
 * สร้าง/ตรวจสอบ JWT token สำหรับ Admin
 */

const JWT_SECRET = process.env.JWT_SECRET ?? "fallback-secret-change-me";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "password";
const TOKEN_COOKIE = "admin_token";
const TOKEN_MAX_AGE = 60 * 60 * 24; // 24 ชั่วโมง

function base64url(str) {
  return Buffer.from(str)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function createToken(payload) {
  const header = base64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64url(JSON.stringify(payload));
  const { createHmac } = require("crypto");
  const sig = createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${sig}`;
}

function verifyToken(token) {
  try {
    const [header, body, sig] = token.split(".");
    const { createHmac } = require("crypto");
    const expected = createHmac("sha256", JWT_SECRET)
      .update(`${header}.${body}`)
      .digest("base64url");
    if (sig !== expected) return null;
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    if (payload.exp < Date.now() / 1000) return null;
    return payload;
  } catch {
    return null;
  }
}

export function validateCredentials(username, password) {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

export function generateToken(username) {
  return createToken({
    sub: username,
    role: "admin",
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + TOKEN_MAX_AGE,
  });
}

export function getAuthFromRequest(request) {
  const cookie = request.cookies.get(TOKEN_COOKIE);
  if (!cookie) return null;
  return verifyToken(cookie.value);
}

export function makeTokenCookie(token) {
  return `${TOKEN_COOKIE}=${token}; HttpOnly; Path=/; Max-Age=${TOKEN_MAX_AGE}; SameSite=Lax`;
}

export function clearTokenCookie() {
  return `${TOKEN_COOKIE}=; HttpOnly; Path=/; Max-Age=0`;
}
