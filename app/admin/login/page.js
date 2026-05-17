"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "เข้าสู่ระบบไม่สำเร็จ");
      } else {
        router.push("/admin");
      }
    } catch {
      setError("ไม่สามารถเชื่อมต่อ server ได้");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>🦷</div>
        <h1 style={styles.title}>สไมล์เพลส</h1>
        <p style={styles.sub}>ระบบจัดการคลินิก</p>

        {error && <div style={styles.error}>{error}</div>}

        <input
          style={styles.input}
          placeholder="ชื่อผู้ใช้"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="รหัสผ่าน"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <button style={styles.btn} onClick={handleLogin} disabled={loading}>
          {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
        </button>

        <a href="/" style={styles.backLink}>← กลับหน้าหลัก</a>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f0fdf9", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif" },
  card: { background: "#fff", padding: "48px 40px", borderRadius: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.08)", width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 },
  logo: { fontSize: 56 },
  title: { fontSize: 26, fontWeight: 800, color: "#0f172a", margin: 0 },
  sub: { fontSize: 14, color: "#64748b", marginTop: -4 },
  error: { width: "100%", background: "#fef2f2", color: "#dc2626", padding: "10px 14px", borderRadius: 10, fontSize: 14, textAlign: "center" },
  input: { width: "100%", border: "1px solid #e2e8f0", borderRadius: 12, padding: "12px 16px", fontSize: 15, outline: "none", boxSizing: "border-box", fontFamily: "inherit" },
  btn: { width: "100%", background: "#0d9488", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 4 },
  backLink: { color: "#64748b", fontSize: 13, textDecoration: "none", marginTop: 8 },
};
