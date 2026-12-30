const $=s=>document.querySelector(s),t=location.pathname.split('/p/')[1]||new URLSearchParams(location.search).get('t');
let d,i=0,telas=[],ac,master,timer,passo=0;
const logo='<img class="logo" src="/img/host.png" alt="HOST">',conv='<img class="conv" src="/img/conexoes.png" alt="Conexões &amp; Sensações">';
const h2=x=>`<h2>${x}</h2>`,p=x=>`<p>${x}</p>`,num=x=>`<div class="n" data-n="${x}">0</div>`;
const lista=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a.at(-1):a[0];
function montar(){
const n=d.niver,q=d.turma?.length;
telas=[
logo+`<h1>Host Wrapped <em>2026</em></h1>`+p(`${d.nome}, um ano de conexões. Uma história que também é sua.`),
h2('Nossa missão evoluiu')+`<p class="velha">Fazer as pessoas felizes com astral, relacionamento, experiências únicas e muito sabor.</p><p class="nova">Fazer as pessoas felizes com astral, relacionamento, <em>experiências e sensações únicas</em>.</p>`,
d.dias!=null?h2(`Tudo começou em ${d.inicio}`)+num(d.dias)+p(`dias de história com o HOST. São ${d.tempo} de casa.`):h2(d.fundador?'Antes da contagem, já existia você':'Sua história não cabe em um contador')+p(d.fundador?'Fundador da HOST: a primeira conexão de todas as que vieram depois.':'Cada encontro e cada troca fazem parte dela.'),
q!=null?(q?h2('Você não chegou sozinho')+num(q)+p(`${q==1?'pessoa também começou':'pessoas também começaram'} no HOST em ${d.ano}: ${lista(d.turma)}.`):h2('Turma única')+num(1)+p(`Em ${d.ano}, essa chegada foi só sua.`)):h2(d.fundador?'Todas as turmas passam por aqui':'Sua turma é o time inteiro')+p('Cada pessoa que chega amplia essa rede.'),
n?h2(n.iguais.length>1?'Trio de aniversário!':n.iguais.length?'Dupla de aniversário!':`Seu mês é ${n.mes}`)+num(n.qtd)+p(n.iguais.length?`Você divide o dia ${n.dia} com ${lista(n.iguais)}. Em ${n.mes}, são ${n.qtd} aniversariantes no time.`:`${n.qtd==1?'É só você soprando velas':'É o total de aniversariantes'} em ${n.mes}${n.pos==1?', um dos meses mais movimentados do nosso calendário!':'.'}`):h2('Conexões')+p('Elas acontecem todos os dias.'),
d.anterior?h2('Sua evolução')+`<p class="selo velha">${d.anterior}</p><h2><em>↓</em></h2><p class="selo nova">${d.cargo}</p>`:h2('Cada capítulo da sua trajetória tem seu valor')+`<p class="selo nova">${d.cargo}</p>`,
d.conquistas.length?h2('Suas conquistas')+d.conquistas.map(c=>`<p class="selo nova">★ ${c}</p>`).join(''):h2('Sua presença faz o time')+p('Tem contribuição que aparece no dia a dia, em cada conexão. A sua é parte do que somos.'),
p('Seu perfil HOST é')+`<h1><em>${d.titulo}</em></h1>`,
h2('Essa história também é sua')+p('Obrigado por fazer parte das nossas conexões e sensações.')+conv+logo,
'<img class="card" alt="Seu card"><button id="baixar">BAIXAR MEU HOST WRAPPED</button><button id="comp">Compartilhar</button>'];
$('#bar').innerHTML='<i></i>'.repeat(telas.length);ir(0)}
function ir(k){if(!d||k<0||k>=telas.length)return;i=k;const e=$('#tela');e.innerHTML=telas[i];
document.querySelectorAll('#bar i').forEach((b,j)=>b.className=j<=i?'on':'');$('#ant').hidden=!i;$('#pro').hidden=i==telas.length-1;
const m=e.querySelector('[data-n]');if(m){const t0=performance.now(),f=a=>{const x=Math.min(1,Math.max(0,(a-t0)/1400));m.textContent=Math.round(m.dataset.n*(1-(1-x)**3));x<1?requestAnimationFrame(f):nota(880,.5,.2)};requestAnimationFrame(f)}
nota(330,.25,.12);if(i==telas.length-1)card()}
// trilha original sintetizada no navegador
function nota(f,dur,v,tipo='sine'){if(!ac||ac.state!='running')return;const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+dur);o.connect(g).connect(master);o.start(a);o.stop(a+dur)}
function batida(){const ac4=[[220,262,330],[175,220,262],[262,330,392],[196,247,294]][(passo>>4)%4],s=passo%16;
if(s%4==0)nota(60,.25,.5);if(s%2)nota(7000,.03,.02,'square');if(s==0)ac4.forEach(f=>nota(f,2,.07,'sawtooth'));nota(ac4[s%3]*(s%8<4?2:4),.18,.06,'triangle');passo++}
function som(on){if(!ac){ac=new(window.AudioContext||webkitAudioContext)();master=ac.createBiquadFilter();master.frequency.value=3500;master.connect(ac.destination)}
clearInterval(timer);if(on){ac.resume();timer=setInterval(batida,125)}else ac.suspend();$('#som').textContent=on?'♪ on':'♪ off';$('#som').dataset.on=on?1:''}
const img=s=>new Promise(r=>{const x=new Image();x.onload=()=>r(x);x.src=s});
let blob;async function card(){
await Promise.all([document.fonts.load('700 90px Antonio'),document.fonts.load('600 40px Figtree')]);
const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1350;
const circ=(cx,cy,r,cor,l)=>{x.beginPath();x.arc(cx,cy,r,0,7);l?(x.strokeStyle=cor,x.lineWidth=l,x.stroke()):(x.fillStyle=cor,x.fill())};
x.fillStyle='#000';x.fillRect(0,0,1080,1350);circ(1080,0,430,'#53532f');circ(1080,0,300,'#8a9f40');[500,560,620].forEach(r=>circ(1080,0,r,'#f5f6ec',4));circ(0,1400,380,'#53532f');
const txt=(s,y,tam,cor='#f5f6ec',fam='Antonio')=>{do x.font=`${fam=='Antonio'?700:600} ${tam}px ${fam}`;while(x.measureText(s).width>940&&--tam>20);x.fillStyle=cor;x.fillText(s,70,y)};
txt('HOST WRAPPED',150,76);txt('2026',290,150,'#c3d45f');txt(d.nome.toUpperCase(),440,130);txt(d.titulo.toUpperCase(),540,76,'#c3d45f');
txt(d.tempo?d.tempo+' de casa':d.fundador?'Fundador da HOST':'Parte das nossas conexões',660,54,'#f5f6ec','Figtree');
if(d.ano)txt('No HOST desde '+d.ano,730,40,'#c3d45f','Figtree');
const n=d.niver,cur=n?.iguais.length?`Aniversário no mesmo dia que ${lista(n.iguais)}`:d.conquistas[0]||(n?`${n.qtd} aniversariante(s) em ${n.mes}`:d.cargo);
txt(cur,850,42,'#f5f6ec','Figtree');txt('ESSA HISTÓRIA TAMBÉM É SUA.',980,64);
const[h,v]=await Promise.all([img('/img/host.png'),img('/img/conexoes.png')]);x.drawImage(h,70,1180,300,300*h.height/h.width);x.drawImage(v,660,1100,350,350*v.height/v.width);
c.toBlob(b=>{blob=b;const e=$('.card');if(e)e.src=URL.createObjectURL(b)})}
addEventListener('click',e=>{const b=e.target.closest('button'),id=b?.id;
if(id=='comecar'||id=='mudo'){som(id=='comecar');montar()}
else if(id=='som')som(!b.dataset.on);else if(id=='ant')ir(i-1);else if(id=='pro')ir(i+1);
else if(id=='baixar'&&blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`host-wrapped-${d.nome}.png`;a.click()}
else if(id=='comp'&&blob){const f=new File([blob],'host-wrapped.png',{type:'image/png'});navigator.canShare?.({files:[f]})?navigator.share({files:[f]}).catch(()=>{}):b.textContent='Use o botão Baixar neste navegador'}
else if(!b&&telas.length)ir(i+(e.clientX<innerWidth/3?-1:1))});
let y0,x0,roda=0,arrastou;
addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
addEventListener('pointerup',e=>{const dx=e.clientX-x0,dy=e.clientY-y0;arrastou=Math.max(Math.abs(dx),Math.abs(dy))>50;if(arrastou&&telas.length)ir(i+((Math.abs(dx)>Math.abs(dy)?dx:dy)<0?1:-1))});
addEventListener('click',e=>{if(arrastou){e.stopImmediatePropagation();arrastou=0}},true);
addEventListener('wheel',e=>{if(Date.now()-roda>900&&Math.abs(e.deltaY)>20){roda=Date.now();ir(i+Math.sign(e.deltaY))}});
addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown'].includes(e.key))ir(i+1);if(['ArrowLeft','ArrowUp'].includes(e.key))ir(i-1)});
const c=$('#fx'),x=c.getContext('2d'),pts=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*6.3]),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fundo(T){const W=c.width=innerWidth,H=c.height=innerHeight,s=calmo?0:T/1000,cx=W*[1,0,.9,.1][i%4],cy=H*[.05,.9,.8,.15][i%4];
x.fillStyle='#53532f';x.beginPath();x.arc(cx,cy,W*.38+Math.sin(s)*14,0,7);x.fill();
x.strokeStyle='#8a9f4088';x.lineWidth=2;[.52,.66,.8].forEach((r,j)=>{x.beginPath();x.arc(cx,cy,W*r,0,7);x.stroke();const a=s*(.3+j*.15)+j*2;x.fillStyle='#c3d45f';x.beginPath();x.arc(cx+Math.cos(a)*W*r,cy+Math.sin(a)*W*r,6+j*3,0,7);x.fill()});
pts.forEach(q=>{x.fillStyle='#f5f6ec55';x.fillRect((q[0]*W+Math.sin(s*.4+q[2])*25),(q[1]*H-s*9%H+H)%H,2,2)});requestAnimationFrame(fundo)}
requestAnimationFrame(fundo);$('footer').hidden=$('#som').hidden=true;
fetch(`/d/${encodeURIComponent(t)}.json`).then(r=>r.ok?r.json():Promise.reject()).then(j=>{d=j;$('#tela').innerHTML=logo+`<h1>Host Wrapped <em>2026</em></h1>`+p(`${d.nome}, sua retrospectiva está pronta.`)+'<button id="comecar">Ativar experiência sonora</button><button id="mudo">Começar sem som</button>'}).catch(()=>$('#tela').innerHTML=h2('Link não encontrado')+p('Leia novamente o seu QR Code.'));
addEventListener('click',e=>{if(['comecar','mudo'].includes(e.target.id))$('footer').hidden=$('#som').hidden=false},true);
