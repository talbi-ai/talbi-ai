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
