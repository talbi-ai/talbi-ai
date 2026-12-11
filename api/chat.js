<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>talbi AI - مساعدك الذكي المتكامل</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#070b18;color:#e2e8f0;font-family:'Tajawal',sans-serif;min-height:100vh;display:flex;flex-direction:column}
header{background:rgba(15,23,42,0.9);backdrop-filter:blur(10px);border-bottom:1px solid #1e293b;padding:16px 5%;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10}
.logo{display:flex;align-items:center;gap:12px;font-size:24px;font-weight:900;color:#8b9cff}
.logo-icon{width:42px;height:42px;background:linear-gradient(135deg,#667cf6,#8b9cff);border-radius:12px;display:flex;align-items:center;justify-content:center;color:white;font-size:20px}
.logo span{color:#fff}.logo small{font-size:12px;color:#94a3b8;font-weight:400;display:block}
.nav{color:#94a3b8;font-size:14px}
.hero{max-width:900px;margin:30px auto 10px;padding:0 20px;text-align:center}
.hero h1{font-size:42px;font-weight:900;line-height:1.2;margin-bottom:12px}
.hero h1 span{background:linear-gradient(90deg,#667cf6,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p{color:#94a3b8;font-size:17px;margin-bottom:25px}
.features{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:25px}
.feat{background:#121c33;border:1px solid #1e2f4f;border-radius:30px;padding:8px 16px;font-size:13px;color:#94a3b8}
.feat i{color:#667cf6;margin-left:5px}
.container{max-width:900px;margin:0 auto;padding:0 20px 30px;flex:1;width:100%}
.chat-box{background:#0f172a;border:1px solid #1e293b;border-radius:24px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5)}
.messages{height:460px;overflow-y:auto;padding:20px;background:linear-gradient(180deg,#0f172a 0%,#0a0f1e 100%)}
.msg{margin-bottom:16px;display:flex;gap:12px;animation:fadeIn 0.3s}
@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.avatar{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.bot-msg .avatar{background:#1e293b;color:#8b9cff}.user-msg .avatar{background:#667cf6;color:white}
.bubble{max-width:80%;padding:14px 18px;border-radius:18px;font-size:15px;line-height:1.8;white-space:pre-wrap;word-break:break-word}
.bot-msg .bubble{background:#1a2744;border:1px solid #24324d;border-top-right-radius:4px}
.user-msg{flex-direction:row-reverse}.user-msg .bubble{background:linear-gradient(135deg,#667cf6,#7c3aed);color:white;border-top-left-radius:4px}
.input-area{background:#0f172a;border-top:1px solid #1e293b;padding:16px;display:flex;gap:12px;align-items:flex-end}
textarea{flex:1;background:#0b1221;border:1px solid #1e293b;border-radius:14px;padding:14px 16px;color:white;font-family:inherit;font-size:15px;resize:none;min-height:56px;max-height:140px;outline:none;transition:0.2s}
textarea:focus{border-color:#667cf6;box-shadow:0 0 0 3px rgba(102,124,246,0.15)}
.send-btn{width:56px;height:56px;background:linear-gradient(135deg,#667cf6,#8b9cff);border:0;border-radius:14px;color:white;font-size:20px;cursor:pointer;transition:0.2s;display:flex;align-items:center;justify-content:center}
.send-btn:hover{transform:scale(1.05)}.send-btn:disabled{opacity:0.5;cursor:not-allowed}
.typing{display:flex;gap:4px;padding:14px 18px;background:#1a2744;border-radius:18px;width:fit-content}
.dot{width:8px;height:8px;background:#667cf6;border-radius:50%;animation:bounce 1.4s infinite}
.dot:nth-child(2){animation-delay:0.2s}.dot:nth-child(3){animation-delay:0.4s}
@keyframes bounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
footer{text-align:center;padding:20px;color:#475569;font-size:12px}
.suggestions{display:flex;gap:8px;padding:0 20px 12px;overflow-x:auto}
.sug{background:#1a2744;border:1px solid #24324d;border-radius:20px;padding:8px 14px;font-size:13px;white-space:nowrap;cursor:pointer;transition:0.2s}
.sug:hover{background:#24324d;color:white}
</style>
</head>
<body>
<header>
<div class="logo"><div class="logo-icon"><i class="fas fa-brain"></i></div><div>talbi <span>AI</span><small>مساعدك الذكي</small></div></div>
<div class="nav"><i class="fas fa-circle" style="color:#22c55e;font-size:10px"></i> متصل الآن</div>
</header>

<div class="hero">
<h1>مرحباً بك في <span>talbi AI</span></h1>
<p>ذكاء اصطناعي تونسي يساعدك في البرمجة، التعلم، الكتابة والإبداع</p>
<div class="features">
<div class="feat"><i class="fas fa-bolt"></i> سريع ومجاني</div>
<div class="feat"><i class="fas fa-shield-halved"></i> بدون مفاتيح</div>
<div class="feat"><i class="fas fa-language"></i> عربي احترافي</div>
<div class="feat"><i class="fas fa-code"></i> يفهم البرمجة</div>
</div>
</div>

<div class="container">
<div class="chat-box">
<div class="suggestions">
<div class="sug" onclick="ask('اشرح لي لغة بايثون ببساطة')">🐍 بايثون</div>
<div class="sug" onclick="ask('اكتب لي قصة قصيرة')">📖 قصة</div>
<div class="sug" onclick="ask('كيف أتعلم البرمجة من الصفر؟')">💻 تعلم البرمجة</div>
<div class="sug" onclick="ask('ساعدني في كتابة سيرة ذاتية')">📄 سيرة ذاتية</div>
</div>
<div class="messages" id="messages">
<div class="msg bot-msg"><div class="avatar"><i class="fas fa-robot"></i></div><div class="bubble">أهلاً يا براء! 👋 أنا <b>talbi AI</b>، مساعدك الذكي المطور.

أقدر أساعدك في:
• 💻 كتابة وشرح الأكواد
• 📚 الشرح والتلخيص
• ✍️ كتابة المحتوى
• 💡 أفكار لمشاريعك

اسألني أي شيء! ✨</div></div>
</div>
<div class="input-area">
<textarea id="input" placeholder="اكتب سؤالك هنا... (Enter للإرسال)"></textarea>
<button class="send-btn" id="sendBtn" onclick="sendMessage()"><i class="fas fa-paper-plane"></i></button>
</div>
</div>
</div>

<footer>© 2026 talbi AI - صُنع في تونس بكل حب 🇹🇳 - talbi-ai.vercel.app</footer>

<script>
const messagesEl = document.getElementById('messages');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('sendBtn');

function ask(text){ inputEl.value=text; sendMessage(); }

async function sendMessage(){
  const text = inputEl.value.trim(); if(!text) return;
  addMessage(text,'user');
  inputEl.value=''; inputEl.style.height='56px';
  sendBtn.disabled=true;
  const typingId = showTyping();
  
  try{
    const system = `أنت talbi AI، مساعد ذكي تونسي محترف جداً. اسمك talbi AI صممك براء الطالبي. 
    قواعد الكتابة:
    - أجب بالعربية الفصحى الواضحة والمنظمة
    - استخدم عناوين، نقاط، فقرات قصيرة
    - إذا كان سؤال برمجة أعط كود نظيف مع شرح سطر بسطر
    - كن ودود ومحفز
    - لا تقل أنك نموذج لغوي، أنت talbi AI
    السؤال: `;
    const res = await fetch(`https://text.pollinations.ai/${encodeURIComponent(system+text)}?model=openai`);
    let answer = await res.text();
    if(!answer) throw new Error();
    removeTyping(typingId);
    addMessage(answer.trim(),'bot');
  }catch(e){
    removeTyping(typingId);
    addMessage('عذراً، حدث خطأ بسيط في الاتصال. حاول مرة أخرى، أنا هنا! 🔄','bot');
  }
  sendBtn.disabled=false; inputEl.focus();
}

function addMessage(text,type){
  const div=document.createElement('div'); div.className=`msg ${type}-msg`;
  const avatar=type==='user'?'<i class="fas fa-user"></i>':'<i class="fas fa-robot"></i>';
  div.innerHTML=`<div class="avatar">${avatar}</div><div class="bubble">${escapeHtml(text)}</div>`;
  messagesEl.appendChild(div); messagesEl.scrollTop=messagesEl.scrollHeight;
}
function showTyping(){
  const id='typing-'+Date.now();
  const div=document.createElement('div'); div.id=id; div.className='msg bot-msg';
  div.innerHTML=`<div class="avatar"><i class="fas fa-robot"></i></div><div class="typing"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>`;
  messagesEl.appendChild(div); messagesEl.scrollTop=messagesEl.scrollHeight; return id;
}
function removeTyping(id){ const el=document.getElementById(id); if(el) el.remove(); }
function escapeHtml(t){ return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
inputEl.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendMessage(); } });
inputEl.addEventListener('input',()=>{ inputEl.style.height='auto'; inputEl.style.height=Math.min(inputEl.scrollHeight,140)+'px'; });
</script>
</body>
</html><!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>talbi AI - مساعدك الذكي المتكامل</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#070b18;color:#e2e8f0;font-family:'Tajawal',sans-serif;min-height:100vh;display:flex;flex-direction:column}
header{background:rgba(15,23,42,0.9);backdrop-filter:blur(10px);border-bottom:1px solid #1e293b;padding:16px 5%;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10}
.logo{display:flex;align-items:center;gap:12px;font-size:24px;font-weight:900;color:#8b9cff}
.logo-icon{width:42px;height:42px;background:linear-gradient(135deg,#667cf6,#8b9cff);border-radius:12px;display:flex;align-items:center;justify-content:center;color:white;font-size:20px}
.logo span{color:#fff}.logo small{font-size:12px;color:#94a3b8;font-weight:400;display:block}
.nav{color:#94a3b8;font-size:14px}
.hero{max-width:900px;margin:30px auto 10px;padding:0 20px;text-align:center}
.hero h1{font-size:42px;font-weight:900;line-height:1.2;margin-bottom:12px}
.hero h1 span{background:linear-gradient(90deg,#667cf6,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p{color:#94a3b8;font-size:17px;margin-bottom:25px}
.features{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:25px}
.feat{background:#121c33;border:1px solid #1e2f4f;border-radius:30px;padding:8px 16px;font-size:13px;color:#94a3b8}
.feat i{color:#667cf6;margin-left:5px}
.container{max-width:900px;margin:0 auto;padding:0 20px 30px;flex:1;width:100%}
.chat-box{background:#0f172a;border:1px solid #1e293b;border-radius:24px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5)}
.messages{height:460px;overflow-y:auto;padding:20px;background:linear-gradient(180deg,#0f172a 0%,#0a0f1e 100%)}
.msg{margin-bottom:16px;display:flex;gap:12px;animation:fadeIn 0.3s}
@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.avatar{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.bot-msg .avatar{background:#1e293b;color:#8b9cff}.user-msg .avatar{background:#667cf6;color:white}
.bubble{max-width:80%;padding:14px 18px;border-radius:18px;font-size:15px;line-height:1.8;white-space:pre-wrap;word-break:break-word}
.bot-msg .bubble{background:#1a2744;border:1px solid #24324d;border-top-right-radius:4px}
.user-msg{flex-direction:row-reverse}.user-msg .bubble{background:linear-gradient(135deg,#667cf6,#7c3aed);color:white;border-top-left-radius:4px}
.input-area{background:#0f172a;border-top:1px solid #1e293b;padding:16px;display:flex;gap:12px;align-items:flex-end}
textarea{flex:1;background:#0b1221;border:1px solid #1e293b;border-radius:14px;padding:14px 16px;color:white;font-family:inherit;font-size:15px;resize:none;min-height:56px;max-height:140px;outline:none;transition:0.2s}
textarea:focus{border-color:#667cf6;box-shadow:0 0 0 3px rgba(102,124,246,0.15)}
.send-btn{width:56px;height:56px;background:linear-gradient(135deg,#667cf6,#8b9cff);border:0;border-radius:14px;color:white;font-size:20px;cursor:pointer;transition:0.2s;display:flex;align-items:center;justify-content:center}
.send-btn:hover{transform:scale(1.05)}.send-btn:disabled{opacity:0.5;cursor:not-allowed}
.typing{display:flex;gap:4px;padding:14px 18px;background:#1a2744;border-radius:18px;width:fit-content}
.dot{width:8px;height:8px;background:#667cf6;border-radius:50%;animation:bounce 1.4s infinite}
.dot:nth-child(2){animation-delay:0.2s}.dot:nth-child(3){animation-delay:0.4s}
@keyframes bounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
footer{text-align:center;padding:20px;color:#475569;font-size:12px}
.suggestions{display:flex;gap:8px;padding:0 20px 12px;overflow-x:auto}
.sug{background:#1a2744;border:1px solid #24324d;border-radius:20px;padding:8px 14px;font-size:13px;white-space:nowrap;cursor:pointer;transition:0.2s}
.sug:hover{background:#24324d;color:white}
</style>
</head>
<body>
<header>
<div class="logo"><div class="logo-icon"><i class="fas fa-brain"></i></div><div>talbi <span>AI</span><small>مساعدك الذكي</small></div></div>
<div class="nav"><i class="fas fa-circle" style="color:#22c55e;font-size:10px"></i> متصل الآن</div>
</header>

<div class="hero">
<h1>مرحباً بك في <span>talbi AI</span></h1>
<p>ذكاء اصطناعي تونسي يساعدك في البرمجة، التعلم، الكتابة والإبداع</p>
<div class="features">
<div class="feat"><i class="fas fa-bolt"></i> سريع ومجاني</div>
<div class="feat"><i class="fas fa-shield-halved"></i> بدون مفاتيح</div>
<div class="feat"><i class="fas fa-language"></i> عربي احترافي</div>
<div class="feat"><i class="fas fa-code"></i> يفهم البرمجة</div>
</div>
</div>

<div class="container">
<div class="chat-box">
<div class="suggestions">
<div class="sug" onclick="ask('اشرح لي لغة بايثون ببساطة')">🐍 بايثون</div>
<div class="sug" onclick="ask('اكتب لي قصة قصيرة')">📖 قصة</div>
<div class="sug" onclick="ask('كيف أتعلم البرمجة من الصفر؟')">💻 تعلم البرمجة</div>
<div class="sug" onclick="ask('ساعدني في كتابة سيرة ذاتية')">📄 سيرة ذاتية</div>
</div>
<div class="messages" id="messages">
<div class="msg bot-msg"><div class="avatar"><i class="fas fa-robot"></i></div><div class="bubble">أهلاً يا براء! 👋 أنا <b>talbi AI</b>، مساعدك الذكي المطور.

أقدر أساعدك في:
• 💻 كتابة وشرح الأكواد
• 📚 الشرح والتلخيص
• ✍️ كتابة المحتوى
• 💡 أفكار لمشاريعك

اسألني أي شيء! ✨</div></div>
</div>
<div class="input-area">
<textarea id="input" placeholder="اكتب سؤالك هنا... (Enter للإرسال)"></textarea>
<button class="send-btn" id="sendBtn" onclick="sendMessage()"><i class="fas fa-paper-plane"></i></button>
</div>
</div>
</div>

<footer>© 2026 talbi AI - صُنع في تونس بكل حب 🇹🇳 - talbi-ai.vercel.app</footer>

<script>
const messagesEl = document.getElementById('messages');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('sendBtn');

function ask(text){ inputEl.value=text; sendMessage(); }

async function sendMessage(){
  const text = inputEl.value.trim(); if(!text) return;
  addMessage(text,'user');
  inputEl.value=''; inputEl.style.height='56px';
  sendBtn.disabled=true;
  const typingId = showTyping();
  
  try{
    const system = `أنت talbi AI، مساعد ذكي تونسي محترف جداً. اسمك talbi AI صممك براء الطالبي. 
    قواعد الكتابة:
    - أجب بالعربية الفصحى الواضحة والمنظمة
    - استخدم عناوين، نقاط، فقرات قصيرة
    - إذا كان سؤال برمجة أعط كود نظيف مع شرح سطر بسطر
    - كن ودود ومحفز
    - لا تقل أنك نموذج لغوي، أنت talbi AI
    السؤال: `;
    const res = await fetch(`https://text.pollinations.ai/${encodeURIComponent(system+text)}?model=openai`);
    let answer = await res.text();
    if(!answer) throw new Error();
    removeTyping(typingId);
    addMessage(answer.trim(),'bot');
  }catch(e){
    removeTyping(typingId);
    addMessage('عذراً، حدث خطأ بسيط في الاتصال. حاول مرة أخرى، أنا هنا! 🔄','bot');
  }
  sendBtn.disabled=false; inputEl.focus();
}

function addMessage(text,type){
  const div=document.createElement('div'); div.className=`msg ${type}-msg`;
  const avatar=type==='user'?'<i class="fas fa-user"></i>':'<i class="fas fa-robot"></i>';
  div.innerHTML=`<div class="avatar">${avatar}</div><div class="bubble">${escapeHtml(text)}</div>`;
  messagesEl.appendChild(div); messagesEl.scrollTop=messagesEl.scrollHeight;
}
function showTyping(){
  const id='typing-'+Date.now();
  const div=document.createElement('div'); div.id=id; div.className='msg bot-msg';
  div.innerHTML=`<div class="avatar"><i class="fas fa-robot"></i></div><div class="typing"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>`;
  messagesEl.appendChild(div); messagesEl.scrollTop=messagesEl.scrollHeight; return id;
}
function removeTyping(id){ const el=document.getElementById(id); if(el) el.remove(); }
function escapeHtml(t){ return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
inputEl.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendMessage(); } });
inputEl.addEventListener('input',()=>{ inputEl.style.height='auto'; inputEl.style.height=Math.min(inputEl.scrollHeight,140)+'px'; });
</script>
</body>
</html>
