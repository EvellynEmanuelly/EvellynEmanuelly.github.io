"use strict";
// Catálogo UnityPlay v1.6.0 — capas oficiais em WebP local (js/capas.js; marcas/artes dos respectivos donos, uso ilustrativo em loja fictícia de estudo);
// notas e contagens são avaliações ilustrativas da loja fictícia de estudo.
const games=[
 {img:"witcher",t:"The Witcher 3",s:"4,9",r:"128 mil",g:"RPG de ação",p:"PC · Console · Nuvem",d:"Embarque na aventura épica de Geralt em um mundo aberto de monstros e escolhas.",c:["#0b3b39","#0f766e","#f59e0b"],a:"sword"},
 {img:"gtavi",t:"GTA VI",s:"4,9",r:"210 mil",g:"Ação e aventura",p:"Console · Nuvem",d:"Viva o caos ensolarado de Vice City em mundo aberto.",c:["#3b0764","#db2777","#fb923c"],a:"city"},
 {img:"rdr2",t:"Red Dead Redemption 2",s:"4,9",r:"164 mil",g:"Faroeste / ação",p:"PC · Console",d:"A história de Arthur Morgan no fim da era dos fora da lei.",c:["#450a0a","#b91c1c","#fbbf24"],a:"desert"},
 {img:"elden",t:"Elden Ring",s:"4,8",r:"142 mil",g:"RPG de ação",p:"PC · Console",d:"Explore as Terras Intermédias e enfrente chefes colossais.",c:["#1c1917","#78716c","#facc15"],a:"ring"},
 {img:"gow",t:"God of War Ragnarök",s:"4,9",r:"118 mil",g:"Ação e aventura",p:"Console · PC",d:"Kratos e Atreus encaram o fim dos nove reinos nórdicos.",c:["#082f49","#0284c7","#e0f2fe"],a:"axe"},
 {img:"hogwarts",t:"Hogwarts Legacy",s:"4,7",r:"96 mil",g:"RPG / magia",p:"PC · Console · Nuvem",d:"Estude magia, explore Hogwarts e decida seu legado.",c:["#1e1b4b","#6d28d9","#fbbf24"],a:"castle"},
 {img:"cyberpunk",t:"Cyberpunk 2077",s:"4,6",r:"88 mil",g:"RPG futurista",p:"PC · Console",d:"Sobreviva a Night City, a megalópole obcecada por poder e estilo.",c:["#111827","#eab308","#06b6d4"],a:"neon"},
 {img:"spiderman",t:"Spider-Man",s:"4,8",r:"104 mil",g:"Ação e aventura",p:"Console · PC",d:"Proteja Nova York balançando entre os prédios com estilo.",c:["#7f1d1d","#dc2626","#2563eb"],a:"web"},
 {img:"batman",t:"Batman: Arkham Knight",s:"4,8",r:"79 mil",g:"Ação / super-herói",p:"PC · Console",d:"Lute e proteja Gotham na noite mais longa do Cavaleiro das Trevas.",c:["#020617","#334155","#facc15"],a:"bat"},
 {img:"valhalla",t:"Assassin's Creed Valhalla",s:"4,5",r:"73 mil",g:"RPG de ação",p:"PC · Console · Nuvem",d:"Conquiste a era viking e construa seu assentamento na Inglaterra.",c:["#0c4a6e","#0ea5e9","#f8fafc"],a:"ship"},
 {img:"ac",t:"Assassin's Creed",s:"4,6",r:"61 mil",g:"Ação furtiva",p:"PC · Console",d:"Descubra a origem dos Assassinos nas cidades do passado.",c:["#450a0a","#991b1b","#fde68a"],a:"hood"},
 {img:"bf2042",t:"Battlefield 2042",s:"4,2",r:"54 mil",g:"Tiro em primeira pessoa",p:"PC · Console",d:"Batalhas enormes com veículos, tempestades e esquadrões.",c:["#172554","#2563eb","#93c5fd"],a:"jet"},
 {img:"bfv",t:"Battlefield V",s:"4,4",r:"58 mil",g:"Tiro / guerra",p:"PC · Console",d:"Viva as maiores batalhas da Segunda Guerra Mundial.",c:["#1a2e1a","#4d7c0f","#fbbf24"],a:"plane"},
 {img:"forza",t:"Forza Horizon 5",s:"4,7",r:"67 mil",g:"Corrida",p:"PC · Console · Nuvem",d:"Corra pelo México em festivais de velocidade a céu aberto.",c:["#7c2d12","#f97316","#fde047"],a:"car"},
 {img:"nfs",t:"Need for Speed",s:"4,5",r:"49 mil",g:"Corrida urbana",p:"PC · Console",d:"Corra pelas ruas à noite e fuja da polícia com estilo.",c:["#111827","#7c3aed","#22d3ee"],a:"car"},
 {img:"fc",t:"EA Sports FC 26",s:"4,3",r:"92 mil",g:"Futebol",p:"PC · Console · Mobile",d:"Monte seu time, jogue temporadas e dispute online com amigos.",c:["#052e16","#16a34a","#fef08a"],a:"ball"},
 {img:"minecraft",t:"Minecraft",s:"4,8",r:"230 mil",g:"Construção / aventura",p:"PC · Console · Mobile",d:"Construa, explore e sobreviva em mundos infinitos de blocos.",c:["#14532d","#22c55e","#a16207"],a:"blocks"},
 {img:"sims",t:"The Sims 4",s:"4,5",r:"84 mil",g:"Simulação de vida",p:"PC · Console",d:"Crie Sims, construa casas e conquiste seus sonhos.",c:["#164e63","#06b6d4","#a3e635"],a:"house"},
 {img:"bg3",t:"Baldur's Gate 3",s:"4,9",r:"156 mil",g:"RPG por turnos",p:"PC · Console",d:"Forme seu grupo e decida o destino de Faerûn em escolhas profundas.",c:["#1e1b4b","#7c3aed","#fbbf24"],a:"sword"},
 {img:"stardew",t:"Stardew Valley",s:"4,9",r:"98 mil",g:"Simulação / fazenda",p:"PC · Console · Mobile",d:"Cultive, pesque, minere e construa sua vida no vale.",c:["#14532d","#65a30d","#fde047"],a:"house"},
 {img:"hades",t:"Hades",s:"4,8",r:"76 mil",g:"Roguelike de ação",p:"PC · Console",d:"Escape do Submundo em combates rápidos e história premiada.",c:["#450a0a","#dc2626","#fb923c"],a:"sword"},
 {img:"hollow",t:"Hollow Knight",s:"4,8",r:"69 mil",g:"Metroidvania",p:"PC · Console",d:"Explore Hallownest, um reino subterrâneo de insetos e mistérios.",c:["#020617","#0f766e","#e0f2fe"],a:"castle"},
 {img:"terraria",t:"Terraria",s:"4,8",r:"112 mil",g:"Construção / aventura",p:"PC · Console · Mobile",d:"Cave, lute, construa e explore um mundo 2D cheio de chefes.",c:["#14532d","#16a34a","#38bdf8"],a:"blocks"},
 {img:"portal2",t:"Portal 2",s:"4,9",r:"84 mil",g:"Quebra-cabeça",p:"PC · Console",d:"Resolva salas de teste com portais e humor afiado da GLaDOS.",c:["#111827","#f97316","#38bdf8"],a:"ring"},
 {img:"doom",t:"DOOM Eternal",s:"4,7",r:"71 mil",g:"Tiro em primeira pessoa",p:"PC · Console · Nuvem",d:"Enfrente hordas demoníacas em ritmo frenético.",c:["#450a0a","#991b1b","#fb923c"],a:"jet"},
 {img:"re4",t:"Resident Evil 4",s:"4,8",r:"93 mil",g:"Terror de sobrevivência",p:"PC · Console",d:"Resgate Ashley em uma vila tomada pelo horror.",c:["#111827","#374151","#dc2626"],a:"castle"},
 {img:"sekiro",t:"Sekiro: Shadows Die Twice",s:"4,7",r:"64 mil",g:"Ação / samurai",p:"PC · Console",d:"Domine a katana e a postura em duelos precisos no Japão feudal.",c:["#1c1917","#78716c","#f97316"],a:"sword"},
 {img:"persona5",t:"Persona 5 Royal",s:"4,9",r:"89 mil",g:"RPG japonês",p:"PC · Console",d:"Viva como estudante de dia e ladrão fantasma à noite em Tóquio.",c:["#450a0a","#dc2626","#111827"],a:"city"},
 {img:"sf6",t:"Street Fighter 6",s:"4,6",r:"57 mil",g:"Luta",p:"PC · Console",d:"Lute nas ruas do mundo com o novo sistema Drive.",c:["#172554","#2563eb","#facc15"],a:"city"},
 {img:"celeste",t:"Celeste",s:"4,8",r:"48 mil",g:"Plataforma",p:"PC · Console",d:"Escale a montanha Celeste em desafios precisos e emocionantes.",c:["#0c4a6e","#38bdf8","#fda4af"],a:"castle"}
];
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
const SVGNS="http://www.w3.org/2000/svg";
function svgEl(tag,attrs){const n=document.createElementNS(SVGNS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);return n;}
// Cena ilustrada própria por jogo: céu em degradê, astro, silhuetas e ícone do tema.
const scenes={
 sword:"M200 30 L214 150 L200 190 L186 150 Z M168 158 h64 v14 h-64 Z M194 172 h12 v44 h-12 Z",
 city:"M40 300 V150 h44 v150 Z M96 300 V100 h52 v200 Z M160 300 V180 h40 v120 Z M212 300 V80 h56 v220 Z M280 300 V140 h48 v160 Z",
 desert:"M0 260 Q120 210 220 250 T400 240 V300 H0 Z M300 240 l10-70 10 70 Z",
 ring:"M200 60 a80 80 0 1 0 .01 0 M200 105 a35 35 0 1 0 .01 0",
 axe:"M120 260 L260 60 l22 14 L150 280 Z M258 52 q70 10 66 78 q-44-34-84-30 Z",
 castle:"M110 300 V140 h34 V96 h28 v44 h56 V96 h28 v44 h34 v160 Z M182 300 v-70 a18 18 0 0 1 36 0 v70 Z",
 neon:"M30 300 V120 h38 v180 Z M84 300 V70 h44 v230 Z M300 300 V90 h46 v210 Z M150 300 l60-150 60 150 Z",
 web:"M200 40 v90 M200 130 L90 60 M200 130 L310 60 M200 130 L70 180 M200 130 L330 180 M200 130 v110",
 bat:"M60 150 Q130 80 185 140 Q200 118 215 140 Q270 80 340 150 Q285 160 250 205 Q225 175 200 200 Q175 175 150 205 Q115 160 60 150 Z",
 ship:"M70 240 h260 l-38 52 H112 Z M196 240 V90 l86 96 Z M188 240 V120 l-64 72 Z",
 hood:"M200 50 q74 34 70 118 l-70 92 -70-92 q-4-84 70-118 Z M200 108 q38 20 34 64 l-34 44 -34-44 q-4-44 34-64 Z",
 jet:"M200 36 L238 190 L356 252 L344 286 L216 244 L216 300 L184 300 L184 244 L56 286 L44 252 L162 190 Z",
 plane:"M200 50 L226 170 L340 216 L332 248 L222 218 L222 282 L252 300 H148 L178 282 L178 218 L68 248 L60 216 L174 170 Z",
 car:"M52 236 q10-52 84-62 l34-44 q10-14 34-14 h44 q24 0 38 16 l30 40 q44 8 48 44 l4 34 H52 Z M116 262 a30 30 0 1 0 .01 0 M292 262 a30 30 0 1 0 .01 0",
 ball:"M200 70 a86 86 0 1 0 .01 0 M200 118 l40 30 -15 48 h-50 l-15-48 Z",
 blocks:"M70 300 V190 h86 v110 Z M156 300 V120 h86 v180 Z M242 300 V210 h86 v90 Z",
 house:"M200 74 L340 196 H300 V300 H100 V196 H60 Z M176 300 v-76 h48 v76 Z"
};
let coverSeq=0;
function coverArt(game){
  const id="cg"+(++coverSeq);
  const svg=svgEl("svg",{class:"cover-art",viewBox:"0 0 400 300",preserveAspectRatio:"xMidYMid slice","aria-hidden":"true",focusable:"false"});
  const defs=svgEl("defs",{});
  const grad=svgEl("linearGradient",{id,x1:"0",y1:"0",x2:"1",y2:"1"});
  grad.append(svgEl("stop",{offset:"0%","stop-color":game.c[0]}),
              svgEl("stop",{offset:"58%","stop-color":game.c[1]}),
              svgEl("stop",{offset:"100%","stop-color":game.c[0]}));
  defs.append(grad);svg.append(defs);
  svg.append(svgEl("rect",{width:"400",height:"300",fill:"url(#"+id+")"}));
  svg.append(svgEl("circle",{cx:"322",cy:"58",r:"34",fill:game.c[2],opacity:".9"}));
  svg.append(svgEl("circle",{cx:"322",cy:"58",r:"58",fill:game.c[2],opacity:".22"}));
  // montanhas / horizonte
  svg.append(svgEl("path",{d:"M0 300 L90 196 L168 258 L248 176 L400 300 Z",fill:"rgba(2,8,31,.42)"}));
  svg.append(svgEl("path",{d:scenes[game.a]||scenes.city,fill:"rgba(255,255,255,.92)",stroke:"rgba(2,8,31,.35)","stroke-width":"3","stroke-linejoin":"round"}));
  // brilho fotográfico
  svg.append(svgEl("rect",{width:"400",height:"300",fill:"rgba(255,255,255,.06)"}));
  return svg;
}
function fillCover(node,game,badge){
  if(typeof CAPAS!=="undefined"&&CAPAS[game.img]){
    const im=el("img","cover-art");im.src=CAPAS[game.img];im.alt="";
    im.loading="lazy";im.decoding="async";node.append(im);
  }else node.append(coverArt(game));
  if(badge)node.append(el("span","cover-badge","★ "+game.s));
  node.append(el("span","cover-title",game.t));
}
function starsOf(score){return Math.max(1,Math.min(5,Math.round(parseFloat(score.replace(",",".")))));}
const cards=document.getElementById("cards");
function renderCards(list){
  cards.textContent="";
  if(!list.length){cards.append(el("p","empty-results","Nenhum jogo encontrado com esses filtros."));return;}
  list.forEach(game=>{
    const card=el("article","card");
    const a=el("button","cover");a.type="button";a.setAttribute("aria-label",game.t+" — ver detalhes");
    a.addEventListener("click",()=>openDetail(game));
    fillCover(a,game,true);
    const body=el("div","card-body");
    body.append(el("h3","",game.t));
    const st=starsOf(game.s);
    const rating=el("div","rating","★".repeat(st)+"☆".repeat(5-st));
    rating.setAttribute("role","img");rating.setAttribute("aria-label","Avaliação "+game.s+" de 5, "+game.r+" avaliações ilustrativas");
    rating.append(el("span","score",game.s),el("span","reviews","("+game.r+" avaliações)"));
    body.append(rating,el("p","game-meta",game.g+" · "+game.p),el("p","",game.d));
    card.append(a,body);cards.append(card);
  });
}
const norm=v=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const fSearch=document.getElementById("filter-search"),fGenre=document.getElementById("filter-genre"),
  fPlatform=document.getElementById("filter-platform"),fSort=document.getElementById("filter-sort"),
  fClear=document.getElementById("filter-clear"),fCount=document.getElementById("filter-count");
