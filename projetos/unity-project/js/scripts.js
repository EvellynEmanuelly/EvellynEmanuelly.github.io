"use strict";
const games=[
 ["The Witcher 3","5,0",5,"Embarque na aventura épica",1],
 ["GTA VI","5,0",5,"Viva o caos em Vice City",2],
 ["Battlefield 2042","4,2",4,"Embarque na aventura épica",3],
 ["Battlefield V","4,2",4,"Viva as maiores batalhas da Segunda Guerra",3],
 ["Assassin's Creed","4,9",5,"Descubra a origem dos Assassinos",4],
 ["The Sims 4","4,5",4,"Conquiste seus sonhos com seus Sims",5],
 ["Assassin's Creed Valhalla","4,5",4,"Conquiste a era viking!",4],
 ["Spider-Man","4,9",5,"Proteja Nova York com estilo",6],
 ["Need for Speed","4,8",5,"Corra pelas ruas",7],
 ["Batman: Arkham Knight","4,9",5,"Lute e proteja Gotham",8]
];
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
const cards=document.getElementById("cards");
games.forEach(([title,score,stars,desc,cover])=>{
  const card=el("article","card");
  const a=el("button","cover cover-"+cover);a.type="button";a.setAttribute("aria-label",title+" — ver detalhes");
  a.addEventListener("click",()=>openDetail(title,score,stars,desc,cover));
  a.append(el("span","",title));
  const body=el("div","card-body");
  body.append(el("h3","",title));
  const rating=el("div","rating","★".repeat(stars)+"☆".repeat(5-stars));
  rating.setAttribute("aria-label","Avaliação "+score+" de 5");
  rating.append(el("span","score",score));
  body.append(rating,el("p","",desc));
  card.append(a,body);cards.append(card);
});
// Tema
const root=document.documentElement,toggle=document.getElementById("theme-toggle");
function applyTheme(t){root.dataset.theme=t;toggle.setAttribute("aria-pressed",String(t==="dark"));}
let saved=null;try{saved=localStorage.getItem("unityplay-theme");}catch(e){}
applyTheme(saved==="light"||saved==="dark"?saved:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"));
toggle.addEventListener("click",()=>{
  const next=root.dataset.theme==="dark"?"light":"dark";applyTheme(next);
  try{localStorage.setItem("unityplay-theme",next);}catch(e){}
});
// Menu mobile
const navToggle=document.querySelector(".nav-toggle"),menu=document.getElementById("menu");
navToggle.addEventListener("click",()=>{
  const open=menu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded",String(open));
  navToggle.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");
});
menu.addEventListener("click",e=>{if(e.target.closest("a")){menu.classList.remove("open");navToggle.setAttribute("aria-expanded","false");}});
// Carrossel
const carousel=document.getElementById("carousel");
document.querySelectorAll("[data-carousel]").forEach(btn=>btn.addEventListener("click",()=>{
  carousel.scrollBy({left:(btn.dataset.carousel==="next"?1:-1)*carousel.clientWidth*.8,behavior:"smooth"});
}));
// CSRF + validação do formulário de contato
const form=document.getElementById("contact-form"),status=document.getElementById("form-status");
let phpReady=false;
fetch("csrf.php",{credentials:"same-origin",headers:{Accept:"application/json"}})
  .then(r=>r.ok?r.json():Promise.reject(new Error("csrf")))
  .then(d=>{if(d&&typeof d.token==="string"&&d.token){document.getElementById("csrf-token").value=d.token;phpReady=true;}})
  .catch(()=>{phpReady=false;});
form.addEventListener("submit",e=>{
  const name=form.name.value.trim(),email=form.email.value.trim(),comment=form.comment.value.trim();
  if(!name||name.length>80||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>120||!comment||comment.length>1000){
    e.preventDefault();status.textContent="Confira nome, e-mail válido e comentário (até 1000 caracteres).";return;
  }
  if(form.website.value){e.preventDefault();return;}
  if(!phpReady){
    e.preventDefault();
    saveLocal("unityplay-mensagens",{name,email,comment,at:new Date().toISOString()});
    status.textContent="Mensagem recebida, "+name+"! Salva só neste aparelho (sem servidor PHP aqui). Obrigado pelo contato.";
    form.reset();
  }
});
// Newsletter (demonstração local, sem envio)
const news=document.getElementById("newsletter-form"),newsStatus=document.getElementById("newsletter-status");
news.addEventListener("submit",e=>{
  e.preventDefault();
  const email=document.getElementById("newsletter-email").value.trim();
  newsStatus.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ?"Inscrição registrada nesta demonstração. Obrigado!"
    :"Digite um e-mail válido.";
  if(newsStatus.textContent.startsWith("Inscrição")){saveLocal("unityplay-newsletter",{email,at:new Date().toISOString()});news.reset();}
});

// Armazenamento local validado (demonstração no aparelho)
function loadLocal(key){
  try{const v=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(v)?v.filter(x=>x&&typeof x==="object"):[];}
  catch(e){return[];}
}
function saveLocal(key,item){
  const list=loadLocal(key);list.push(item);
  try{localStorage.setItem(key,JSON.stringify(list.slice(-20)));}catch(e){}
}
// Detalhe do jogo
const detail=document.getElementById("detail-dialog");
function openDetail(title,score,stars,desc,cover){
  document.getElementById("detail-cover").className="cover cover-"+cover;
  document.getElementById("detail-cover-title").textContent=title;
  document.getElementById("detail-title").textContent=title;
  const r=document.getElementById("detail-rating");
  r.textContent="★".repeat(stars)+"☆".repeat(5-stars)+" "+score;
  r.setAttribute("aria-label","Avaliação "+score+" de 5");
  document.getElementById("detail-desc").textContent=desc;
  detail.showModal();
}
// Checkout simulado dos planos (loja fictícia, sem cobrança)
const plans={Mobile:"R$ 19,99/mês",Desktop:"R$ 39,99/mês",Ultimate:"R$ 49,99/mês"};
const checkout=document.getElementById("checkout-dialog"),checkoutForm=document.getElementById("checkout-form"),
  checkoutStatus=document.getElementById("checkout-status");
let selectedPlan=null;
document.querySelectorAll("[data-plan]").forEach(btn=>btn.addEventListener("click",()=>{
  selectedPlan=btn.dataset.plan;
  document.getElementById("checkout-plan").textContent="Plano "+selectedPlan+" — "+plans[selectedPlan]+" (valor fictício)";
  checkoutStatus.textContent="";
  checkout.showModal();
}));
checkoutForm.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("checkout-name").value.trim(),
    email=document.getElementById("checkout-email").value.trim(),
    method=document.getElementById("checkout-method").value;
  if(!selectedPlan||!plans[selectedPlan]||!name||name.length>80||
     !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>120||
     !["Pix fictício","Cartão fictício","Boleto fictício"].includes(method)){
    checkoutStatus.textContent="Confira nome, e-mail válido e forma de pagamento fictícia.";return;
  }
  saveLocal("unityplay-assinaturas",{plan:selectedPlan,price:plans[selectedPlan],name,email,method,at:new Date().toISOString()});
  checkoutStatus.textContent="Assinatura simulada confirmada, "+name+"! Plano "+selectedPlan+" ("+plans[selectedPlan]+") via "+method+". Nenhuma cobrança real foi feita.";
  checkoutForm.reset();
});
document.querySelectorAll("dialog [data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
document.querySelectorAll("dialog [data-close-link]").forEach(a=>a.addEventListener("click",()=>a.closest("dialog").close()));
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close();}));
