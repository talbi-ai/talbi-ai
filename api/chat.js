export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: "اكتب سؤالك أولاً" });
    const r = await fetch("https://text.pollinations.ai/" + encodeURIComponent("أنت talbi AI مساعد ذكي عربي. السؤال: " + message));
    const reply = await r.text();
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: "خطأ في الخادم" });
  }
}
