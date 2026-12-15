// Frase de entrada, efeitos de scroll e jogos. Muda os textos à vontade.
const NOMES=['Iwane','Luaia'];
$('#titulo').textContent=NOMES.join(' & ');
$('#msg').textContent='Iwane & Luaia, a nossa história continua ♥';
const caixa=(tag,html,cls='')=>el(tag,{innerHTML:html,className:cls});
const sorteia=a=>a[Math.random()*a.length|0];

document.head.append(caixa('style',`
#entrada{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2rem;padding:1.5rem;text-align:center;background:radial-gradient(circle at 50% 60%,#7a1230,#0d0306 70%);transition:opacity 1s,transform 1s}
#entrada.fora{opacity:0;transform:scale(1.4);pointer-events:none}
#entrada q{font:clamp(1.8rem,6vw,3.6rem)/1.3 Gloock,serif;max-width:18em}
#entrada q span{display:inline-block;opacity:0;animation:palavra 1s forwards}
@keyframes palavra{from{opacity:0;filter:blur(10px);translate:0 20px}to{opacity:1}}
#barra{position:fixed;top:0;left:0;height:4px;width:100%;background:var(--ambar);transform-origin:left;z-index:8}
#historia{max-width:800px;margin:20vh auto;padding:0 1.2rem;font:clamp(1.8rem,5vw,3rem)/1.45 Gloock,serif;text-align:center}
#historia span{opacity:.12;transition:opacity .3s}#historia span.on{opacity:1}
#fita div{position:sticky;top:0;height:100vh;display:flex;align-items:center;overflow:hidden}
#tira{display:flex;gap:4vw;padding:0 10vw}
#tira img{height:62vh;width:min(70vw,360px);object-fit:cover;border:10px solid var(--papel);border-bottom-width:44px;flex:none}
#tira img:nth-child(odd){rotate:-3deg}#tira img:nth-child(even){rotate:3deg}
.jogo{max-width:520px;margin:1.5rem auto;padding:1.5rem 1rem;border-radius:24px;background:#ffffff0d;text-align:center}
.jogo h3{font:1.6rem Gloock,serif}.jogo p{margin:.7rem 0;min-height:1.5em}
#roda{width:240px;height:240px;margin:auto;border-radius:50%;background:conic-gradient(#b01e3c 0 60deg,#f0a04b 0 120deg,#6d1a36 0 180deg,#b01e3c 0 240deg,#f0a04b 0 300deg,#6d1a36 0);transition:rotate 4s cubic-bezier(.1,.7,.1,1);position:relative}
#roda i{position:absolute;inset:0;text-align:center;padding-top:18px;font:normal 2.2rem serif}
#arena{position:relative;height:340px;overflow:hidden;border:1px dashed #fbf3f055;border-radius:16px;margin-bottom:1rem}
#arena button{position:absolute;top:-60px;border:0;background:none;padding:4px;font-size:2.4rem;animation:cai 2.6s linear forwards;touch-action:none}
@keyframes cai{to{top:100%}}
@supports(animation-timeline:view()){.c,h2,.jogo{animation:surge linear both;animation-timeline:view();animation-range:entry 0% entry 80%}}
@keyframes surge{from{opacity:0;scale:.7;translate:0 60px}}
`));

// Entrada
const frase='Ninguém nos avisou que íamos rir sem motivo, ter saudades de quem acabou de sair e achar um elevador o melhor sítio do mundo.';
const passos=['⚠️ Aviso: nível de fofura perigoso','A contar fotos no elevador… demasiadas','A medir quem gosta mais… deu discussão','A carregar o amor… 101%'];
const entrada=caixa('div',`<p id="scan" aria-live="polite" style="font:600 2rem Caveat,cursive"></p><div id="final" hidden><q>${frase.split(' ').map((p,n)=>`<span style="animation-delay:${n*.18}s">${p}</span>`).join(' ')}</q><p style="margin:1.5rem">Iwane &amp; Luaia</p><button>Entrar no nosso mundo ♥</button></div>`);
passos.forEach((t,n)=>setTimeout(()=>entrada.querySelector('#scan').textContent=t,n*1500));
setTimeout(()=>{entrada.querySelector('#scan').remove();entrada.querySelector('#final').hidden=false},passos.length*1500);
entrada.id='entrada';document.body.append(entrada);document.documentElement.style.overflow='hidden';
entrada.querySelector('button').onclick=e=>{
  for(let n=0;n<30;n++)setTimeout(()=>coracao(Math.random()*innerWidth,innerHeight*(.3+Math.random()*.7)),n*40);
  entrada.classList.add('fora');document.documentElement.style.overflow='';
  setTimeout(()=>{entrada.remove();mesa()},1000);
};

