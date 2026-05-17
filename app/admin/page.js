"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ตัวอย่างข้อมูล stat (เชื่อมต่อ Supabase จริงได้ภายหลัง)
const stats = [
  { label: "แชทวันนี้", value: "24", icon: "💬", color: "#0d9488" },
  { label: "นัดหมายรอยืนยัน", value: "8", icon: "📅", color: "#7c3aed" },
  { label: "บริการทั้งหมด", value: "8", icon: "🦷", color: "#0369a1" },
  { label: "ลูกค้าใหม่", value: "12", icon: "👤", color: "#b45309" },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div style={styles.page}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
          <span style={styles.logoIcon}>🦷</span>
          <span style={styles.logoText}>สไมล์เพลส</span>
        </div>
        <nav style={styles.nav}>
          {[
            { icon: "📊", label: "ภาพรวม", active: true },
            { icon: "💬", label: "ประวัติแชท" },
            { icon: "📅", label: "นัดหมาย" },
            { icon: "🛠️", label: "จัดการบริการ" },
            { icon: "⚙️", label: "ตั้งค่าคลินิก" },
          ].map((item) => (
            <div key={item.label} style={{ ...styles.navItem, ...(item.active ? styles.navItemActive : {}) }}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>
        <button style={styles.logoutBtn} onClick={handleLogout} disabled={loading}>
          🚪 {loading ? "กำลังออก..." : "ออกจากระบบ"}
        </button>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.topBar}>
          <div>
            <h1 style={styles.pageTitle}>ภาพรวมระบบ</h1>
            <p style={styles.pageSub}>ยินดีต้อนรับ, แอดมิน 👋</p>
          </div>
          <div style={styles.badge}>● Live</div>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          {stats.map((s) => (
            <div key={s.label} style={{ ...styles.statCard, borderLeft: `4px solid ${s.color}` }}>
              <div style={{ ...styles.statIcon, background: `${s.color}15` }}>{s.icon}</div>
              <div>
                <div style={styles.statValue}>{s.value}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Sections */}
        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <h2 style={styles.cardTitle}>🤖 สถานะ AI Chatbot</h2>
            <div style={styles.statusRow}>
              <span style={styles.dot}>●</span>
              <span>เชื่อมต่อ Anthropic API</span>
            </div>
            <div style={styles.statusRow}>
              <span style={styles.dot}>●</span>
              <span>โหลด System Prompt จาก Supabase</span>
            </div>
            <div style={styles.statusRow}>
              <span style={styles.dot}>●</span>
              <span>พร้อมรับแชท 24 ชั่วโมง</span>
            </div>
          </div>
          <div style={styles.infoCard}>
            <h2 style={styles.cardTitle}>📋 บริการที่เปิดอยู่</h2>
            {["ตรวจฟัน ฟรี", "ขูดหินปูน 800 บาท", "จัดฟัน เริ่ม 35,000 บาท", "รากฟันเทียม เริ่ม 25,000 บาท"].map((s) => (
              <div key={s} style={styles.serviceRow}>✅ {s}</div>
            ))}
            <p style={styles.editHint}>แก้ไขข้อมูลใน Supabase &rarr; clinic_services</p>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: { display: "flex", minHeight: "100vh", fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif", background: "#f8fafc" },
  sidebar: { width: 240, background: "#0f172a", display: "flex", flexDirection: "column", padding: "24px 0" },
  sidebarLogo: { display: "flex", alignItems: "center", gap: 10, padding: "0 24px 28px" },
  logoIcon: { fontSize: 28 },
  logoText: { color: "#fff", fontWeight: 800, fontSize: 16 },
  nav: { flex: 1 },
  navItem: { display: "flex", alignItems: "center", gap: 10, padding: "12px 24px", color: "#94a3b8", fontSize: 14, cursor: "pointer" },
  navItemActive: { background: "#1e293b", color: "#0d9488", fontWeight: 700 },
  logoutBtn: { margin: "16px", background: "#1e293b", color: "#94a3b8", border: "none", borderRadius: 10, padding: "12px", fontSize: 14, cursor: "pointer" },
  main: { flex: 1, padding: "36px 40px", overflowY: "auto" },
  topBar: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 },
  pageTitle: { fontSize: 26, fontWeight: 800, color: "#0f172a", margin: 0 },
  pageSub: { fontSize: 14, color: "#64748b", marginTop: 4 },
  badge: { background: "#dcfce7", color: "#16a34a", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 28 },
  statCard: { background: "#fff", borderRadius: 14, padding: "20px 22px", display: "flex", gap: 16, alignItems: "center", boxShadow: "0 1px 8px rgba(0,0,0,0.05)" },
  statIcon: { width: 48, height: 48, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 },
  statValue: { fontSize: 28, fontWeight: 800, color: "#0f172a" },
  statLabel: { fontSize: 13, color: "#64748b", marginTop: 2 },
  infoGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  infoCard: { background: "#fff", borderRadius: 16, padding: "24px 28px", boxShadow: "0 1px 8px rgba(0,0,0,0.05)" },
  cardTitle: { fontSize: 17, fontWeight: 700, color: "#0f172a", margin: "0 0 16px" },
  statusRow: { display: "flex", gap: 10, alignItems: "center", color: "#334155", fontSize: 14, marginBottom: 10 },
  dot: { color: "#16a34a", fontSize: 16 },
  serviceRow: { fontSize: 14, color: "#334155", marginBottom: 8 },
  editHint: { fontSize: 12, color: "#94a3b8", marginTop: 12 },
};
