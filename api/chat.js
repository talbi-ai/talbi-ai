<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>talbi AI - مساعدك الذكي</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;background:#0a0f1e;color:#e8ecf3;font-family:'Tajawal',Arial,sans-serif;line-height:1.8}
header{padding:20px 8%;border-bottom:1px solid #1e2a44;display:flex;justify-content:space-between;align-items:center;background:#0f172a}
.logo{font-size:26px;font-weight:700;color:#8b9cff}.logo span{color:#fff}
main{max-width:800px;margin:40px auto;padding:0 20px}
h1{font-size:38px;text-align:center;margin-bottom:8px}h1 span{color:#8b9cff}
.subtitle{text-align:center;color:#94a3b8;margin-bottom:30px}
.chat{background:#121c33;border:1px solid #23324f;border-radius:20px;padding:18px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
#messages{min-height:200px;max-height:420px;overflow:auto;padding:5px}
.msg{background:#1a2744;padding:14px 16px;margin:12px 0;border-radius:14px;white-space:pre-wrap;word-wrap:break-word;font-size:16px;border:1px solid #243454}
.user{background:#2a3c68;border-color:#3a4f84}
.bot{border-right:3px solid #667cf6}
textarea{width:100%;height:90px;background:#0b1221;color:white;border:1px solid #334155;border-radius:12px;padding:14px;font-size:16px;font-family:inherit;margin-top:10px;resize:none}
textarea:focus{outline:none;border-color:#667cf6}
button{background:linear-gradient(90deg,#667cf6,#8b9cff);color:white;border:0;border-radius:10px;padding:12px 24px;font-size:16px;cursor:pointer;margin-top:10px;font-weight:700;width:100%}
button:hover{opacity:.9}
footer{text-align:center;color:#64748b;padding:25px;font-size:13px}
</style>
</head>
<body>
<header><div class="logo">talbi <span>AI</span></div><div>مساعدك الذكي</div></header>
<main>
<h1>مرحباً بك في <span>talbi AI</span></h1>
<p class="subtitle">مساعد ذكي يجيب بوضوح، ينظم أفكاره، ويساعدك في التعلم والبرمجة.</p>
<div class="chat">
<div id="messages"><div class="msg bot">مرحباً! أنا talbi AI المطور. أسألني أي شيء وسأجيب بكتابة واضحة ومنظمة. ✨</div></div>
<textarea id="question" placeholder="اكتب سؤالك هنا..."></textarea>
<button onclick="sendMessage()">إرسال ✨</button>
</div>
</main>
<footer>© 2026 talbi AI - صمم باحترافية</footer>
<script>
async function sendMessage(){
 const input=document.getElementById('question');
 const messages=document.getElementById('messages');
 const q=input.value.trim(); if(!q) return;
 messages.innerHTML+=`<div class="msg user">${escapeHTML(q)}</div>`;
 input.value='';
 const wait=document.createElement('div'); wait.className='msg bot'; wait.textContent='أكتب لك إجابة منظمة...'; messages.appendChild(wait);
 messages.scrollTop=messages.scrollHeight;
 try{
  const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q})});
  const data=await res.json();
  wait.textContent=data.reply||data.error||'لم أستطع الرد';
 }catch(e){ wait.textContent='حدث خطأ في الاتصال، حاول مرة أخرى.'; }
 messages.scrollTop=messages.scrollHeight;
}
function escapeHTML(t){const d=document.createElement('div');d.textContent=t;return d.innerHTML;}
document.getElementById('question').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}});
</script>
</body>
</html>
