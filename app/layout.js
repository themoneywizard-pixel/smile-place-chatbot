export const metadata = {
  title: "คลินิกทันตกรรม สไมล์เพลส",
  description: "ดูแลสุขภาพฟันที่คุณไว้วางใจได้ พร้อม AI ผู้ช่วยตลอด 24 ชม.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
