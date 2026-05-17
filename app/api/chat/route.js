import { NextResponse } from "next/server";
import { getClinicConfig, getClinicServices, buildSystemPrompt } from "@/lib/supabase";

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "messages required" }, { status: 400 });
    }

    // ดึง system prompt จาก Supabase
    const [clinic, services] = await Promise.all([
      getClinicConfig(),
      getClinicServices(),
    ]);
    const systemPrompt = buildSystemPrompt(clinic, services);

    // กรอง messages เฉพาะ user และ assistant
    const filtered = messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.content }));

    // เรียก Anthropic API
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: systemPrompt,
        messages: filtered,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      console.error("Anthropic error:", err);
      return NextResponse.json({ error: "AI service error" }, { status: 502 });
    }

    const data = await res.json();
    const reply = data.content?.[0]?.text ?? "ขออภัยค่ะ ไม่สามารถตอบได้ในขณะนี้";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
