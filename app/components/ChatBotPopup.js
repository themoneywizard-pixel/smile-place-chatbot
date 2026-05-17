"use client";

import { useState, useRef, useEffect } from "react";

export default function ChatBotPopup() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "สวัสดีค่ะ 😊 หนูชื่อ น้องฟัน ผู้ช่วยของคลินิกสไมล์เพลส มีอะไรให้ช่วยได้เลยนะคะ!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply ?? "ขออภัยค่ะ เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง" }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "ขออภัยค่ะ ไม่สามารถเชื่อมต่อได้ในขณะนี้" }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Floating Button */}
      <button onClick={() => setOpen(!open)} style={styles.fab} title="คุยกับน้องฟัน">
        {open ? "✕" : "🦷"}
        {!open && <span style={styles.fabBadge}>AI</span>}
      </button>

      {/* Chat Window */}
      {open && (
        <div style={styles.window}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.headerLeft}>
              <div style={styles.avatar}>🦷</div>
              <div>
                <div style={styles.botName}>น้องฟัน</div>
                <div style={styles.botStatus}>● ออนไลน์ตลอด 24 ชม.</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={styles.closeBtn}>✕</button>
          </div>

          {/* Messages */}
          <div style={styles.messages}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
                {m.role === "assistant" && <div style={styles.msgAvatar}>🦷</div>}
                <div style={m.role === "user" ? styles.userBubble : styles.botBubble}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12 }}>
                <div style={styles.msgAvatar}>🦷</div>
                <div style={styles.botBubble}>
                  <span style={styles.typing}>กำลังพิมพ์...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Replies */}
          <div style={styles.quickReplies}>
            {["ราคาขูดหินปูน?", "เปิดกี่โมง?", "อยากจองนัด"].map((q) => (
              <button key={q} style={styles.quickBtn} onClick={() => { setInput(q); }}>
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={styles.inputRow}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="พิมพ์ข้อความ..."
              rows={1}
              style={styles.textarea}
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading || !input.trim()} style={styles.sendBtn}>
              ส่ง
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const C = { teal: "#0d9488", tealLight: "#ccfbf1", tealDark: "#0f766e", navy: "#0f172a", gray: "#64748b", white: "#ffffff" };

const styles = {
  fab: { position: "fixed", bottom: 28, right: 28, width: 60, height: 60, borderRadius: "50%", background: C.teal, border: "none", fontSize: 26, cursor: "pointer", zIndex: 9999, boxShadow: "0 4px 20px rgba(13,148,136,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: C.white },
  fabBadge: { position: "absolute", top: -4, right: -4, background: "#ef4444", color: C.white, borderRadius: 10, fontSize: 9, padding: "2px 5px", fontWeight: 700 },
  window: { position: "fixed", bottom: 100, right: 28, width: 360, height: 520, background: C.white, borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", zIndex: 9998, overflow: "hidden", fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif" },
  header: { background: C.teal, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  headerLeft: { display: "flex", gap: 10, alignItems: "center" },
  avatar: { width: 40, height: 40, borderRadius: "50%", background: C.tealLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 },
  botName: { color: C.white, fontWeight: 700, fontSize: 15 },
  botStatus: { color: "#a7f3d0", fontSize: 11 },
  closeBtn: { background: "transparent", border: "none", color: C.white, fontSize: 18, cursor: "pointer" },
  messages: { flex: 1, overflowY: "auto", padding: "16px 14px", display: "flex", flexDirection: "column" },
  msgAvatar: { width: 28, height: 28, borderRadius: "50%", background: C.tealLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, marginRight: 8, flexShrink: 0, alignSelf: "flex-end" },
  botBubble: { background: "#f1f5f9", color: C.navy, padding: "10px 14px", borderRadius: "16px 16px 16px 4px", maxWidth: "75%", fontSize: 14, lineHeight: 1.6 },
  userBubble: { background: C.teal, color: C.white, padding: "10px 14px", borderRadius: "16px 16px 4px 16px", maxWidth: "75%", fontSize: 14, lineHeight: 1.6 },
  typing: { color: C.gray, fontStyle: "italic" },
  quickReplies: { display: "flex", gap: 6, padding: "8px 14px", flexWrap: "wrap" },
  quickBtn: { background: C.tealLight, color: C.teal, border: "none", borderRadius: 20, padding: "5px 12px", fontSize: 12, cursor: "pointer", fontWeight: 600 },
  inputRow: { display: "flex", gap: 8, padding: "10px 14px 14px", borderTop: "1px solid #e2e8f0" },
  textarea: { flex: 1, border: "1px solid #e2e8f0", borderRadius: 12, padding: "10px 14px", fontSize: 14, resize: "none", fontFamily: "inherit", outline: "none" },
  sendBtn: { background: C.teal, color: C.white, border: "none", borderRadius: 12, padding: "0 18px", fontSize: 14, fontWeight: 700, cursor: "pointer" },
};
