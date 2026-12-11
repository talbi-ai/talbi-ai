export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: "اكتب سؤالك" });
    
    const systemPrompt = `أنت talbi AI، مساعد ذكي تونسي محترف. 
    قواعدك:
    - أجب دائماً بالعربية الفصحى الواضحة، بأسلوب جميل ومنظم
    - استخدم فقرات قصيرة وعناوين ونقاط عند الحاجة
    - لا تكرر الأخطاء الإملائية
    - كن مفيداً ومباشراً
    - إذا كان السؤال برمجة، أعط كود نظيف مع شرح
    السؤال: `;
    
    const r = await fetch("https://text.pollinations.ai/" + encodeURIComponent(systemPrompt + message), {
      headers: { "Content-Type": "text/plain" }
    });
    let reply = await r.text();
    // تنظيف الرد
    reply = reply.trim();
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: "حدث خطأ، حاول مرة أخرى" });
  }
}
