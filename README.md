# 🦷 Smile Place — คู่มือการติดตั้งและใช้งาน

> คลินิกทันตกรรมดิจิทัล พร้อม AI Chatbot และ Admin Dashboard
> สร้างด้วย Next.js 14 + Anthropic Claude + Supabase

---

## 📋 สารบัญ

1. [ภาพรวมระบบ](#1-ภาพรวมระบบ)
2. [โครงสร้างโปรเจกต์](#2-โครงสร้างโปรเจกต์)
3. [สิ่งที่ต้องมีก่อน (Prerequisites)](#3-สิ่งที่ต้องมีก่อน)
4. [การตั้งค่า Supabase](#4-การตั้งค่า-supabase)
5. [การตั้งค่า Anthropic API](#5-การตั้งค่า-anthropic-api)
6. [การติดตั้งและรันโปรเจกต์](#6-การติดตั้งและรันโปรเจกต์)
7. [อธิบายไฟล์สำคัญ (ทีละไฟล์)](#7-อธิบายไฟล์สำคัญ)
8. [การใช้งาน Admin Panel](#8-การใช้งาน-admin-panel)
9. [การ Deploy ขึ้น Production](#9-การ-deploy-ขึ้น-production)
10. [แก้ปัญหาที่พบบ่อย](#10-แก้ปัญหาที่พบบ่อย)

---

## 1. ภาพรวมระบบ

```
ผู้ใช้งาน (มือถือ/คอม)
       │
       ▼
┌─────────────────────────┐
│   Next.js App (Frontend) │
│  - หน้าเว็บคลินิก       │
│  - กล่อง Chat AI        │
└──────────┬──────────────┘
           │ API Call
           ▼
┌─────────────────────────┐
│  Next.js API Routes     │
│  /api/chat              │──► Anthropic Claude API
│  /api/auth/login        │       (AI ตอบแชท)
│  /api/auth/logout       │
└──────────┬──────────────┘
           │ ดึงข้อมูล
           ▼
┌─────────────────────────┐
│       Supabase DB        │
│  - clinic_config        │  ← ตั้งค่าคลินิก
│  - clinic_services      │  ← รายการบริการ+ราคา
└─────────────────────────┘
```

**Tech Stack:**
| ส่วน | เทคโนโลยี |
|------|-----------|
| Frontend | Next.js 14 (App Router) |
| AI | Anthropic Claude (claude-sonnet-4) |
| Database | Supabase (PostgreSQL) |
| Auth | JWT แบบ Handmade (ไม่ใช้ library เพิ่ม) |
| Style | Inline CSS (ไม่ต้องติดตั้ง Tailwind) |
| Deploy | Vercel (แนะนำ) |

---

## 2. โครงสร้างโปรเจกต์

```
smile-place/
├── app/                          ← Next.js App Router
│   ├── layout.js                 ← Layout หลัก + metadata
│   ├── page.js                   ← หน้าแรก (/)
│   ├── components/
│   │   ├── LandingPage.js        ← UI หน้าหลักคลินิก
│   │   └── ChatBotPopup.js       ← กล่องแชท AI (ลอยมุมขวาล่าง)
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.js          ← POST /api/chat (คุยกับ Claude)
│   │   └── auth/
│   │       ├── login/
│   │       │   └── route.js      ← POST /api/auth/login
│   │       └── logout/
│   │           └── route.js      ← POST /api/auth/logout
│   └── admin/
│       ├── page.js               ← หน้า Dashboard แอดมิน
│       └── login/
│           └── page.js           ← หน้า Login แอดมิน
├── lib/
│   ├── supabase.js               ← Helper ดึงข้อมูลจาก Supabase
│   └── auth.js                   ← Helper สร้าง/ตรวจ JWT
├── next.config.js
├── package.json
└── .env.local                    ← ตัวแปร environment (สร้างเอง!)
```

> **หมายเหตุ:** `lib/` คือ helper functions ที่ใช้ใน API Routes ฝั่ง server เท่านั้น

---

## 3. สิ่งที่ต้องมีก่อน

### ซอฟต์แวร์
```bash
node --version   # ต้องการ >= 18.17.0
npm --version    # ติดมากับ Node.js
```

ถ้ายังไม่มี Node.js → ดาวน์โหลดที่ https://nodejs.org (เลือก LTS)

### บัญชีที่ต้องสมัคร (ฟรีทั้งหมด)
| บริการ | ลิงก์ | ใช้ทำอะไร |
|--------|-------|----------|
| Supabase | https://supabase.com | ฐานข้อมูล |
| Anthropic | https://console.anthropic.com | AI API |
| Vercel | https://vercel.com | Deploy (ถ้าต้องการ) |

---

## 4. การตั้งค่า Supabase

### 4.1 สร้าง Project

1. เข้า https://supabase.com → คลิก **New Project**
2. ตั้งชื่อ project เช่น `smile-place`
3. ตั้งรหัสผ่าน database (เก็บไว้!)
4. เลือก Region: **Southeast Asia (Singapore)**
5. รอ 1-2 นาที

### 4.2 สร้าง Table: `clinic_config`

ไปที่ **Table Editor** → **New Table**

```sql
-- รันใน SQL Editor
CREATE TABLE clinic_config (
  id              SERIAL PRIMARY KEY,
  clinic_name     TEXT DEFAULT 'คลินิกทันตกรรม สไมล์เพลส',
  assistant_name  TEXT DEFAULT 'น้องฟัน',
  address         TEXT DEFAULT '123 ถนนสุขุมวิท แขวงคลองเตย กรุงเทพฯ',
  business_hours  TEXT DEFAULT 'จันทร์–เสาร์ 09:00–18:00 น.',
  phone           TEXT DEFAULT '02-xxx-xxxx',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ใส่ข้อมูลเริ่มต้น 1 แถว
INSERT INTO clinic_config (clinic_name, assistant_name, address, business_hours, phone)
VALUES ('คลินิกทันตกรรม สไมล์เพลส', 'น้องฟัน', '123 ถนนสุขุมวิท แขวงคลองเตย กรุงเทพฯ', 'จันทร์–เสาร์ 09:00–18:00 น.', '02-xxx-xxxx');
```

### 4.3 สร้าง Table: `clinic_services`

```sql
CREATE TABLE clinic_services (
  id            SERIAL PRIMARY KEY,
  service_name  TEXT NOT NULL,
  price         TEXT NOT NULL,
  display_order INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ใส่ข้อมูลบริการ
INSERT INTO clinic_services (service_name, price, display_order) VALUES
  ('ตรวจฟัน / ปรึกษา', 'ฟรี', 1),
  ('ขูดหินปูน', '800 บาท', 2),
  ('อุดฟัน', '500–800 บาท', 3),
  ('ถอนฟัน', '500–1,500 บาท', 4),
  ('จัดฟัน', 'เริ่มต้น 35,000 บาท', 5),
  ('ฟันปลอม', 'เริ่มต้น 3,500 บาท', 6),
  ('ฟอกสีฟัน', '3,500 บาท', 7),
  ('รากฟันเทียม', 'เริ่มต้น 25,000 บาท', 8);
```

### 4.4 เปิด Row Level Security (RLS) แบบอ่านได้

```sql
-- เปิด RLS
ALTER TABLE clinic_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_services ENABLE ROW LEVEL SECURITY;

-- อนุญาตให้อ่านได้ทุกคน (เพราะใช้ anon key)
CREATE POLICY "Public read clinic_config" ON clinic_config FOR SELECT USING (true);
CREATE POLICY "Public read clinic_services" ON clinic_services FOR SELECT USING (true);
```

### 4.5 คัดลอก API Keys

ไปที่ **Settings** → **API**:
- **Project URL** → `SUPABASE_URL`
- **anon public key** → `SUPABASE_ANON_KEY`

---

## 5. การตั้งค่า Anthropic API

1. เข้า https://console.anthropic.com
2. ไปที่ **API Keys** → **Create Key**
3. ตั้งชื่อ key เช่น `smile-place-dev`
4. คัดลอก key (ขึ้นต้นด้วย `sk-ant-...`)

> ⚠️ key จะแสดงแค่ครั้งเดียว เก็บให้ดี!

---

## 6. การติดตั้งและรันโปรเจกต์

### 6.1 Clone หรือวางไฟล์

```bash
# ถ้า clone จาก git
git clone <your-repo-url>
cd smile-place

# หรือถ้ามีไฟล์อยู่แล้ว
cd smile-place
```

### 6.2 ติดตั้ง Dependencies

```bash
npm install
```

จะติดตั้ง: `next`, `react`, `react-dom`

### 6.3 สร้าง `.env.local`

```bash
# สร้างจาก template
cp .env.example .env.local
```

แล้วแก้ไขค่าใน `.env.local`:

```env
# Anthropic API
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxx

# Supabase (Server-side)
SUPABASE_URL=https://abcdefgh.supabase.co
SUPABASE_ANON_KEY=eyJhbGci...

# Supabase (Client-side - ถ้าจะใช้ใน browser)
NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...

# Admin Login
ADMIN_USERNAME=admin
ADMIN_PASSWORD=MyStrongPassword123!

# JWT Secret (สุ่มอักษร 32+ ตัว)
JWT_SECRET=my-super-secret-key-at-least-32-chars-long
```

> **เคล็ดลับ:** สร้าง JWT_SECRET แบบสุ่มด้วย:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### 6.4 ตรวจสอบ `next.config.js`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {};
module.exports = nextConfig;
```

### 6.5 รันเซิร์ฟเวอร์

```bash
npm run dev
```

เปิดเบราว์เซอร์: http://localhost:3000

---

## 7. อธิบายไฟล์สำคัญ

### `app/layout.js` — Root Layout

```js
export const metadata = { title: "...", description: "..." };
export default function RootLayout({ children }) {
  return <html lang="th"><body>{children}</body></html>;
}
```

**ทำหน้าที่:** ครอบทุกหน้า เหมือน `<html>` ชั้นนอกสุด
ใส่ font หรือ global style ที่นี่

---

### `app/page.js` — หน้าแรก

```js
import LandingPage from "./components/LandingPage";
import ChatBotPopup from "./components/ChatBotPopup";

export default function Home() {
  return (
    <>
      <LandingPage />    {/* เนื้อหาหน้าเว็บ */}
      <ChatBotPopup />   {/* ปุ่มแชท AI ลอยมุมขวา */}
    </>
  );
}
```

---

### `app/components/LandingPage.js` — UI หน้าหลัก

ประกอบด้วย:
- `<nav>` — แถบเมนูด้านบน
- `<section>` Hero — หัวข้อหลัก + CTA
- `<section>` Services — ตารางบริการและราคา
- `<section>` Why Us — จุดเด่น 4 ข้อ
- `<section>` Contact — ที่อยู่ เวลา เบอร์โทร
- `<footer>` — ท้ายหน้า

**แก้ไขข้อมูล:** เปลี่ยนข้อมูลตรงๆ ใน array `services[]` หรือเชื่อมต่อ Supabase จริงๆ

---

### `app/components/ChatBotPopup.js` — AI Chat Widget

**Flow การทำงาน:**

```
1. ผู้ใช้คลิกปุ่ม 🦷 (มุมขวาล่าง)
2. กล่อง Chat เปิดขึ้น
3. ผู้ใช้พิมพ์ข้อความ → กด Enter หรือปุ่ม "ส่ง"
4. ส่ง POST ไปที่ /api/chat พร้อม messages ทั้งหมด
5. รอ response → แสดงคำตอบของ AI
```

**State หลัก:**
```js
const [open, setOpen]       // เปิด/ปิดกล่องแชท
const [messages, setMessages] // ประวัติการสนทนา
const [input, setInput]       // ข้อความที่กำลังพิมพ์
const [loading, setLoading]   // กำลังรอ AI ตอบ
```

---

### `app/api/chat/route.js` — API หลัก (สำคัญที่สุด)

```
POST /api/chat
Body: { messages: [{ role, content }, ...] }
```

**ขั้นตอนการทำงาน:**

```
1. รับ messages จาก client
2. ดึง clinic_config จาก Supabase (ชื่อคลินิก เวลา ราคา)
3. สร้าง System Prompt รวมข้อมูลคลินิก
4. ส่งหา Anthropic Claude API
5. คืน { reply: "คำตอบของ AI" } กลับไป
```

**ทำไมต้องส่ง messages ทั้งหมด?**
เพราะ Claude ไม่มีหน่วยความจำ — ต้องส่งประวัติทุกครั้งเพื่อให้ AI "จำ" การสนทนา

---

### `lib/supabase.js` — Supabase Helper

| Function | ทำอะไร |
|----------|--------|
| `getClinicConfig()` | ดึงข้อมูลคลินิก (ชื่อ, ที่อยู่, เวลา) |
| `getClinicServices()` | ดึงรายการบริการและราคา |
| `buildSystemPrompt(clinic, services)` | สร้าง prompt สำหรับ AI |

**System Prompt คืออะไร?**
คือคำสั่งที่บอก AI ว่าตัวเองคือใคร รู้อะไร และต้องตอบยังไง
เปรียบเหมือน "คู่มือพนักงาน" ที่ใส่ให้ AI อ่านก่อนทุกครั้ง

---

### `lib/auth.js` — JWT Authentication

**JWT คืออะไร?**
Token ที่เข้ารหัส ใช้พิสูจน์ตัวตนโดยไม่ต้องเก็บ session บน server

```
Login ครั้งแรก:
[username + password] → ตรวจสอบ → สร้าง JWT Token → เก็บใน Cookie

ทุก Request หลังจากนั้น:
[Cookie มี Token] → ตรวจ signature → ถ้าถูกต้อง = ผ่าน
```

| Function | ทำอะไร |
|----------|--------|
| `validateCredentials(u, p)` | เช็ค username/password |
| `generateToken(username)` | สร้าง JWT (อายุ 24 ชม.) |
| `getAuthFromRequest(req)` | ดึงและตรวจ token จาก cookie |
| `makeTokenCookie(token)` | สร้าง Set-Cookie header |
| `clearTokenCookie()` | ลบ cookie (logout) |

---

### `app/api/auth/login/route.js` — Login API

```
POST /api/auth/login
Body: { username: "admin", password: "xxxx" }

สำเร็จ:  200 + Set-Cookie: admin_token=JWT...
ล้มเหลว: 401 + { error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" }
```

---

## 8. การใช้งาน Admin Panel

### เข้าสู่ระบบ

1. เปิด http://localhost:3000/admin/login
2. ใส่ `ADMIN_USERNAME` และ `ADMIN_PASSWORD` จาก `.env.local`
3. กด **เข้าสู่ระบบ**
4. ระบบ redirect ไปที่ `/admin`

### หน้า Dashboard

แสดง:
- สถิติ (แชทวันนี้, นัดหมาย, บริการ, ลูกค้าใหม่)
- สถานะ AI Chatbot
- รายการบริการที่เปิดอยู่

### ออกจากระบบ

กดปุ่ม **"ออกจากระบบ"** → ระบบลบ Cookie → redirect ไปหน้า Login

---

## 9. การ Deploy ขึ้น Production

### แนะนำ: Vercel (ง่ายที่สุด)

```bash
# ติดตั้ง Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (ครั้งแรก)
vercel

# Deploy production
vercel --prod
```

**ตั้งค่า Environment Variables บน Vercel:**
1. เข้า https://vercel.com → Project → Settings → Environment Variables
2. ใส่ตัวแปรทุกตัวจาก `.env.local`

### ข้อควรระวัง Production

```env
# เปลี่ยนทุกอย่างจาก default!
ADMIN_USERNAME=ชื่อที่ซับซ้อน   ← ห้ามใช้ "admin"
ADMIN_PASSWORD=รหัสผ่านแข็งแกร่ง ← ตัวเลข + ตัวอักษร + สัญลักษณ์
JWT_SECRET=สุ่ม 64 ตัวอักษร       ← ยิ่งยาวยิ่งปลอดภัย
```

---

## 10. แก้ปัญหาที่พบบ่อย

### ❌ `Module not found: @/lib/supabase`

**สาเหตุ:** Next.js ไม่รู้จัก `@/` alias

**แก้:** ตรวจ `tsconfig.json` หรือ `jsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

หรือสร้างไฟล์ `jsconfig.json` ใหม่ด้วยข้อมูลด้านบน

---

### ❌ AI ตอบไม่ได้ / Error 502

**ตรวจสอบ:**
1. `ANTHROPIC_API_KEY` ถูกต้องใน `.env.local` ไหม?
2. มี credit ใน Anthropic account ไหม?
3. ดู log ใน terminal ที่รัน `npm run dev`

---

### ❌ ข้อมูลคลินิกไม่โหลด / ใช้ค่า default

**ตรวจสอบ:**
1. `SUPABASE_URL` และ `SUPABASE_ANON_KEY` ถูกต้องไหม?
2. เปิด RLS policy ให้ SELECT ได้ไหม?
3. มีข้อมูลใน table `clinic_config` ไหม? (ต้องมีอย่างน้อย 1 แถว)

---

### ❌ Login แล้วไม่ redirect

**สาเหตุ:** อาจเป็น cookie ไม่ถูก set เพราะรัน http ไม่ใช่ https

**แก้ชั่วคราว:** ในไฟล์ `lib/auth.js` เปลี่ยน `SameSite=Lax` → `SameSite=None; Secure` เฉพาะ production

---

### ❌ หน้า Admin ไม่มีการ Guard (ใครก็เข้าได้)

ขณะนี้ `/admin` ยังไม่มี middleware guard
**เพิ่ม middleware** สร้างไฟล์ `middleware.js` ที่ root:

```js
import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("admin_token");
  if (!token && request.nextUrl.pathname.startsWith("/admin")) {
    if (!request.nextUrl.pathname.includes("/login")) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
```

---

## 🔐 Security Checklist

- [ ] เปลี่ยน `ADMIN_PASSWORD` จาก default
- [ ] `JWT_SECRET` ยาวและสุ่ม
- [ ] ไม่ commit `.env.local` ขึ้น git (เช็ค `.gitignore`)
- [ ] เปิด RLS ใน Supabase ทุก table
- [ ] เพิ่ม `middleware.js` เพื่อ guard `/admin`

---

## 📞 ต้องการช่วยเพิ่มเติม?

| ฟีเจอร์ | สิ่งที่ต้องทำ |
|---------|-------------|
| บันทึกการนัดหมาย | สร้าง table `appointments` ใน Supabase + API route |
| แจ้งเตือน LINE | เชื่อมต่อ LINE Messaging API ใน `/api/chat` |
| ประวัติแชท | บันทึก messages ลง Supabase ทุก conversation |
| หลายคลินิก | เพิ่ม `clinic_id` ใน tables + multi-tenant logic |

---

*สร้างด้วย ❤️ สำหรับคลินิกสไมล์เพลส*
