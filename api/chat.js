<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>talbi AI</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;background:#0a0f1e;color:#e8ecf3;font-family:'Tajawal',Arial,sans-serif;line-height:1.9}
header{padding:18px 8%;border-bottom:1px solid #1e2a44;display:flex;justify-content:space-between;background:#0f172a}
.logo{font-size:24px;font-weight:700;color:#8b9cff}.logo span{color:#fff}
main{max-width:800px;margin:30px auto;padding:0 18px}h1{text-align:center;font-size:36px}h1 span{color:#8b9cff}
.subtitle{text-align:center;color:#94a3b8;margin-bottom:25px}
.chat{background:#121c33;border:1px solid #23324f;border-radius:20px;padding:16px}
#messages{max-height:420px;overflow:auto}
.msg{background:#1a2744;padding:13px 15px;margin:11px 0;border-radius:13px;white-space:pre-wrap;font-size:16px;border-right:3px solid #667cf6}
.user{background:#2a3c68;border-right-color:#3a4f84}
textarea{width:100%;height:85px;background:#0b1221;color:#fff;border:1px solid #334155;border-radius:11px;padding:13px;font-size:16px;font-family:inherit;margin-top:10px}
button{background:#667cf6;color:#fff;border:0;border-radius:10px;padding:12px;width:100%;font-size:16px;font-weight:700;cursor:pointer;margin-top:10px}
footer{text-align:center;color:#64748b;padding:20px;font-size:12px}
</style>
</head>
<body>
<header><div class="logo">talbi <span>AI</span></div><div>مساعدك الذكي</div></header>
<main>
<h1>مرحباً في <span>talbi AI</span></h1>
<p class="subtitle">يعمل الآن مباشرة بدون خادم - سريع ومجاني</p>
<div class="chat">
<div id="messages"><div class="msg">أهلاً! أنا talbi AI. كيف أساعدك اليوم؟ ✨</div></div>
<textarea id="q" placeholder="اكتب سؤالك هنا..."></textarea>
<button onclick="send()">إرسال</button>
</div>
</main>
<footer>© 2026 talbi AI</footer>
<script>
async function send(){
  const input=document.getElementById('q');
  const box=document.getElementById('messages');
  const text=input.value.trim(); if(!text) return;
  box.innerHTML+=`<div class="msg user">${text.replace(/</g,'&lt;')}</div>`;
  input.value='';
  const wait=document.createElement('div'); wait.className='msg'; wait.textContent='أكتب إجابة واضحة لك...'; box.appendChild(wait);
  box.scrollTop=box.scrollHeight;
  try{
    const prompt = encodeURIComponent(`أنت talbi AI مساعد عربي محترف، أجب بوضوح وتنظيم وبفقرات قصيرة. السؤال: ${text}`);
    const res = await fetch(`https://text.pollinations.ai/${prompt}`);
    const answer = await res.text();
    wait.textContent = answer || 'لم أستطع الرد، حاول مرة أخرى';
  }catch(e){
    wait.textContent='تحقق من اتصال الإنترنت وحاول مرة أخرى.';
  }
  box.scrollTop=box.scrollHeight;
}
document.getElementById('q').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}});
</script>
</body>
</html>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>talbi AI</title>
<style>body{margin:0;background:#0a0f1e;color:#fff;font-family:Arial;text-align:center;padding:40px}h1 span{color:#8b9cff}.chat{max-width:700px;margin:30px auto;background:#121c33;border-radius:20px;padding:20px}#m{max-height:300px;overflow:auto;text-align:right}.msg{background:#1a2744;padding:12px;margin:10px 0;border-radius:10px}.user{background:#2a3c68}textarea{width:100%;height:80px;background:#0b1221;color:#fff;border:1px solid #334155;border-radius:10px;padding:12px}button{background:#667cf6;color:#fff;border:0;border-radius:8px;padding:10px 20px;margin-top:10px;cursor:pointer;width:100%}.logo{font-size:28px;font-weight:bold;color:#8b9cff;display:flex;align-items:center;gap:10px;justify-content:center}</style>
</head>
<body>
<div class="logo">🧠 talbi <span style="color:#fff">AI</span></div>
<h1>مرحباً في <span>talbi AI</span></h1>
<div class="chat"><div id="m"><div class="msg">أهلاً! أنا talbi AI، جاهز لمساعدتك ✨</div></div>
<textarea id="q" placeholder="اسأل أي شيء..."></textarea><button onclick="send()">إرسال</button></div>
<script>
async function send(){
 const q=document.getElementById('q').value.trim(); if(!q)return;
 const m=document.getElementById('m'); m.innerHTML+=`<div class="msg user">${q}</div>`;
 document.getElementById('q').value='';
 const w=document.createElement('div'); w.className='msg'; w.textContent='أفكر...'; m.appendChild(w);
 try{const r=await fetch(`https://text.pollinations.ai/${encodeURIComponent('أنت talbi AI مساعد عربي واضح. السؤال:'+q)}`); w.textContent=await r.text();}catch(e){w.textContent='خطأ في الاتصال';}
 m.scrollTop=m.scrollHeight;
}
</script>
</body>
</html>
