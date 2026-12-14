// Muda aqui o título e a mensagem final
const TITULO='O nosso álbum', MENSAGEM='Para ti, com todo o meu amor ♥';

const $=s=>document.querySelector(s), el=(t,p={})=>Object.assign(document.createElement(t),p);
const F=window.FOTOS, fotos=F.filter(f=>!f.v), baralha=a=>[...a].sort(()=>Math.random()-.5);
$('#titulo').textContent=TITULO; $('#msg').textContent=MENSAGEM;
let amadas=new Set; try{amadas=new Set(JSON.parse(localStorage.amadas||'[]'))}catch{}
let lista=F, i=0, timer, filtro='tudo', topo=10;

function coracao(x,y,onde=document.body){
  const h=el('span',{className:'coracao',textContent:'♥'});h.style.left=x-12+'px';h.style.top=y-20+'px';
  onde.append(h);setTimeout(()=>h.remove(),1200);
}

function mesa(){
  const m=$('#mesa');m.innerHTML='';
  baralha(fotos).slice(0,innerWidth<600?9:14).forEach(f=>{
    const d=el('div',{className:'pol',tabIndex:0});d.append(el('img',{src:f.s,alt:'Foto nossa'}));
    d.style.left=Math.random()*Math.max(0,m.clientWidth-d.offsetWidth-(innerWidth<600?140:220))+'px';
    d.style.top=Math.random()*Math.max(0,m.clientHeight-(innerWidth<600?220:320))+'px';
    d.style.rotate=Math.random()*24-12+'deg';
    let ini,mexeu;
    d.onpointerdown=e=>{d.setPointerCapture(e.pointerId);d.style.zIndex=++topo;mexeu=false;ini={x:e.clientX,y:e.clientY,l:d.offsetLeft,t:d.offsetTop}};
    d.onpointermove=e=>{if(!ini)return;const dx=e.clientX-ini.x,dy=e.clientY-ini.y;if(Math.hypot(dx,dy)>6)mexeu=true;d.style.left=ini.l+dx+'px';d.style.top=ini.t+dy+'px'};
    d.onpointerup=()=>{ini=null;if(!mexeu)abrir(F,F.indexOf(f))};
    d.onpointercancel=()=>ini=null;
    d.onkeydown=e=>{if(e.key==='Enter')abrir(F,F.indexOf(f))};
    m.append(d);
  });
}

function grelha(){
  const g=$('#grelha');g.innerHTML='';
  const vis=F.filter(f=>filtro==='tudo'||(filtro==='amadas'?amadas.has(f.s):f.c===filtro));
  if(!vis.length)g.textContent='Ainda não há favoritas. Toca duas vezes numa foto aberta para a marcar.';
  vis.forEach((f,n)=>{
    const b=el('button',{className:'c'});
    b.append(el('img',{src:f.s,width:f.w,height:f.h,loading:'lazy',alt:f.v?'Vídeo nosso':'Foto nossa'}));
    if(f.v||amadas.has(f.s))b.append(el('b',{textContent:f.v?'▶':'♥'}));
    b.onclick=()=>abrir(vis,n);g.append(b);
  });
}
Object.entries({tudo:'Tudo',nos:'Nós',elevador:'No elevador',noite:'Noites',detalhes:'Detalhes',videos:'Vídeos',amadas:'Favoritas'}).forEach(([k,t])=>{
  const b=el('button',{textContent:t,ariaPressed:k===filtro});
  b.onclick=()=>{filtro=k;[...$('#filtros').children].forEach(x=>x.ariaPressed=x===b);grelha()};
  $('#filtros').append(b);
});

const lb=$('#lb'), palco=$('#palco'), bPlay=$('[data-a=play]'), bAmo=$('[data-a=amo]');
function mostra(){
  const f=lista[i];
  palco.replaceChildren(f.v?el('video',{src:f.v,poster:f.s,controls:true,autoplay:true,playsInline:true}):el('img',{src:f.s,alt:'Foto nossa'}));
  bAmo.textContent=amadas.has(f.s)?'♥ Amada':'♡ Amo esta';
  if(timer)agenda();
}
function agenda(){
  clearTimeout(timer);const v=palco.querySelector('video');
  if(v){v.onended=()=>passo(1);timer=-1}else timer=setTimeout(()=>passo(1),3000);
}
function passo(d){i=(i+d+lista.length)%lista.length;mostra()}
function para(){clearTimeout(timer);timer=0;bPlay.textContent='Reproduzir'}
function toca(){bPlay.textContent='Pausar';agenda()}
function abrir(l,n){lista=l;i=n;lb.showModal();mostra()}
function amar(x,y){
  const s=lista[i].s;amadas.add(s);try{localStorage.amadas=JSON.stringify([...amadas])}catch{}
  coracao(x,y,lb);bAmo.textContent='♥ Amada';
}
lb.onclose=()=>{para();palco.replaceChildren();grelha()};
lb.onclick=e=>{const a=e.target.dataset.a;
  if(a==='ant')passo(-1);if(a==='seg')passo(1);if(a==='x')lb.close();
  if(a==='amo')amar(e.clientX,e.clientY);if(a==='play')timer?para():toca()};
lb.onkeydown=e=>{if(e.key==='ArrowLeft')passo(-1);if(e.key==='ArrowRight')passo(1)};
let x0,ultimo=0;
palco.onpointerdown=e=>x0=e.clientX;
palco.onpointerup=e=>{
  if(lista[i].v)return;
  const dx=e.clientX-x0;
  if(Math.abs(dx)>50)return passo(dx<0?1:-1);
  if(Date.now()-ultimo<350)amar(e.clientX,e.clientY);ultimo=Date.now();
};
$('#baralhar').onclick=mesa;
$('#filme').onclick=()=>{abrir(F,0);toca()};

function jogo(){
  const j=$('#jogo');j.innerHTML='';let abertas=[],pares=0,jogadas=0;
  $('#estado').textContent='Encontra os 8 pares.';
  const sel=baralha(fotos).slice(0,8);
  baralha([...sel,...sel]).forEach(f=>{
    const c=el('button',{textContent:'♥',ariaLabel:'Carta virada'});c.f=f;
    c.onclick=()=>{
      if(abertas.length>1||abertas.includes(c)||c.ok)return;
      c.replaceChildren(el('img',{src:f.s,alt:'Carta aberta'}));abertas.push(c);
      if(abertas.length<2)return;
      jogadas++;const[a,b]=abertas;
      if(a.f===b.f){a.ok=b.ok=true;abertas=[];pares++;
        $('#estado').textContent=pares===8?`Conseguiste em ${jogadas} jogadas ♥`:`${pares} de 8 pares`}
      else setTimeout(()=>{a.textContent=b.textContent='♥';abertas=[]},800);
    };
    j.append(c);
  });
}
$('#novo').onclick=jogo;
mesa();grelha();jogo();