// Scroll: barra, texto que se ilumina, fita horizontal
const barra=caixa('div','');barra.id='barra';document.body.append(barra);
const historia=caixa('p','Começou com um olhar. Vieram as fotos no elevador, as caretas, os jantares, as mãos dadas. E o melhor de tudo é que ainda só estamos no começo.'.split(' ').map(p=>`<span>${p}</span>`).join(' '));
historia.id='historia';
const fita=caixa('section','<div><div id="tira"></div></div>');fita.id='fita';
$('h2').before(historia,fita);
const tira=$('#tira');tira.style.cssText='position:static;height:auto;overflow:visible;width:max-content;flex:none';
baralha(fotos).slice(0,10).forEach(f=>tira.append(el('img',{src:f.s,alt:'Foto nossa',onclick:()=>abrir(F,F.indexOf(f))})));
const mede=()=>{fita.style.height=tira.scrollWidth-innerWidth+innerHeight+'px';rola()};
function rola(){
  barra.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-innerHeight)||0})`;
  tira.style.translate=-Math.min(Math.max(-fita.getBoundingClientRect().top,0),tira.scrollWidth-innerWidth)+'px';
  const r=historia.getBoundingClientRect(),q=(innerHeight*.85-r.top)/(r.height+innerHeight*.3);
  [...historia.children].forEach((s,n,a)=>s.classList.toggle('on',n<q*a.length));
  $('#mesa').style.translate=`0 ${Math.min(scrollY,600)*.25}px`;
}
addEventListener('scroll',rola,{passive:true});addEventListener('resize',mede);addEventListener('load',mede);mede();

// Jogos
const jogos=caixa('section',`<h2>Zona de brincadeiras</h2>
<div class="jogo"><h3>Roleta do casal</h3><p>▼</p><div id="roda"></div><p id="sorte" aria-live="polite"></p><button id="girar">Girar a roda</button></div>
<div class="jogo"><h3>Quem é mais provável…</h3><p id="perg"></p><button data-q="0">Iwane</button> <button data-q="1">Luaia</button><p id="placar"></p></div>
<div class="jogo"><h3>Apanha os beijos</h3><p id="pontos">20 segundos. Apanha 💋 e foge do 🧦</p><div id="arena"></div><button id="beijos">Começar</button></div>
<div class="jogo"><h3>Pergunta muito séria</h3><p id="amor">Ainda me amas?</p><div style="height:160px;position:relative"><button id="sim">Sim</button> <button id="nao">Não</button></div></div>`);
$('footer').before(jogos);

const premios=[['💆','Massagem de 10 minutos, paga quem girou'],['🍦','Quem girou oferece o próximo gelado'],['🤪','Faz a tua pior careta e tira foto'],['💋','Três beijos, sem reclamar'],['🎤','Canta uma música romântica, mesmo desafinado'],['👑','O outro manda durante 5 minutos']];
const roda=$('#roda');let volta=0;
premios.forEach((p,n)=>{const i=el('i',{textContent:p[0]});i.style.rotate=n*60+30+'deg';roda.append(i)});
$('#girar').onclick=e=>{
  e.target.disabled=true;$('#sorte').textContent='A girar…';
  volta+=1800+Math.random()*360;roda.style.rotate=volta+'deg';
  setTimeout(()=>{$('#sorte').textContent=premios[((360-volta%360)%360)/60|0][1];e.target.disabled=false},4100);
};

const perguntas=['adormecer a meio do filme?','dizer "estou quase a chegar" ainda em casa?','roubar comida do prato do outro?','fazer drama por fome?','tirar 50 selfies e não gostar de nenhuma?','rir numa hora séria?','demorar mais a arranjar-se?','pedir desculpa primeiro?'];
let fila=baralha(perguntas),votos=[0,0];
const pergunta=()=>$('#perg').textContent='…'+fila[0];
jogos.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
  votos[b.dataset.q]++;fila.shift();
  $('#placar').textContent=`Iwane ${votos[0]}, Luaia ${votos[1]}`;
  if(!fila.length){$('#placar').textContent+=votos[0]===votos[1]?'. Empate: são iguaizinhos!':`. ${NOMES[votos[0]>votos[1]?0:1]} é o maior perigo desta relação 😂`;fila=baralha(perguntas);votos=[0,0]}
  pergunta();
});
pergunta();

$('#beijos').onclick=e=>{
  const bt=e.target,arena=$('#arena');let pontos=0,resta=20;bt.disabled=true;
  const chuva=setInterval(()=>{
    const bom=Math.random()<.75,b=el('button',{textContent:bom?'💋':'🧦'});
    b.style.left=Math.random()*85+'%';
    b.onpointerdown=()=>{pontos+=bom?1:-3;b.remove();$('#pontos').textContent=`${pontos} pontos, ${resta}s`};
    b.onanimationend=()=>b.remove();arena.append(b);
  },450);
  const relogio=setInterval(()=>{
    $('#pontos').textContent=`${pontos} pontos, ${--resta}s`;
    if(!resta){clearInterval(chuva);clearInterval(relogio);arena.innerHTML='';bt.disabled=false;bt.textContent='Jogar de novo';
      $('#pontos').textContent=`${pontos} beijos! ${pontos>20?'Máquina de beijos 😘':'Precisas de treinar mais com o teu amor 😅'}`}
  },1000);
};

const desculpas=['Tens a certeza? 🥺','O botão escorregou…','Resposta errada!','Vou contar à tua mãe','Nem tentes 😤'];
let fugas=0;
const foge=()=>{
  const n=$('#nao');n.style.position='absolute';n.style.left=Math.random()*70+'%';n.style.top=Math.random()*70+'%';
  $('#amor').textContent=sorteia(desculpas);$('#sim').style.scale=Math.min(1+ ++fugas*.15,2.5);
};
$('#nao').onpointerenter=$('#nao').onpointerdown=$('#nao').onclick=foge;
$('#sim').onclick=e=>{$('#amor').textContent='Eu sabia! Também te amo ♥';for(let n=0;n<25;n++)setTimeout(()=>coracao(Math.random()*innerWidth,Math.random()*innerHeight),n*50)};

// Um coração onde quer que toques
addEventListener('click',e=>{if(!e.target.closest('button,img,dialog,#entrada'))coracao(e.clientX,e.clientY)});

// ===== Mais interatividade =====
document.head.append(caixa('style',`
#elev{height:340vh;position:relative}
#elev .pin{position:sticky;top:0;height:100vh;overflow:hidden;background:#000}
#elev img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.porta{position:absolute;top:0;bottom:0;width:50%;z-index:2;background:linear-gradient(90deg,#3a3a42,#9a9aa6 50%,#3a3a42);box-shadow:0 0 40px #000}
.porta.e{left:0}.porta.d{right:0}
#andar{position:absolute;top:1.2rem;left:50%;translate:-50% 0;z-index:3;font:700 2rem monospace;color:#ff3b3b;background:#000;padding:.2rem 1rem;border-radius:8px}
#elev small{position:absolute;bottom:2rem;width:100%;text-align:center;z-index:3;font:600 2rem Caveat,cursive;text-shadow:0 2px 10px #000}
#rasp{position:relative;width:280px;height:360px;margin:auto;border-radius:12px;overflow:hidden}
#rasp img{width:100%;height:100%;object-fit:cover;display:block}
#rasp canvas{position:absolute;inset:0;touch-action:none;transition:opacity 1s}
#lant{position:relative;width:min(100%,300px);aspect-ratio:3/4;margin:auto;overflow:hidden;border-radius:12px;touch-action:none;--x:-200px;--y:-200px}
#lant img{width:100%;height:100%;object-fit:cover;display:block}
#lant:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle 75px at var(--x) var(--y),transparent,#000 100%)}
.brilho{position:fixed;pointer-events:none;color:var(--ambar);z-index:9;animation:apaga .8s forwards}
@keyframes apaga{to{opacity:0;translate:0 20px;scale:.2}}
`));

// Elevador que sobe ao fazer scroll
const doElev=fotos.filter(f=>f.c==='elevador'),legendas=['Sobe connosco ↑','Andar 2: as primeiras caretas','Andar 3: a selfie torta','Andar 4: ainda não saímos','Andar 5: mais uma foto','Andar 6: a vizinha a olhar','Andar 7: quase lá','Andar 8: chegámos ♥'];
const elev=caixa('section','<div class="pin"><img alt="Foto no elevador"><div class="porta e"></div><div class="porta d"></div><div id="andar">1</div><small></small></div>');elev.id='elev';
jogos.before(elev);
let andar=-1;
function sobe(){
  const r=elev.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(r.height-innerHeight),0),.999),n=p*8|0,aberta=Math.sin((p*8-n)*Math.PI);
  if(n!==andar){andar=n;elev.querySelector('img').src=doElev[n%doElev.length].s;$('#andar').textContent=n+1;elev.querySelector('small').textContent=legendas[n]}
  elev.querySelector('.e').style.translate=-aberta*100+'%';elev.querySelector('.d').style.translate=aberta*100+'%';
}
addEventListener('scroll',sobe,{passive:true});sobe();

// Raspadinha e lanterna
jogos.append(caixa('div','<h3>Raspadinha</h3><p id="rmsg">Raspa com o dedo ou o rato.</p><div id="rasp"><img alt="Foto escondida"><canvas width="280" height="360"></canvas></div><button id="outra">Outra foto</button>','jogo'),
 caixa('div','<h3>Lanterna</h3><p>Está escuro. Procura-nos.</p><div id="lant"><img alt="Foto no escuro"></div><button id="outra2">Outra foto</button>','jogo'));
$('footer').before(...jogos.querySelectorAll('.jogo:nth-last-child(-n+2)'));
const rc=$('#rasp canvas'),cx=rc.getContext('2d');let riscos=0;
function nova(){
  $('#rasp img').src=sorteia(fotos).s;cx.globalCompositeOperation='source-over';cx.fillStyle='#b9b9c4';cx.fillRect(0,0,280,360);
  cx.fillStyle='#fff';cx.font='600 34px Caveat';cx.textAlign='center';cx.fillText('Raspa aqui ♥',140,185);
  rc.style.opacity=1;rc.style.pointerEvents='auto';$('#rmsg').textContent='Raspa com o dedo ou o rato.';
}
rc.onpointermove=rc.onpointerdown=e=>{
  if(!e.buttons)return;const r=rc.getBoundingClientRect();
  cx.globalCompositeOperation='destination-out';cx.beginPath();cx.arc((e.clientX-r.left)*280/r.width,(e.clientY-r.top)*360/r.height,24,0,7);cx.fill();
  if(++riscos%12)return;
  const d=cx.getImageData(0,0,280,360).data;let c=0;for(let i=3;i<d.length;i+=160)if(!d[i])c++;
  if(c/(d.length/160)>.5){rc.style.opacity=0;rc.style.pointerEvents='none';$('#rmsg').textContent='Lindos, não? ♥';coracao(innerWidth/2,innerHeight/2)}
};
$('#outra').onclick=nova;nova();
const lant=$('#lant'),nova2=()=>lant.querySelector('img').src=sorteia(fotos).s;
lant.onpointermove=e=>{const r=lant.getBoundingClientRect();lant.style.setProperty('--x',e.clientX-r.left+'px');lant.style.setProperty('--y',e.clientY-r.top+'px')};
$('#outra2').onclick=nova2;nova2();

// Cartas da galeria inclinam-se ao rato; rasto de brilhos
const gr=$('#grelha');
gr.addEventListener('pointermove',e=>{const c=e.target.closest('.c');if(!c||e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();
  c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`});
gr.addEventListener('pointerout',e=>{const c=e.target.closest('.c');if(c)c.style.transform=''});
let t0=0;addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.timeStamp-t0<50)return;t0=e.timeStamp;
  const s=el('span',{className:'brilho',textContent:'✦'});s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);setTimeout(()=>s.remove(),800);
});
