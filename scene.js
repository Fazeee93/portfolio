/* Сцена на первом экране: ночь без бота -> утро с ботом. Персонажи из ролика «Реклама Feztee 2». */
(() => {
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,p=(t,a,d)=>cl((t-a)/d);
const eo=x=>1-(1-x)**3,eio=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,back=x=>x<=0?0:x>=1?1:1+2.4*(x-1)**3+1.4*(x-1)**2;
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),col=(a,b,k)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k)))})`};
const cx=document.createElement('canvas').getContext('2d'),tw=(s,z)=>{cx.font=`700 ${z}px TT,"Segoe UI",sans-serif`;return cx.measureText(s).width};
const R=(x,y,w,h,r,f,q='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${q}/>`;
const C=(x,y,r,f,q='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${q}/>`;
const P=(d,s,w,f='none',q='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round" ${q}/>`;
const T=(x,y,z,f,s,a='start')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="700">${s}</text>`;
const blink=t=>{const k=t%3.1;return k<.13?1-Math.sin(k/.13*Math.PI):1};
const TXT={
 uk:{n:['Скільки коштує?','А є 42 розмір?','Ви працюєте?','Чому мовчите?','Ау?','А знижка буде?'],
  d:[['Скільки коштує?','1 250 грн, доставка завтра'],['Беру! Як замовити?','Замовлення прийнято'],['А можна на ранок?','Записав вас на 10:00']],
  a:['Північ. Власник бізнесу тримається за голову: 99+ повідомлень без відповіді.','Ранок. Робот сам відповів клієнтам, прийняв замовлення й записав на 10:00, а власник п’є каву.']},
 ru:{n:['Сколько стоит?','А есть 42 размер?','Вы работаете?','Почему молчите?','Ау?','А скидка будет?'],
  d:[['Сколько стоит?','1 250 грн, доставка завтра'],['Беру! Как заказать?','Заказ принят'],['А можно на утро?','Записал вас на 10:00']],
  a:['Полночь. Владелец бизнеса держится за голову: 99+ сообщений без ответа.','Утро. Робот сам ответил клиентам, принял заказ и записал на 10:00, а владелец пьёт кофе.']},
 en:{n:['How much is it?','Do you have size 9?','Are you open?','Why no answer?','Hello?','Any discount?'],
  d:[['How much is it?','$30, delivered tomorrow'],['I’ll take it!','Your order is placed'],['Can I come at ten?','Booked for 10:00']],
  a:['Midnight. A business owner holds their head: 99+ messages without a reply.','Morning. The robot has answered the clients, taken an order and booked 10:00 while the owner drinks coffee.']}};

function owner(s,c,X){
 const rel=eio(p(s,1,.7)),des=1-rel,br=Math.sin(c*2.1)*4,wide=s>.12&&s<.95?1.35:1;
 const hx=s<.1?Math.sin(c*9)*3:0,hy=br*.6+des*22,tilt=mix(Math.sin(c*1.7)*3,5,rel);
 const y=c%8,sip=rel===1?eio(p(y,3,.4))*(1-eio(p(y,4.6,.4))):0;
 let o=`<g transform="translate(${X} 0)">`+R(-150,-330,300,332,60,'#16225c');
 o+=P(`M-165 2C-175 -150 -120 ${-215+br} 0 ${-215+br}C120 ${-215+br} 175 -150 165 2Z`,'none',0,'#ffc933')+R(-38,-250+br,76,70,30,'#d9a67e');
 o+=`<g transform="translate(${hx} ${-345+hy}) rotate(${tilt} 0 90)">`+C(-122,8,26,'#e6b48c')+C(122,8,26,'#e6b48c')+R(-122,-128,244,258,112,'#f3c8a2');
 o+=P('M-128 -20C-150 -150 -70 -178 -10 -164C60 -186 152 -140 126 -20C112 -66 92 -88 50 -84C0 -78 -70 -96 -96 -70C-116 -54 -120 -40 -128 -20Z','none',0,'#3a2233');
 if(des>.02)o+=`<g opacity="${des}">`+P('M-60 -160l-26 -44M-6 -166l4 -52M54 -164l34 -40','#3a2233',18)+'</g>';
 const lid=mix(s<.12?.62:1,.86,rel)*blink(c+.4)*wide*(1-sip*.75);
 for(const k of[-1,1]){
  if(des>.02)o+=P(`M${k*50-26} 34q26 20 52 0`,'#b07f9a',9,'none',`opacity="${des*.9}"`);
  o+=`<ellipse cx="${k*50}" cy="0" rx="30" ry="${Math.max(3,32*lid)}" fill="#fff"/>`;
  if(lid>.2)o+=`<ellipse cx="${k*50+rel*11}" cy="${4*des-rel*4}" rx="14" ry="${Math.min(15,28*lid)}" fill="#101a44"/>`;
  const by=-52-(wide>1?18:0);o+=P(`M${k*24} ${by-13*des}L${k*78} ${by+11*des}`,'#3a2233',13)}
 o+=P('M0 14q14 26 -6 30','#d79c74',10);
 o+=wide>1?'<ellipse cx="0" cy="84" rx="18" ry="22" fill="#6b2020"/>':P(`M-32 ${84-rel*4}Q0 ${mix(62,108,rel)} 32 ${84-rel*4}`,'#7c3a2a',10);
 if(s<.4)for(const[i,k]of[[0,-1],[1,1]]){const q=(c*.9+i*.5)%1;o+=P(`M${k*138} ${-70+q*90}q-13 22 0 28q13 -6 0 -28Z`,'none',0,'#8fd0ee',`opacity="${1-q}"`)}
 o+='</g>';
 const arm=(k,ex,ey,x,y)=>P(`M${k*128} ${-150+br}Q${ex} ${ey} ${x} ${y}`,'#eaa91c',58)+C(x,y,36,'#f3c8a2');
 const rx=mix(mix(112,150,rel),46,sip),ry=mix(mix(-440+hy,-58,rel),-250,sip);
 o+=arm(-1,mix(-250,-210,rel),mix(-230,-60,rel),mix(-112,-120,rel),mix(-440+hy,-30,rel));
 if(rel>.5){o+=`<g transform="translate(${rx-6} ${ry-16}) rotate(${-sip*24}) scale(${eo(p(rel,.5,.5))})">`+P('M44 -22q34 0 30 28q-4 22 -34 20','#fff',13)+R(-44,-46,90,88,18,'#fff')+R(-44,-16,90,18,0,'#ff7a59');
  if(sip<.3)for(const i of[0,1])o+=P(`M${-16+i*30} -66q${10*Math.sin(c*3+i)} -20 0 -40`,'#fff',7,'none','opacity=".8"');o+='</g>'}
 return o+arm(1,mix(250,215,rel),mix(-230,-70,rel),rx+(rel>.5?34:0),ry)+'</g>';
}
function robot(s,c,X,wave){
 const a=p(s,.15,.32);if(a<=0)return'';
 const hit=p(s,.47,.36),q=s>.47?Math.sin(hit*Math.PI*2)*(1-hit)*.2:0,bob=Math.sin(c*3.2)*5,work=s>.75&&s<3.1;
 let o=`<g transform="translate(${X} ${-(1-a*a)*1500}) scale(${1+q} ${1-q})">`+R(-74,-26,56,30,14,'#16225c')+R(18,-26,56,30,14,'#16225c');
 const hand=(k,x,y)=>P(`M${k*88} ${-128+bob}Q${k*150} ${-110+bob} ${x} ${y}`,'#8fa3dc',26)+C(x,y,25,'#5ff0cf'),tp=k=>work?Math.sin(c*26+k*2)*13:0;
 o+=hand(-1,-138,-62+tp(0))+(wave?hand(1,150+Math.sin(c*wave)*18,-250):hand(1,138,-62+tp(1)));
 o+=R(-92,-172+bob*.6,184,150,46,'#f3f6ff')+C(0,-98+bob*.6,24,'#2f62f0')+P(`M-10 ${-98+bob*.6}l7 8l14 -16`,'#fff',6);
 o+=`<g transform="translate(0 ${-270+bob}) rotate(${Math.sin(c*1.8)*2} 0 90)">`+P('M0 -90V-128','#8fa3dc',12)+C(0,-138,17,'#5ff0cf');
 o+=R(-142,-34,30,70,14,'#8fa3dc')+R(112,-34,30,70,14,'#8fa3dc')+R(-124,-96,248,190,64,'#f3f6ff')+R(-100,-72,200,142,46,'#101a44');
 for(const k of[-1,1]){const h=Math.max(6,46*blink(c+1.3));o+=R(k*44-17,-18-h/2,34,h,17,'#5ff0cf')}
 return o+P('M-24 32q24 20 48 0','#5ff0cf',9)+'</g></g>';
}
const big={w:1000,h:924,ox:312,rx:735,z:35,bh:66,g:12,x0:392,x1:996,n:6,win:1};
const small={w:760,h:972,ox:205,rx:572,z:43,bh:84,g:14,x0:6,x1:754,n:4,win:0};
const mq=matchMedia('(max-width:720px)'),jx=[0,74,24,130,50,168],jr=[-2,1.5,-1,2,-2.5,1.2];
function draw(s,c,l){
 const L=mq.matches?small:big,D=TXT[l],day=eio(p(s,1.3,1.4)),top=-L.h+8,row=L.bh+L.g;let o='';
 if(L.win){
  o+='<clipPath id="wc"><rect x="46" y="-880" width="260" height="256" rx="18"/></clipPath>'+R(32,-894,288,284,28,col('#0c1333','#ffffff',day))+'<g clip-path="url(#wc)">'+R(46,-880,260,256,0,col('#080f2e','#8fd0ee',day));
  o+=C(238,mix(-820,-520,day),30,'#f4f0d6')+C(232,mix(-500,-806,day),40,'#ffc933')+[[80,-840],[130,-790],[190,-856],[92,-720],[270,-730]].map(([x,y])=>C(x,y,3.5,'#fff',`opacity="${1-day}"`)).join('');
  o+=P('M36 -620L140 -690L210 -630L260 -680L320 -620Z','none',0,col('#0f1a45','#3fa98a',day))+'</g>'+R(170,-880,12,256,0,col('#0c1333','#ffffff',day));
  o+=R(-22,-74,118,76,16,'#16225c')+T(37,-26,36,'#5ff0cf',day<.5?'00:00':'08:00','middle');
 }
 // без ответа
 const out=p(s,1.2,.4);
 if(out<1)for(let i=0;i<L.n;i++){const w=tw(D.n[i],L.z)+L.z*1.4,ok=p(s,.72+i*.07,.15),x=L.x0+jx[i]*(L.win?1:.9),y=top+i*row,k=1-eio(out);
  o+=`<g transform="translate(${x} ${y+L.bh}) rotate(${jr[i]*(1-ok)}) scale(${k})">`+R(0,-L.bh,w+ok*44,L.bh,L.bh*.38,ok>.5?'#c2d3ff':'#fff')+T(L.z*.7,-L.bh*.34,L.z,'#101a44',D.n[i])+(ok>.5?P(`M${w-14} ${-L.bh*.5}l11 12l21 -24`,'#2f62f0',8):'')+'</g>'}
 if(out<1){const k=(1+.06*Math.sin(c*7)*(s<.1))*(1-eio(out)),n=Math.round(143*(1-p(s,.72,.5)));o+=`<g transform="translate(${L.x1-84} ${top+row*(L.n===6?1.9:1.45)}) scale(${k})">`+R(-82,-48,164,96,48,'#e23b2e')+T(0,19,54,'#fff',n>99?'99+':n,'middle')+'</g>'}
 // с ответами
 for(let i=0;i<L.n/2;i++){const[q,r]=D.d[i],a=back(p(s,1.7+i*.5,.22)),b=back(p(s,1.95+i*.5,.24)),y=top+i*2*row;
  if(a>0)o+=`<g transform="translate(${L.x0} ${y+L.bh}) scale(${a})">`+R(0,-L.bh,tw(q,L.z)+L.z*1.4,L.bh,L.bh*.38,'#fff')+T(L.z*.7,-L.bh*.34,L.z,'#101a44',q)+'</g>';
  if(b>0){const w=tw(r,L.z)+L.z*2.7;o+=`<g transform="translate(${L.x1} ${y+row+L.bh}) scale(${b})">`+R(-w,-L.bh,w,L.bh,L.bh*.38,'#2f62f0')+T(-w+L.z*.7,-L.bh*.34,L.z,'#fff',r)+P(`M${-L.z*1.55} ${-L.bh*.5}l${L.z*.3} ${L.z*.33}l${L.z*.58} ${-L.z*.66}`,'#5ff0cf',L.z*.22)+'</g>'}}
 // стол
 const lx=(L.ox+L.rx)/2+2;
 o+=P(`M${lx-46} 0L${lx-20} -132H${lx+112}L${lx+98} 0Z`,'none',0,'#3d55b0')+C(lx+40,-68,12,s>.6?'#5ff0cf':'#5f78cf');
 o+=owner(s,c,L.ox);
 if(s>.47&&s<1){const k=p(s,.47,.5);for(let i=0;i<8;i++){const q=i<4?-1:1,j=i%4;o+=C(L.rx+q*(80+k*(90+j*38)),-8-Math.sin(k*3.1)*(20+j*16),18*(1-k)+3,'#e4eafd',`opacity="${.8*(1-k)}"`)}}
 o+=robot(s,c,L.rx,s>3.1&&c%8>5.6&&c%8<7.2?9:0);
 return[o,`0 ${-L.h} ${L.w} ${L.h+4}`,day];
}
const root=document.documentElement,svg=document.getElementById('scene'),hero=svg.closest('.hero'),btns=[...hero.querySelectorAll('[data-bot]')];
const END=3.45,calm=matchMedia('(prefers-reduced-motion:reduce)');
let s=calm.matches?END:0,goal=s,c=2,last=0,seen=true,raf=0,touched=false;
function paint(){
 const l=root.dataset.l,[o,vb,day]=draw(s,c,l);svg.setAttribute('viewBox',vb);svg.innerHTML=o;
 const st=hero.style;st.setProperty('--wall',col('#1a2558','#ffdfc8',day));st.setProperty('--tx',col('#ffffff','#101a44',day));st.setProperty('--desk',col('#382848','#cf6548',day));st.setProperty('--edge',col('#4a3358','#e8896a',day));
 svg.setAttribute('aria-label',TXT[l].a[goal?1:0]);btns.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.bot==='1')===goal>0)));
}
function loop(now){
 raf=0;if(!seen||document.hidden)return;
 const dt=Math.min(.06,(now-last)/1000);
 if(dt>=.03||s!==goal){last=now;c+=dt;s=goal>s?Math.min(goal,s+dt):Math.max(goal,s-dt*2);paint()}
 raf=requestAnimationFrame(loop);
}
const run=()=>{if(calm.matches){s=goal;paint()}else if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
window.setBot=(on,now)=>{goal=on?END:0;if(now)s=goal;paint();run()};
btns.forEach(b=>b.onclick=()=>{touched=true;setBot(b.dataset.bot==='1')});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)run()}).observe(svg);
document.addEventListener('visibilitychange',run);mq.addEventListener('change',paint);
document.getElementById('bye').innerHTML=robot(END,2,190,.4);
window.repaint=paint;paint();
document.fonts.load('700 30px TT','Аі').then(paint);
if(!calm.matches)setTimeout(()=>{if(!touched)setBot(true)},1900);
})();
