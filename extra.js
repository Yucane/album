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
const frase='Há 8 mil milhões de pessoas no mundo. E eu só quero tirar fotos tortas no elevador contigo.';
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
