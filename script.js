/* 🌗 DAY / NIGHT TOGGLE */
function toggleMode(){
  document.body.classList.toggle("night");
  document.body.classList.toggle("day");
}

/* 🔍 SEARCH */
function search(){
  const q = query.value;
  if(q.trim()){
    window.open(`https://www.google.com/search?q=${encodeURIComponent(q)}`, "_blank");
  }
}

/* 🍀 I’m Feeling Lucky */
function lucky(){
  const q = query.value || "something interesting";
  const messages = [
    "🍀 Feeling lucky? Let's see...",
    "✨ Hold tight... magic happening!",
    "🎯 Finding the best result for you!",
    "🚀 Jumping to something awesome!",
    "😎 Trust Mingo's luck!"
  ];

  const msgBox = document.getElementById("lucky-msg");
  const randomMsg = messages[Math.floor(Math.random()*messages.length)];
  msgBox.textContent = randomMsg;
  msgBox.classList.add("show");

  createConfetti();

  setTimeout(() => {
    msgBox.classList.remove("show");
    const url = `https://www.google.com/search?q=${encodeURIComponent(q)}&btnI=I`;
    window.open(url, "_blank");
  }, 1500);
}

/* 🎤 VOICE COMMAND */
function startVoice(){
  if(!('webkitSpeechRecognition' in window)){
    alert("Voice not supported");
    return;
  }
  const r = new webkitSpeechRecognition();
  r.lang="en-IN";
  r.onresult=e=>{
    const t=e.results[0][0].transcript.toLowerCase();
    query.value=t;

    if(t.includes("youtube")) window.open("https://youtube.com","_blank");
    else if(t.includes("facebook")) window.open("https://facebook.com","_blank");
    else if(t.includes("whatsapp")) window.open("https://web.whatsapp.com","_blank");
    else if(t.includes("Instagram")) window.open("https://instagram.com","_blank");
    else if(t.includes("snapchat")) window.open("https://snapchat.com","_blank");
    else if(t.includes("Amazon")) window.open("https://amazon.in","_blank");
    else if(t.includes("flipkart")) window.open("https://flipkart.com","_blank");
    else if(t.includes("play store")) window.open("https://play.google.com","_blank");
    else if(t.includes("google")) window.open("https://google.com","_blank");
    else window.open(`https://www.google.com/search?q=${encodeURIComponent(t)}`,"_blank");
  };
  r.start();
}

/* ⌨️ ENTER KEY SUPPORT */
query.addEventListener("keydown", function(e){
  if(e.key==="Enter") search();
});

/* ✨ PARTICLES ENGINE */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles=[];
for(let i=0;i<120;i++){
  particles.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*2+1,
    dx:(Math.random()-0.5)*0.6,
    dy:(Math.random()-0.5)*0.6
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="rgba(255,255,255,0.7)";
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.x+=p.dx;
    p.y+=p.dy;
    if(p.x<0||p.x>canvas.width) p.dx*=-1;
    if(p.y<0||p.y>canvas.height) p.dy*=-1;
  });
  requestAnimationFrame(animate);
}
animate();

/* 🎉 SIMPLE CONFETTI EFFECT FOR LUCKY */
function createConfetti(){
  for(let i=0;i<50;i++){
    const conf = document.createElement("div");
    conf.style.position="fixed";
    conf.style.width="8px";
    conf.style.height="8px";
    conf.style.background = `hsl(${Math.random()*360},100%,50%)`;
    conf.style.left=Math.random()*window.innerWidth+"px";
    conf.style.top="-10px";
    conf.style.borderRadius="50%";
    conf.style.pointerEvents="none";
    conf.style.zIndex=9999;
    conf.style.opacity=1;
    document.body.appendChild(conf);

    let top = -10;
    const fall = setInterval(()=>{
      top+=Math.random()*5+2;
      conf.style.top=top+"px";
      conf.style.opacity -= 0.01;
      if(top>window.innerHeight){
        conf.remove();
        clearInterval(fall);
      }
    },16);
  }
}
