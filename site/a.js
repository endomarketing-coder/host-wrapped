document.body.insertAdjacentHTML('beforeend','<div id="wipe"></div>');
const $=s=>document.querySelector(s),t=location.pathname.split('/p/')[1]||new URLSearchParams(location.search).get('t');
let d,i=0,telas=[],ac,master,timer,passo=0;
const logo='<img class="logo" src="/img/host.png" alt="HOST">';
const h2=x=>`<h2>${x}</h2>`,p=x=>`<p>${x}</p>`,num=x=>`<div class="n" data-n="${x}">0</div>`;
const lista=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a.at(-1):a[0];
const ic=k=>`<svg class="ico" viewBox="0 0 24 24"><path d="${{alvo:'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l9-9',data:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',time:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-8 14-8 14 0M17 4a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6',bolo:'M4 21h16v-8H4zM4 17q4 3 8 0t8 0M12 13V8M12 3v2',sobe:'M3 18l6-6 4 4 8-10M15 6h6v6',trofeu:'M7 4h10v5a5 5 0 0 1-10 0zM7 6H3q0 5 5 5M17 6h4q0 5-5 5M12 14v6M8 21h8',raio:'M13 2L4 14h7l-1 8 10-13h-7z',coracao:'M12 21C-4 11 5-2 12 6c7-8 16 5 0 15z'}[k]}"/></svg>`;
const PQ={'Raiz das conexões':'quem tem 8 anos ou mais de casa: viu o HOST crescer e ajuda a sustentar essa história.','Patrimônio do HOST':'quem tem de 4 a 8 anos de casa: carrega a nossa cultura e inspira quem chega.','Coleção de histórias':'quem tem de 2 a 4 anos de casa: já acumulou muitos encontros, desafios e memórias.','Conexão em alta':'quem tem de 1 a 2 anos de casa: já passou da chegada, criou laços e segue em ritmo crescente.','Nova frequência':'quem tem menos de 1 ano de casa: trouxe energia nova e um jeito próprio de conectar.','Onde a conexão começou':'quem fundou o HOST: foi daqui que todas as outras conexões partiram.','Sintonia própria':'quem soma com o HOST de um jeito único, que não se mede em tempo de casa.'};
const TEMAS=[['#000','#f5f6ec','#c3d45f','#53532f'],['#f5f6ec','#1d1d10','#657a25','#dfe6b8'],['#53532f','#f5f6ec','#c3d45f','#68703a'],['#c3d45f','#10100a','#3f4022','#aebf4e'],['#8a9f40','#000','#000','#77892f']];
let tema=TEMAS[0],revelada=false;
function montar(){
const n=d.niver,q=d.turma?.length,ob='Obrigado pela dedicação de todos os dias. Confiamos em você e no que ainda vamos construir juntos.';
telas=[
logo+`<h1>Host Wrapped <em>2026</em></h1>`+p(`${d.nome}, este foi mais um ano de conexões. Vamos relembrar a sua história com a gente?`),
'',
ic('data')+(d.dias!=null?h2(`${d.nome}, você tem`)+num(d.dias)+h2('dias de história conosco')+p(`Tudo começou em ${d.inicio}. São ${d.tempo} construindo o HOST com a gente.`):h2(d.fundador?'Antes da contagem, já existia você':'Sua história não cabe em um contador')+p(d.fundador?'Como fundador, você foi a primeira conexão de todas as que vieram depois.':'Cada encontro e cada troca fazem parte dela.')),
ic('time')+(q?h2('Você não chegou sozinho')+num(q)+p(`${q==1?'colega também começou':'colegas também começaram'} no HOST em ${d.ano}, o mesmo ano que você. Sua turma: ${lista(d.turma)}.`):d.ano?h2('Turma única')+num(1)+p(`Em ${d.ano}, só você chegou. Uma estreia exclusiva!`):h2('Sua turma é o time inteiro')+p('Cada pessoa que chega amplia essa rede.')),
ic('bolo')+(n?h2(n.iguais.length>1?'Trio de aniversário!':n.iguais.length?'Dupla de aniversário!':`Seu mês é ${n.mes}`)+num(n.qtd)+p(`${n.qtd==1?'pessoa faz':'pessoas fazem'} aniversário em ${n.mes}, contando com você.`+(n.iguais.length?` E o dia ${n.dia} você divide com ${lista(n.iguais)}.`:'')+(n.pos==1?' É um dos meses mais movimentados do time!':'')):h2('Conexões')+p('Elas acontecem todos os dias.')),
ic('sobe')+(d.anterior?h2('Sua evolução')+p('Sua trajetória ganhou um novo capítulo.')+`<p class="selo risco">${d.anterior}</p><p class="selo cheio">${d.cargo}</p>`+p('Obrigado por crescer com a gente. A confiança em você só aumenta.'):h2('Cada capítulo da sua trajetória tem seu valor')+`<p class="selo cheio">${d.cargo}</p>`+p(ob)),
ic('trofeu')+(d.conquistas.length?h2('Suas conquistas')+p('Seu trabalho foi visto e celebrado.')+d.conquistas.map(c=>`<p class="selo">${c}</p>`).join(''):h2('Sua presença faz o time')+p('Tem contribuição que aparece no dia a dia, em cada conexão. A sua é parte do que somos.')),
ic('raio')+p('Seu perfil HOST é')+`<h1><em>${d.titulo}</em></h1><p class="selo">Esse perfil é de ${PQ[d.titulo]}</p>`+(d.tempo?p(`Você está com ${d.tempo} de casa. Por isso ele é seu!`):''),
ic('coracao')+h2('Essa história também é sua')+p('Obrigado por fazer parte das nossas conexões e sensações.')+logo,
'<img class="card" alt="Seu card"><button id="baixar">BAIXAR MEU HOST WRAPPED</button><button id="comp">Compartilhar</button>'];
$('#bar').innerHTML='<i></i>'.repeat(telas.length);ir(0)}
const missao=()=>ic('alvo')+h2('Nossa missão evoluiu')+(revelada?`<p class="nova">Fazer as pessoas felizes com astral, relacionamento, <em>experiências e sensações únicas</em>.</p>`+p('Essa é a nossa nova missão.'):p('Até aqui, ela era:')+`<p class="selo">Fazer as pessoas felizes com astral, relacionamento, experiências únicas e muito sabor.</p><button id="revelar">Revelar a nova missão</button>`);
function mostrar(){const e=$('#tela');e.innerHTML=i==1?missao():telas[i];e.scrollTop=0;
const m=e.querySelector('[data-n]');if(m){const t0=performance.now(),f=a=>{const x=Math.min(1,Math.max(0,(a-t0)/1400));m.textContent=Math.round(m.dataset.n*(1-(1-x)**3));x<1?requestAnimationFrame(f):nota(1047,.6,.12)};requestAnimationFrame(f)}
if(i==telas.length-1)card()}
let troca;
function ir(k){if(!d||k<0||k>=telas.length)return;if(i==1&&k==2&&!revelada){revelada=true;mostrar();return}
i=k;tema=TEMAS[[0,1,2,3,0,1,4,2,0,0][i]];const w=$('#wipe');w.style.background=tema[2];w.classList.remove('vai');w.offsetWidth;w.classList.add('vai');
clearTimeout(troca);troca=setTimeout(()=>{['bg','fg','ac','forma'].forEach((v,j)=>document.documentElement.style.setProperty('--'+v,tema[j]));mostrar()},320);
document.querySelectorAll('#bar i').forEach((b,j)=>b.className=j<=i?'on':'');$('#ant').hidden=!i;$('#pro').hidden=i==telas.length-1;nota(392,.3,.1);nota(587,.4,.08)}
// trilha: usa /musica.mp3 se existir; senão, sintetiza uma base leve
const faixa=new Audio('/musica.mp3');faixa.loop=true;faixa.volume=.6;
function nota(f,dur,v,tipo='sine'){if(!ac||ac.state!='running')return;const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(.001,a);g.gain.exponentialRampToValueAtTime(v,a+.02);g.gain.exponentialRampToValueAtTime(.001,a+dur);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+dur)}
function batida(){const a=[[262,330,392],[196,247,294],[220,262,330],[175,220,262]][(passo>>3)%4],s=passo%8;
if(s==0){a.forEach(f=>nota(f,2,.04,'triangle'));nota(a[0]/2,1,.12)}if(s%4==0)nota(70,.2,.25);nota(a[[0,1,2,1,2,0,1,2][s]]*2,.35,.05);passo++}
function som(on){if(!ac)ac=new(window.AudioContext||webkitAudioContext)();clearInterval(timer);
if(on){ac.resume();faixa.play().catch(()=>{clearInterval(timer);timer=setInterval(batida,240)})}else faixa.pause();
$('#som').textContent=on?'♪ on':'♪ off';$('#som').dataset.on=on?1:''}
const img=s=>new Promise(r=>{const x=new Image();x.onload=()=>r(x);x.src=s});
let blob;async function card(){
await Promise.all([document.fonts.load('700 90px Antonio'),document.fonts.load('600 40px Figtree')]);
const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1920;
const circ=(cx,cy,r,cor,l)=>{x.beginPath();x.arc(cx,cy,r,0,7);l?(x.strokeStyle=cor,x.lineWidth=l,x.stroke()):(x.fillStyle=cor,x.fill())};
x.fillStyle='#000';x.fillRect(0,0,1080,1920);x.textAlign='center';
circ(540,560,330,'#53532f');circ(540,560,250,'#8a9f40');[370,410,450].forEach(r=>circ(540,560,r,'#c3d45f',3));
const txt=(s,y,tam,cor='#f5f6ec',fam='Antonio',cx=540,max=920)=>{do x.font=`${fam=='Antonio'?700:600} ${tam}px ${fam}`;while(x.measureText(s).width>max&&--tam>16);x.fillStyle=cor;x.fillText(s,cx,y)};
const caixa=(a,b,w,h)=>{x.fillStyle='#1d1d12';x.beginPath();x.roundRect?x.roundRect(a,b,w,h,32):x.rect(a,b,w,h);x.fill()};
caixa(230,85,620,95);txt('HOST WRAPPED 2026',150,54);txt(d.nome.toUpperCase(),590,110,'#000','Antonio',540,440);
txt('Meu perfil HOST',1085,32,'#c3d45f','Figtree');txt(d.titulo.toUpperCase(),1170,76);
const n=d.niver,bloco=(r,v,cx,y)=>{caixa(cx-220,y-48,440,140);txt(r,y,30,'#c3d45f','Figtree',cx,420);txt(v,y+68,52,'#f5f6ec','Antonio',cx,420)};
bloco('Tempo de casa',d.tempo||(d.fundador?'Fundador':'Do time'),300,1290);bloco('No HOST desde',d.ano?String(d.ano):d.fundador?'O começo':'Aqui e agora',780,1290);
bloco('Meu aniversário',n?n.dia:'-',540,1460);
txt(n?.iguais.length?`Mesmo aniversário que ${lista(n.iguais)}`:d.cargo,1650,34,'#f5f6ec','Figtree');
txt('ESSA HISTÓRIA TAMBÉM É SUA',1740,44,'#c3d45f');
const h=await img('/img/host.png');x.drawImage(h,420,1780,240,240*h.height/h.width);
c.toBlob(b=>{blob=b;const e=$('.card');if(e)e.src=URL.createObjectURL(b)})}
addEventListener('click',e=>{const b=e.target.closest('button'),id=b?.id;
if(id=='comecar'){som(true);montar()}
else if(id=='revelar'){revelada=true;mostrar();[523,659,784].forEach(f=>nota(f,1,.1))}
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
x.fillStyle=tema[3];x.beginPath();x.arc(cx,cy,W*.38+Math.sin(s)*14,0,7);x.fill();
x.strokeStyle=tema[2]+'';x.lineWidth=2;[.52,.66,.8].forEach((r,j)=>{x.beginPath();x.arc(cx,cy,W*r,0,7);x.stroke();const a=s*(.3+j*.15)+j*2;x.fillStyle=tema[2];x.beginPath();x.arc(cx+Math.cos(a)*W*r,cy+Math.sin(a)*W*r,6+j*3,0,7);x.fill()});
pts.forEach(q=>{x.fillStyle=tema[2];x.fillRect((q[0]*W+Math.sin(s*.4+q[2])*25),(q[1]*H-s*9%H+H)%H,2,2)});requestAnimationFrame(fundo)}
requestAnimationFrame(fundo);$('footer').hidden=$('#som').hidden=true;
fetch(`/d/${encodeURIComponent(t)}.json`).then(r=>r.ok?r.json():Promise.reject()).then(j=>{d=j;$('#tela').innerHTML=logo+`<h1>Host Wrapped <em>2026</em></h1>`+p(`${d.nome}, sua retrospectiva está pronta.`)+'<button id="comecar">Começar ♪</button>'}).catch(()=>$('#tela').innerHTML=h2('Link não encontrado')+p('Leia novamente o seu QR Code.'));
addEventListener('click',e=>{if(e.target.id=='comecar')$('footer').hidden=$('#som').hidden=false},true);
