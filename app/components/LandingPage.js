"use client";

const services = [
  { icon: "🦷", name: "ตรวจฟัน / ปรึกษา", price: "ฟรี" },
  { icon: "🪥", name: "ขูดหินปูน", price: "800 บาท" },
  { icon: "🔧", name: "อุดฟัน", price: "500–800 บาท" },
  { icon: "✂️", name: "ถอนฟัน", price: "500–1,500 บาท" },
  { icon: "😁", name: "จัดฟัน", price: "เริ่ม 35,000 บาท" },
  { icon: "✨", name: "ฟอกสีฟัน", price: "3,500 บาท" },
  { icon: "🦴", name: "รากฟันเทียม", price: "เริ่ม 25,000 บาท" },
  { icon: "😊", name: "ฟันปลอม", price: "เริ่ม 3,500 บาท" },
];

export default function LandingPage() {
  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <span style={styles.logo}>🦷 สไมล์เพลส</span>
        <div style={styles.navLinks}>
          <a href="#services" style={styles.navLink}>บริการ</a>
          <a href="#contact" style={styles.navLink}>ติดต่อ</a>
          <a href="/admin/login" style={styles.navBtn}>แอดมิน</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.heroTag}>คลินิกทันตกรรม</p>
          <h1 style={styles.heroTitle}>สไมล์เพลส</h1>
          <p style={styles.heroSub}>
            ดูแลสุขภาพฟันที่คุณไว้วางใจได้<br />
            พร้อม AI ผู้ช่วยตลอด 24 ชั่วโมง
          </p>
          <a href="#services" style={styles.heroBtn}>ดูบริการของเรา →</a>
        </div>
        <div style={styles.heroArt}>
          <div style={styles.toothIcon}>🦷</div>
        </div>
      </section>

      {/* Services */}
      <section id="services" style={styles.section}>
        <h2 style={styles.sectionTitle}>บริการของเรา</h2>
        <p style={styles.sectionSub}>ครบทุกความต้องการด้านทันตกรรม</p>
        <div style={styles.grid}>
          {services.map((s, i) => (
            <div key={i} style={styles.card}>
              <span style={styles.cardIcon}>{s.icon}</span>
              <h3 style={styles.cardName}>{s.name}</h3>
              <p style={styles.cardPrice}>{s.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section style={styles.whySection}>
        <h2 style={styles.sectionTitle}>ทำไมต้องเลือกเรา</h2>
        <div style={styles.whyGrid}>
          {[
            { icon: "👨‍⚕️", title: "ทันตแพทย์ผู้เชี่ยวชาญ", desc: "ทีมแพทย์มากประสบการณ์ ใส่ใจทุกการรักษา" },
            { icon: "🏥", title: "อุปกรณ์ทันสมัย", desc: "เครื่องมือมาตรฐานสากล ปลอดภัย สะอาด" },
            { icon: "🤖", title: "AI ผู้ช่วย 24 ชม.", desc: "สอบถามข้อมูล นัดหมาย ได้ตลอดเวลา" },
            { icon: "💰", title: "ราคาโปร่งใส", desc: "บอกราคาก่อนรักษา ไม่มีค่าใช้จ่ายซ่อนเร้น" },
          ].map((w, i) => (
            <div key={i} style={styles.whyCard}>
              <span style={styles.whyIcon}>{w.icon}</span>
              <h3 style={styles.whyTitle}>{w.title}</h3>
              <p style={styles.whyDesc}>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.contact}>
        <h2 style={styles.contactTitle}>ติดต่อเรา</h2>
        <div style={styles.contactGrid}>
          <div style={styles.contactItem}>
            <span style={styles.contactIcon}>📍</span>
            <div>
              <strong>ที่อยู่</strong>
              <p style={styles.contactText}>123 ถนนสุขุมวิท แขวงคลองเตย กรุงเทพฯ</p>
            </div>
          </div>
          <div style={styles.contactItem}>
            <span style={styles.contactIcon}>📞</span>
            <div>
              <strong>โทรศัพท์</strong>
              <p style={styles.contactText}>02-xxx-xxxx</p>
            </div>
          </div>
          <div style={styles.contactItem}>
            <span style={styles.contactIcon}>🕐</span>
            <div>
              <strong>เวลาทำการ</strong>
              <p style={styles.contactText}>จันทร์–เสาร์ 09:00–18:00 น.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 คลินิกทันตกรรม สไมล์เพลส · สงวนลิขสิทธิ์</p>
      </footer>
    </div>
  );
}

const C = {
  teal: "#0d9488",
  tealLight: "#ccfbf1",
  tealDark: "#0f766e",
  navy: "#0f172a",
  gray: "#64748b",
  grayLight: "#f8fafc",
  white: "#ffffff",
};

const styles = {
  page: { fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif", color: C.navy, background: C.white },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 48px", background: C.white, borderBottom: `1px solid ${C.tealLight}`, position: "sticky", top: 0, zIndex: 100 },
  logo: { fontSize: 20, fontWeight: 700, color: C.teal },
  navLinks: { display: "flex", gap: 24, alignItems: "center" },
  navLink: { textDecoration: "none", color: C.gray, fontSize: 15 },
  navBtn: { textDecoration: "none", background: C.teal, color: C.white, padding: "8px 18px", borderRadius: 8, fontSize: 14, fontWeight: 600 },
  hero: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "80px 48px", background: `linear-gradient(135deg, ${C.tealLight} 0%, ${C.white} 60%)`, minHeight: "70vh" },
  heroContent: { maxWidth: 520 },
  heroTag: { color: C.teal, fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  heroTitle: { fontSize: 56, fontWeight: 800, color: C.navy, lineHeight: 1.1, margin: "0 0 16px" },
  heroSub: { fontSize: 18, color: C.gray, lineHeight: 1.7, marginBottom: 32 },
  heroBtn: { display: "inline-block", background: C.teal, color: C.white, padding: "14px 28px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 16 },
  heroArt: { fontSize: 0 },
  toothIcon: { fontSize: 160, filter: "drop-shadow(0 20px 40px rgba(13,148,136,0.2))", animation: "float 3s ease-in-out infinite" },
  section: { padding: "80px 48px", background: C.white },
  sectionTitle: { textAlign: "center", fontSize: 34, fontWeight: 800, color: C.navy, marginBottom: 8 },
  sectionSub: { textAlign: "center", color: C.gray, fontSize: 16, marginBottom: 48 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20, maxWidth: 1000, margin: "0 auto" },
  card: { background: C.grayLight, borderRadius: 16, padding: "28px 20px", textAlign: "center", border: `2px solid transparent`, transition: "all 0.2s", cursor: "default" },
  cardIcon: { fontSize: 36, display: "block", marginBottom: 12 },
  cardName: { fontSize: 15, fontWeight: 700, color: C.navy, margin: "0 0 8px" },
  cardPrice: { fontSize: 14, color: C.teal, fontWeight: 600, margin: 0 },
  whySection: { padding: "80px 48px", background: C.tealLight },
  whyGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 24, maxWidth: 1000, margin: "48px auto 0" },
  whyCard: { background: C.white, borderRadius: 16, padding: 28, textAlign: "center" },
  whyIcon: { fontSize: 40, display: "block", marginBottom: 12 },
  whyTitle: { fontSize: 16, fontWeight: 700, color: C.navy, margin: "0 0 8px" },
  whyDesc: { fontSize: 14, color: C.gray, margin: 0, lineHeight: 1.6 },
  contact: { padding: "80px 48px", background: C.white },
  contactTitle: { textAlign: "center", fontSize: 34, fontWeight: 800, color: C.navy, marginBottom: 48 },
  contactGrid: { display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap", maxWidth: 900, margin: "0 auto" },
  contactItem: { display: "flex", gap: 16, alignItems: "flex-start" },
  contactIcon: { fontSize: 28 },
  contactText: { color: C.gray, margin: "4px 0 0", fontSize: 15 },
  footer: { background: C.navy, color: "#94a3b8", textAlign: "center", padding: "24px 48px", fontSize: 14 },
};
