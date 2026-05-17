/**
 * Supabase Helper Functions
 * ดึงข้อมูลคลินิก, บริการ และสร้าง System Prompt
 */

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY;

export async function getClinicConfig() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/clinic_config?select=*`,
      { headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.length > 0 ? data[0] : null;
  } catch (err) {
    console.error("getClinicConfig error:", err);
    return null;
  }
}

export async function getClinicServices() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/clinic_services?select=*&order=display_order`,
      { headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" } }
    );
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error("getClinicServices error:", err);
    return [];
  }
}

export function buildSystemPrompt(clinic, services) {
  const c = clinic ?? {};
  const name = c.clinic_name ?? "คลินิกทันตกรรม สไมล์เพลส";
  const assistant = c.assistant_name ?? "น้องฟัน";
  const address = c.address ?? "123 ถนนสุขุมวิท แขวงคลองเตย กรุงเทพฯ";
  const hours = c.business_hours ?? "จันทร์–เสาร์ 09:00–18:00 น.";
  const phone = c.phone ?? "02-xxx-xxxx";

  const serviceLines =
    services.length > 0
      ? services.map((s) => `- ${s.service_name}: ${s.price}`).join("\n")
      : "- ตรวจฟัน/ปรึกษา: ฟรี\n- ขูดหินปูน: 800 บาท\n- อุดฟัน: 500–800 บาท\n- ถอนฟัน: 500–1,500 บาท\n- จัดฟัน: เริ่มต้น 35,000 บาท\n- ฟันปลอม: เริ่มต้น 3,500 บาท\n- ฟอกสีฟัน: 3,500 บาท\n- รากฟันเทียม: เริ่มต้น 25,000 บาท";

  return `คุณคือผู้ช่วยของ "${name}" ชื่อของคุณคือ "${assistant}"

=== ข้อมูลคลินิก ===
ชื่อ: ${name}
ที่อยู่: ${address}
เวลาทำการ: ${hours}
เบอร์โทร: ${phone}

=== บริการและราคา ===
${serviceLines}

=== กฎการตอบ ===
1. ตอบภาษาไทยเสมอ ใช้ภาษาที่เป็นมิตร สุภาพ อ่านง่าย
2. ถ้ามีคนถามเรื่องจองนัด ให้ถามชื่อ เบอร์โทร และวันที่ที่สะดวก
3. ถ้าไม่ทราบข้อมูล ให้บอกให้โทรมาที่คลินิกโดยตรง
4. ห้ามวินิจฉัยโรคหรือให้คำแนะนำทางการแพทย์เกินขอบเขต
5. ตอบกระชับ ชัดเจน ไม่เกิน 3-4 ประโยคต่อข้อความ
6. ถ้ามีคนถามเรื่องราคา ให้บอกราคาและแนะนำให้มาตรวจก่อนเพื่อประเมินราคาจริง`;
}