[...new Set(games.map(g=>g.g))].sort((a,b)=>a.localeCompare(b,"pt-BR")).forEach(g=>{
  const o=el("option","",g);o.value=g;fGenre.append(o);
});
function applyFilters(){
  const q=norm(fSearch.value.trim());
  let list=games.filter(g=>(!q||norm(g.t).includes(q))&&
    (!fGenre.value||g.g===fGenre.value)&&
    (!fPlatform.value||g.p.split(" · ").includes(fPlatform.value)));
  if(fSort.value==="rating")list=[...list].sort((a,b)=>parseFloat(b.s.replace(",","."))-parseFloat(a.s.replace(",","."))||a.t.localeCompare(b.t,"pt-BR"));
  if(fSort.value==="name")list=[...list].sort((a,b)=>a.t.localeCompare(b.t,"pt-BR"));
  renderCards(list);
  fCount.textContent="Mostrando "+list.length+" de "+games.length+" jogos";
}
[fSearch,fGenre,fPlatform,fSort].forEach(n=>n.addEventListener("input",applyFilters));
fClear.addEventListener("click",()=>{fSearch.value="";fGenre.value="";fPlatform.value="";fSort.value="";applyFilters();fSearch.focus();});
applyFilters();
// Carrossel de destaques (8 primeiros) + destaque do mês, com a mesma arte
const carouselEl=document.getElementById("carousel");
games.slice(0,8).forEach(game=>{
  const a=el("a","cover");a.href="#catalogo";a.setAttribute("aria-label",game.t+" — avaliação "+game.s);
  fillCover(a,game,true);carouselEl.append(a);
});
const highlight=document.getElementById("highlight-cover");
if(highlight){highlight.textContent="";fillCover(highlight,games[0],true);
  highlight.querySelector(".cover-title").textContent="The Witcher 3 — Wild Hunt";}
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
const carousel=carouselEl;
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
  try{const raw=localStorage.getItem(key)||"[]";
    if(raw.length>65536)return[];
    const v=JSON.parse(raw);
    if(!Array.isArray(v))return[];
    return v.filter(x=>x&&typeof x==="object"&&!Array.isArray(x)&&
      Object.values(x).every(val=>typeof val==="string"&&val.length<=1100)).slice(-20);}
  catch(e){return[];}
}
function saveLocal(key,item){
  const list=loadLocal(key);list.push(item);
  try{localStorage.setItem(key,JSON.stringify(list.slice(-20)));}catch(e){}
}
// Detalhe do jogo
const detail=document.getElementById("detail-dialog");
function openDetail(game){
  const cover=document.getElementById("detail-cover");
  cover.className="cover";cover.textContent="";fillCover(cover,game,true);
  document.getElementById("detail-title").textContent=game.t;
  const st=starsOf(game.s),r=document.getElementById("detail-rating");
  r.textContent="★".repeat(st)+"☆".repeat(5-st)+" "+game.s+" ("+game.r+" avaliações ilustrativas)";
  r.setAttribute("aria-label","Avaliação "+game.s+" de 5");
  document.getElementById("detail-meta").textContent=game.g+" · "+game.p;
  document.getElementById("detail-desc").textContent=game.d;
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
