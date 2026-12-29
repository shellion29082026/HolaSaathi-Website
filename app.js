{
/* ---------- Fill these in before launch. Blank links show "Coming soon" or stay hidden. ---------- */
const LINKS={play:'',appStore:'',instagram:'https://www.instagram.com/hola_saathi',facebook:'https://www.facebook.com/Hola.Saathi/',formEndpoint:'',saathiSignup:'https://signup.holasaathi.com/',
/* Official logo image paths, e.g. 'gst-logo.png'. Blank shows a plain icon. */
gstLogo:'',dunsLogo:''};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const C={p:'#5b2d90',i:'#2c1049',m:'#fbb02d',o:'#f25c05',g:'#d81b60',k:'#f8bbd3',e:'#ffcba4',l:'#dccbef',w:'#fffaf1',t:'#a9621f'};

/* ---------- Illustration kit, in the logo's figure style ---------- */
const who=(x,y,s,c,arm='',i=0,x2='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="bob" style="--i:${i}"><g fill="none" stroke="${c}" stroke-width="19" stroke-linecap="round">${arm.includes('l')?'<path d="M-30 6L-58-66"/>':''}${arm.includes('r')?'<path d="M30 6L58-66"/>':''}</g><circle cy="-76" r="28" fill="${c}"/><path d="M-41 270V-2a41 41 0 0 1 82 0V270z" fill="${c}"/>${x2}</g></g>`;
const mic=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-5" y="0" width="10" height="40" rx="5" fill="${C.i}"/><circle r="12" fill="${C.g}"/></g>`;
const crowd=(a,b,c,arm='lr')=>who(-160,60,.86,a,arm,1)+who(160,60,.86,a,arm,2)+who(-88,40,.86,b,'',3)+who(88,40,.86,b,'',4)+who(0,30,.9,c,'',5);
const heads=c=>[-180,-108,-36,36,108,180].map((x,i)=>who(x,232+(i%2)*14,.8,c,i%3==1?'lr':i%3==2?'r':'',i)).join('');
const table=`<path d="M-150 122H150v17H-150zM-134 139h15v90h-15zM119 139h15v90h-15z" fill="${C.t}"/>`;
const star=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0-1Q.15-.15 1 0 .15.15 0 1-.15.15-1 0-.15-.15 0-1z" fill="${c}"/>`;
const bg=c=>`<rect x="-230" y="-230" width="460" height="460" fill="${c}"/>`;
const balloon=(x,y,c,i)=>`<g class="float" style="--i:${i}"><path d="M${x} ${y+34}q8 40-4 90" fill="none" stroke="${C.i}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="27" ry="33" fill="${c}"/><path d="M${x-6} ${y+40}l6-9 6 9z" fill="${c}"/></g>`;
const garland=(x1,x2,y,d)=>Array.from({length:13},(_,i)=>{const t=i/12;return`<circle cx="${x1+(x2-x1)*t}" cy="${y+d*4*t*(1-t)}" r="9.5" fill="${i%2?C.o:C.m}"/>`}).join('');
const guitar=`<g transform="translate(6 62) rotate(-28)"><rect x="20" y="-6" width="112" height="12" rx="4" fill="${C.t}"/><circle cx="-18" r="33" fill="${C.m}"/><circle cx="22" r="24" fill="${C.m}"/><circle cx="6" r="11" fill="${C.i}"/></g>`;
const SCENES={
birthday:()=>bg(C.w)+balloon(-150,-78,C.g,0)+balloon(150,-86,C.m,1)+balloon(112,-46,C.p,2)+crowd(C.e,C.l,C.k)+who(-92,96,1,C.p,'',2)+who(92,96,1,C.o,'r',4)+table+`<rect x="-48" y="70" width="96" height="52" rx="8" fill="${C.g}"/><path d="M-48 84q12 18 24 0t24 0 24 0 24 0v-8a8 8 0 0 0-8-8h-80a8 8 0 0 0-8 8z" fill="#fff"/><rect x="-31" y="36" width="62" height="34" rx="7" fill="${C.k}"/>`+[-18,0,18].map(x=>`<rect x="${x-3}" y="16" width="6" height="21" fill="${C.p}"/><path class="flame" d="M${x} -2q9 11 0 17-9-6 0-17z" fill="${C.o}"/>`).join(''),
music:()=>bg(C.i)+`<g class="beam"><path d="M-120-230L-230 220H-20z" fill="${C.g}" opacity=".55"/></g><g class="beam" style="animation-delay:-3s"><path d="M120-230L20 220H230z" fill="${C.o}" opacity=".6"/></g><path d="M0-230L-105 230H105z" fill="${C.m}" opacity=".55"/>`+`<rect x="-196" y="66" width="66" height="104" rx="8" fill="${C.p}"/><circle cx="-163" cy="136" r="22" fill="${C.l}"/><circle cx="-163" cy="92" r="12" fill="${C.l}"/><rect x="130" y="66" width="66" height="104" rx="8" fill="${C.p}"/><circle cx="163" cy="136" r="22" fill="${C.l}"/><circle cx="163" cy="92" r="12" fill="${C.l}"/>`+who(0,54,1.15,C.o,'',1,guitar)+`<path d="M-62 190V-24l24-8" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-36" cy="-32" r="11" fill="${C.k}"/>`+heads(C.p),
wedding:()=>bg(C.k)+`<path d="M-160 230V-40Q0-190 160-40V230h-24V-24Q0-150-136-24V230z" fill="${C.g}"/>`+garland(-150,0,-62,34)+garland(0,150,-62,34)+[-124,124].map(x=>Array.from({length:7},(_,i)=>`<circle cx="${x}" cy="${-34+i*19}" r="9" fill="${i%2?C.m:C.o}"/>`).join('')).join('')+who(-186,96,.8,C.w,'lr',1)+who(186,96,.8,C.w,'lr',2)+who(-46,66,1.05,C.p,'',3,`<path d="M-32-84a32 32 0 0 1 64-6q-30-14-64 6z" fill="${C.m}"/><path d="M-24-28Q0 60 24-28" fill="none" stroke="${C.m}" stroke-width="11" stroke-dasharray="1 13" stroke-linecap="round"/>`)+who(46,66,1.02,C.o,'',3.6,`<path d="M-30-74a30 32 0 0 1 60 0q6 60 16 130H26q4-90-10-124-22-16-46-6z" fill="${C.g}"/><path d="M-24-28Q0 60 24-28" fill="none" stroke="${C.w}" stroke-width="11" stroke-dasharray="1 13" stroke-linecap="round"/>`),
comedy:()=>bg(C.o)+`<ellipse cx="0" cy="40" rx="150" ry="170" fill="${C.m}"/><path d="M104 74h62v12h-62zM112 86l-12 120M158 86l12 120" stroke="${C.i}" stroke-width="7" fill="${C.i}"/><path d="M122 74V46h22v28z" fill="${C.l}"/>`+who(-6,54,1.15,C.p,'r',1,`<path d="M-13-74q13 17 26 0z" fill="#fff"/>`+`<path d="M-30 8L-52 40-16-32" fill="none" stroke="${C.p}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>`+mic(-14,-46,24))+`<g font-family="Anek Latin,sans-serif" font-weight="800" fill="${C.i}"><text class="float" x="-172" y="2" font-size="44" transform="rotate(-10 -160 0)">Ha!</text><text class="float" style="--i:1" x="100" y="-52" font-size="32">Ha ha!</text></g>`+heads(C.i),
venue:()=>bg(C.l)+`<circle cx="138" cy="-60" r="34" fill="${C.w}"/>`+star(-160,-40,13,C.w)+star(-120,-78,9,C.w)+`<path d="M-176 30L0-92 176 30z" fill="${C.g}"/><path d="M0-92v-38" stroke="${C.i}" stroke-width="5"/><path class="flag" d="M0-130h40l-12 12 12 12H0z" fill="${C.o}"/><path d="M-160 30H160V230H-160z" fill="${C.p}"/><path d="M-176 30h352v14a22 22 0 0 1-44 0 22 22 0 0 1-44 0 22 22 0 0 1-44 0 22 22 0 0 1-44 0 22 22 0 0 1-44 0 22 22 0 0 1-44 0 22 22 0 0 1-44 0 22 22 0 0 1-44 0z" fill="${C.m}"/><path d="M-44 230V126a44 44 0 0 1 88 0V230z" fill="${C.w}"/><path d="M-130 180v-54a22 22 0 0 1 44 0v54zM86 180v-54a22 22 0 0 1 44 0v54z" fill="${C.m}"/>`+garland(-44,44,96,14)+who(0,190,.62,C.o,'lr',1)+who(-118,214,.62,C.k,'r',2)+who(118,214,.62,C.e,'l',3)};
const BUNT=()=>{const s=[C.p,C.o,C.g,C.o];return`<g transform="translate(0 -42)"><path d="M-215-120Q0-52 215-120" fill="none" stroke="${C.o}" stroke-width="5"/>`+'HOLA'.split('').map((c,i)=>{const x=[-108,-37,37,108][i],y=[-95,-86.5,-86.5,-95][i];return`<g class="flag" style="--i:${i}"><path d="M${x-30} ${y-4}h60l-30 58z" fill="${s[i]}" stroke="${C.w}" stroke-width="3" stroke-linejoin="round"/><text x="${x}" y="${y+23}" font-family="Manrope,sans-serif" font-weight="800" font-size="23" fill="#fff" text-anchor="middle">${c}</text></g>`}).join('')+`</g><g transform="translate(0 -170) scale(1.25)"><path class="float" d="M0 12C-22-4-10-18 0-7 10-18 22-4 0 12z" fill="${C.m}"/></g>`};
let uid=0;
const port=(list,on)=>{const id='cp'+uid++;return`<svg class="port" viewBox="-300 -300 600 600" role="img" aria-label="Animated Hola Saathi logo: friends celebrating under bunting that spells HOLA"><defs><clipPath id="${id}"><circle r="216"/></clipPath></defs><circle r="292" fill="var(--ring)"/><g class="bulbs">${Array.from({length:40},(_,i)=>{const a=i/40*6.2832;return`<circle style="--i:${i%10}" cx="${(254*Math.cos(a)).toFixed(1)}" cy="${(254*Math.sin(a)).toFixed(1)}" r="8.5"/>`}).join('')}</g><g clip-path="url(#${id})">${bg(C.w)}<g class="par" data-d="1">${list.map(o=>`<g class="set${o==on?' on':''}" data-o="${o}"><defs><clipPath id="${id+o}"><circle class="iris" cy="60"/></clipPath></defs><g clip-path="url(#${id+o})">${SCENES[o]()}</g></g>`).join('')}</g><g class="par" data-d="-1.6">${BUNT()}</g></g><circle r="218" fill="none" stroke="${C.g}" stroke-width="7"/></svg>`};

/* ---------- Content ---------- */
const OCC=[
{id:'birthday',t:'Birthday',f:'Birthdays & private parties',c:C.g,x:'#fff'},
{id:'music',t:'Live music',f:'Live music & nights out',c:C.p,x:'#fff'},
{id:'wedding',t:'Wedding',f:'Weddings & special days',c:C.m,x:C.i},
{id:'comedy',t:'Comedy',f:'Shows, comedy & performances',c:C.o,x:C.i}];
const ICON={birthday:c=>`<path d="M12 52h76v36H12z" fill="${c}"/><path d="M26 30h48v22H26z" fill="${C.m}"/><path d="M47 14h6v16h-6z" fill="${c}"/><path d="M50 0q8 9 0 14-8-5 0-14z" fill="${C.o}"/>`,
music:c=>`<g transform="rotate(35 50 50)"><circle cx="50" cy="22" r="20" fill="${c}"/><path d="M36 45h28l-6 52H42z" fill="${C.m}"/></g>`,
wedding:c=>`<circle cx="36" cy="58" r="25" fill="none" stroke="${c}" stroke-width="9"/><circle cx="64" cy="58" r="25" fill="none" stroke="${C.g}" stroke-width="9"/><path d="M24 14h24L36 31z" fill="${C.p}"/>`,
comedy:c=>`<path d="M10 14h80v36a40 40 0 0 1-80 0z" fill="${c}"/><path d="M28 34h12M60 34h12" stroke="${C.o}" stroke-width="8" stroke-linecap="round"/><path d="M28 52h44a22 22 0 0 1-44 0z" fill="${C.m}"/>`,
venue:c=>`<path d="M6 46L50 12l44 34z" fill="${C.m}"/><path d="M14 46h72v44H14z" fill="${c}"/><path d="M38 90V72a12 12 0 0 1 24 0v18z" fill="${C.m}"/>`};
const ico=(k,c)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${ICON[k](c)}</svg>`;
const ROLES={
host:{n:'Host',scene:'birthday',h:"You bring the people. We'll help with the pieces.",p:'Your idea deserves a brilliant execution. Discover performers and places that fit the celebration you have in mind.',cta:'Get the Host app',who:'For the person with the plan, the occasion and the guest list.',how:'Creates an event idea and explores performers and venues.',
f:[['Discover your options','Explore entertainers and event spaces for birthdays, private parties, celebrations and more.'],['Shape your occasion','Think through the vibe, the kind of performance and the setting you want.'],['Connect with providers','Reach out to Saathis and Venues to discuss availability and event requirements.'],['Keep the details together','Bring your event planning conversations and choices into a more organised journey.']],
s:['Start with your occasion','Explore Saathis and Venues','Connect and discuss the details','Get ready to host a moment worth remembering']},
saathi:{n:'Saathi',scene:'music',h:'Your talent deserves the spotlight.',p:'Turn your passion into opportunities. Put your performance out there and connect with hosts looking for something special.',cta:'Get the Saathi app',who:'For the entertainer, artist or performer who makes an event come alive.',how:'Presents talent and connects with hosts looking for entertainment.',
f:[['Showcase your craft','Present your performer profile, category, style and work so hosts can discover what you do.'],['Reach new audiences','Connect with people planning birthdays, private parties, celebrations and events.'],['Explore opportunities','Find event enquiries that align with your talent, availability and performance style.'],['Build your presence','Create a professional point of discovery for your work and performance journey.']],
s:['Create your Saathi profile','Show your talent and style','Connect with interested hosts','Bring your performance to the event']},
venue:{n:'Venue',scene:'venue',h:'Your space could be their perfect place.',p:'Put your venue in front of people planning something worth celebrating. Make your space easier to discover.',cta:'Get the Venue app',who:'For the venue partner offering the setting where celebrations happen.',how:'Showcases the space and connects with hosts planning an event.',
f:[['Present your space','Showcase your venue, atmosphere, facilities, capacity and event suitability.'],['Reach event planners','Get discovered by hosts exploring places for their upcoming occasions.'],['Highlight what makes you special','Share the details that help guests and hosts understand your space.'],['Start conversations','Connect with interested hosts to discuss requirements and arrangements.']],
s:['Create your venue listing','Add photos and key details','Get discovered by hosts','Connect about upcoming celebrations']}};
const JOIN=`<section class="band join sc" id="join"><div class="w"><div><h2>Ready to perform? Become a Saathi.</h2><p class="lede">Hosts book Saathis for sessions at their gatherings. Apply online in eight steps, in English or Hindi, starting with your name and mobile number.</p>
<h3>Have these ready</h3><ul class="have"><li>An Indian mobile number (+91), to receive a code</li><li>Your session rate</li><li>Photos or links that show your work</li><li>A selfie, to verify you</li><li>Bank details for your payouts</li></ul>
<a class="btn" href="${LINKS.saathiSignup}">Become a Saathi</a><small>Already started? <a href="${LINKS.saathiSignup}">Continue your application</a></small></div>
<div class="pass"><div class="hd"><svg aria-hidden="true"><use href="#logo"/></svg><h3>Your eight steps</h3></div><ol>${['Your number','About you','What you perform','Session rate','Portfolio','Verification','Payout','Review and submit'].map((t,i)=>`<li style="--i:${i}">${t}</li>`).join('')}</ol></div></div></section>`;
const RK=Object.keys(ROLES);
for(const k of RK){const r=ROLES[k],o=RK.filter(x=>x!=k);$(`[data-page=${k}]`).innerHTML=`<section class="hero"><div class="w"><div><h1 data-drop>${r.h}</h1><p class="lede">${r.p}</p><div class="row">${k=='saathi'?`<a class="btn" href="${LINKS.saathiSignup}">Become a Saathi</a>`:''}<button class="btn ${k=='saathi'?'alt':'lite'}" data-go="download">${r.cta}</button></div></div><div class="stage" data-port="${r.scene}"></div></div></section>
<section class="band feat sc" style="--prev:var(--ground)"><div class="w"><h2>${r.who}</h2><ul>${r.f.map(f=>`<li><h3>${f[0]}</h3><p>${f[1]}</p></li>`).join('')}</ul></div></section>
<section class="band steps sc"><div class="w"><h2>Four steps. One great experience.</h2><p class="lede">Every journey starts with a profile and a conversation. The details can take shape from there.</p><ol class="string">${r.s.map((s,i)=>`<li><i style="font-style:normal">${i+1}</i><h3>${s}</h3></li>`).join('')}</ol></div></section>
${k=='saathi'?JOIN:''}<section class="band next sc"${k=='saathi'?' style="--prev:var(--marigold)"':''}><div class="w"><h2>See the other sides of the party.</h2><div class="row">${o.map(x=>`<a class="btn alt" href="/${x}">${ROLES[x].n}</a>`).join('')}<a class="btn alt" href="/how-it-works">How it works</a></div></div></section>`}

const passSeen=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.35});$$('.pass').forEach(p=>passSeen.observe(p));

/* ---------- Draw scenes ---------- */
$('#heroPort').innerHTML=port(OCC.map(o=>o.id),'birthday');
$$('[data-port]').forEach(e=>e.innerHTML=port([e.dataset.port],e.dataset.port));
$$('[data-scene]').forEach(e=>e.innerHTML=`<svg viewBox="-230 -230 460 460" aria-hidden="true">${SCENES[e.dataset.scene]()}</svg>`);
$$('[data-drop]').forEach(h=>h.innerHTML=h.innerHTML.split(' ').map((w,i)=>w=='<br>'?w:`<span style="--i:${i}">${w}</span>`).join(' '));

/* ---------- Confetti in logo colours ---------- */
const cv=$('#fx'),cx=cv.getContext('2d');let bits=[],raf=0;
const pop=(x,y,n=70)=>{if(calm.matches)return;const d=Math.min(devicePixelRatio||1,2);if(!bits.length){cv.width=innerWidth*d;cv.height=innerHeight*d;cx.scale(d,d)}
 const cs=[C.p,C.o,C.g,C.m,C.k,'#fff'];for(let i=0;i<n;i++){const a=Math.random()*6.283,v=4+Math.random()*11;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,r:Math.random()*6,w:6+Math.random()*8,c:cs[i%6],s:i%3,l:1})}
 if(!raf)raf=requestAnimationFrame(tick)};
const tick=()=>{cx.clearRect(0,0,innerWidth,innerHeight);bits=bits.filter(b=>b.l>0&&b.y<innerHeight+30);for(const b of bits){b.vx*=.975;b.vy=b.vy*.975+.32;b.x+=b.vx;b.y+=b.vy;b.r+=.13;b.l-=.009;cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);cx.scale(1,Math.cos(b.r*2));cx.globalAlpha=Math.min(1,b.l*3);cx.fillStyle=b.c;cx.beginPath();if(b.s==0)cx.arc(0,0,b.w/2,0,7);else if(b.s==1){cx.moveTo(-b.w*.7,-b.w/2);cx.lineTo(b.w*.7,-b.w/2);cx.lineTo(0,b.w*.8)}else cx.rect(-b.w/2,-b.w/4,b.w,b.w/2);cx.fill();cx.restore()}raf=bits.length?requestAnimationFrame(tick):0};
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};

/* ---------- Hero occasion picker ---------- */
const HP=$('#heroPort');let cur=0;
$('#pick').innerHTML=OCC.map((o,i)=>`<button aria-pressed="${!i}" data-i="${i}">${o.t}</button>`).join('');
const show=i=>{if(i==cur)return;const g=HP.querySelectorAll('.set'),old=g[cur],nw=g[i];g.forEach(x=>x.classList.remove('was'));old.classList.remove('on');old.classList.add('was');nw.parentNode.append(nw);const order=[...nw.parentNode.children];void nw.getBoundingClientRect();nw.classList.add('on');setTimeout(()=>old.classList.contains('on')||old.classList.remove('was'),850);cur=i;$$('#pick button').forEach((b,n)=>b.setAttribute('aria-pressed',n==i))};
/* keep lookups stable though nodes are re-stacked */
const sets=OCC.map(o=>HP.querySelector(`[data-o=${o.id}]`));HP.querySelectorAll=()=>sets;
let auto=setInterval(()=>{if(!calm.matches&&page=='home'&&scrollY<400&&!document.hidden)show((cur+1)%4)},5500);
$('#pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;clearInterval(auto);show(+b.dataset.i);pop(...mid(HP),60)};
document.addEventListener('click',e=>{if(e.target.closest('.stage .port'))pop(e.clientX,e.clientY)});
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{if(calm.matches)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$(`[data-page=${page}] .par`).forEach(g=>g.style.translate=`${x*12*g.dataset.d}px ${y*8*g.dataset.d}px`)});

/* ---------- Planner ---------- */
const Q=[['occ','What are you celebrating?',OCC.map(o=>o.t)],['size','How many people?',['Under 30','30 to 100','More than 100']],['mood','What should it feel like?',['Easygoing','Lively','Grand']]];
$('#opts').innerHTML=Q.map(([n,l,o],q)=>`<fieldset><legend>${l}</legend><div class="opt">${o.map((t,i)=>`<label><input type="radio" name="${n}" id="${n}${i}" value="${i}"${i==(q?1:0)?' checked':''}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('');
const SA=[['An acoustic singer','A DJ or party host','A live band'],['A singer-songwriter','A cover band','A full band with a DJ'],['A sitar or flute player','A dhol player and DJ','A live wedding band'],['An improv duo','A stand-up comic','A stand-up line-up with an emcee']];
const VE=[['A café or home terrace','A rooftop or party room','A private dining room'],['A garden or courtyard','A rooftop or event hall','A banquet hall'],['An open lawn','A large event hall','A hotel ballroom or palace lawn']];
const plan=()=>{const v=n=>+document.querySelector(`input[name=${n}]:checked`).value,o=v('occ'),s=v('size'),m=v('mood'),O=OCC[o];$('#iTitle').textContent=`${['An easygoing','A lively','A grand'][m]} ${['birthday','live music night','wedding','comedy show'][o]} for ${['under 30','30 to 100','more than 100'][s]}`;$('#iS').textContent=SA[o][m];$('#iV').textContent=VE[s][m];const c=$('#invite');c.style.setProperty('--c',O.c);c.style.setProperty('--t',O.x);c.classList.remove('go');void c.offsetWidth;c.classList.add('go')};
$('#opts').addEventListener('change',plan);plan();
$('#line').innerHTML=OCC.map((o,i)=>`<button class="pen" data-i="${i}" style="--c:${o.c};--t:${o.x}">${ico(o.id,o.x=='#fff'?'#fff':C.i)}<b>${o.f}</b></button>`).join('');
$('#line').onclick=e=>{const b=e.target.closest('.pen');if(!b)return;pop(...mid(b),50);$('#occ'+b.dataset.i).click();go('planner')};

/* ---------- Segmented switches ---------- */
const seg=(el,fn)=>{el.innerHTML=RK.map((k,i)=>`<button aria-pressed="${!i}" data-k="${k}">${ROLES[k].n}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.style.setProperty('--n',RK.indexOf(b.dataset.k));el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));fn(b.dataset.k)};fn('host')};
seg($('#howSeg'),k=>{const r=ROLES[k];$('#howPort').innerHTML=port([r.scene],r.scene);$('#howP').textContent=r.how;$('#howL').innerHTML=r.s.map((s,i)=>`<li style="--i:${i}"><i>${i+1}</i>${s}</li>`).join('')});
const APP={host:['What are we celebrating?',[['birthday',C.g,'Birthday','Find a singer and a rooftop'],['music',C.p,'Live music','Bands, DJs and solo acts'],['wedding',C.m,'Wedding','Lawns, halls and dhol players'],['comedy',C.o,'Comedy night','Comics and emcees']]],
saathi:['New enquiries for you',[['birthday',C.g,'Birthday singer','Saturday evening, 40 guests'],['wedding',C.m,'Sangeet performance','Next month, 150 guests'],['music',C.p,'Café gig','Friday night, acoustic set']]],
venue:['Hosts asking about your space',[['wedding',C.m,'Engagement lunch','80 guests, garden seating'],['comedy',C.o,'Open mic night','60 guests, small stage'],['birthday',C.g,'Fiftieth birthday','45 guests, dinner and music']]]};
seg($('#phSeg'),k=>{const[a,l]=APP[k];$('#ph').innerHTML=`<div class="view"><h3>${a}</h3>${l.map(([i,c,t,d])=>`<div class="it"><span style="--c:${c}">${ico(i,c==C.g||c==C.p?'#fff':C.i)}</span><div><b>${t}</b>${d}</div></div>`).join('')}<small>Sample content</small></div>`});

/* ---------- Links ---------- */
const ST=[['play','Google Play','Get it on','<path d="M4 2l17 10L4 22z" fill="#fbb02d"/>'],['appStore','App Store','Download on the','<rect x="6" y="1" width="12" height="22" rx="3" fill="none" stroke="#fbb02d" stroke-width="2.4"/><path d="M10.500 19h3" stroke="#fbb02d" stroke-width="2"/>']];
$('#store').innerHTML=ST.map(([k,n,v,i])=>{const b=`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><span>${LINKS[k]?v:'Coming soon to'}<b>${n}</b></span>`;return LINKS[k]?`<a href="${LINKS[k]}">${b}</a>`:`<div>${b}</div>`}).join('');
$('#social').innerHTML=[['whatsapp','WhatsApp','https://wa.me/919649131911'],['instagram','Instagram',LINKS.instagram],['facebook','Facebook',LINKS.facebook]].filter(x=>x[2]).map(([k,n,u])=>`<a href="${u}"><i class="fa-brands fa-${k}" aria-hidden="true"></i>${n}</a>`).join('');
for(const[k,n]of[['gstLogo','GST'],['dunsLogo','Dun & Bradstreet']])if(LINKS[k]){const m=new Image;m.src=LINKS[k];m.alt=n;$('#'+k).replaceChildren(m)}

/* ---------- Contact form ---------- */
const F=[['#fName',v=>v.trim()?'':'Enter your name.'],['#fMail',v=>/^\S+@\S+\.\S+$/.test(v)?'':'Enter an email address like you@example.com.'],['#fMsg',v=>v.trim()?'':'Write a short message.']];
const chk=([s,t])=>{const e=$(s),m=t(e.value);e.classList.toggle('bad',!!m);e.setAttribute('aria-invalid',!!m);e.parentNode.querySelector('em').textContent=m;return!m};
F.forEach(f=>$(f[0]).addEventListener('input',()=>$(f[0]).classList.contains('bad')&&chk(f)));
$('#form').onsubmit=async e=>{e.preventDefault();const bad=F.filter(f=>!chk(f));if(bad.length){$(bad[0][0]).focus();return}
 const d={name:$('#fName').value,email:$('#fMail').value,topic:$('#fTopic').value,message:$('#fMsg').value};let ok=false;
 if(LINKS.formEndpoint)try{ok=(await fetch(LINKS.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})).ok}catch{}
 const body=`${d.message}\n\n${d.name}\n${d.email}`;$('#sentH').textContent=ok?'Message sent.':'Your message is ready to email.';$('#sentP').textContent=ok?`We'll reply to ${d.email}.`:'Open it in your email app, or copy it and send it to support@holasaathi.com.';
 $('#sentA').hidden=$('#sentC').hidden=ok;$('#sentA').href=`mailto:support@holasaathi.com?subject=${encodeURIComponent(d.topic)}&body=${encodeURIComponent(body)}`;$('#sentC').onclick=async()=>{try{await navigator.clipboard.writeText(body);$('#sentC').textContent='Copied'}catch{$('#sentP').textContent=body}};
 $('#form').hidden=true;$('#sent').hidden=false;$('#sent').focus();if(ok){$('#form').reset();pop(...mid($('#sent')))}};

/* ---------- Pages, with an iris transition from where you tapped ---------- */
const PG={home:['Hola Saathi',C.m,C.i],about:['About',C.k,C.i],host:['For hosts',C.p,'#fff'],saathi:['For Saathis',C.o,C.i],venue:['For venues',C.g,'#fff'],'how-it-works':['How it works',C.l,C.i],contact:['Contact',C.m,C.i]};
let page='home',pt=null;addEventListener('pointerdown',e=>pt=[e.clientX,e.clientY],true);
const shut=()=>{$('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded',false);document.body.style.overflow=''};
const paint=n=>{page=n;const[t,g,o]=PG[n],R=document.documentElement;$$('[data-page]').forEach(p=>p.hidden=p.dataset.page!=n);document.title=n=='home'?'Hola Saathi | Make moments matter':t+' | Hola Saathi';R.style.setProperty('--ground',g);R.style.setProperty('--on',o);R.style.setProperty('--ring',n=='host'?C.m:C.p);R.style.setProperty('--bulb',n=='host'?C.p:C.m);R.classList.toggle('on-dark',o=='#fff');
 $('#download').style.setProperty('--prev',n=='home'?C.l:n=='about'?C.l:n=='how-it-works'?C.m:C.w);$$('#nav a').forEach(a=>at(a.pathname)==n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));shut();scrollTo(0,0);scrolled()};
const at=p=>{const n=p.replace(/^\/|\/$|\.html$/g,'');return n==''||n=='index'?'home':n};
const route=()=>{const to=PG[at(location.pathname)]?at(location.pathname):'home';if(to==page){shut();return}const R=document.documentElement;R.style.setProperty('--x',(pt?pt[0]:innerWidth/2)+'px');R.style.setProperty('--y',(pt?pt[1]:innerHeight/2)+'px');if(document.startViewTransition&&!calm.matches)document.startViewTransition(()=>paint(to));else paint(to)};
addEventListener('popstate',route);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(a&&PG[at(a.pathname)]&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.button){e.preventDefault();if(at(a.pathname)==page){shut();scrollTo({top:0,behavior:calm.matches?'auto':'smooth'})}else{history.pushState(null,'',a.pathname);route()}}const g=e.target.closest('[data-go]');if(g){shut();go(g.dataset.go)}});
const go=id=>$('#'+id).scrollIntoView({behavior:calm.matches?'auto':'smooth'});
$('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
addEventListener('keydown',e=>e.key=='Escape'&&shut());

/* ---------- Scroll-linked: sentence fills, bulbs light, flags swing ---------- */
$('#fill').innerHTML=$('#fill').textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const words=$$('#fill span');let last=0,st;
const prog=(e,a,b)=>{const r=e.getBoundingClientRect(),h=innerHeight;return Math.max(0,Math.min(1,(h*a-r.top)/(r.height+h*(a-b))))};
const scrolled=()=>{if(page=='home'){const p=prog($('#fill'),.85,.5);words.forEach((w,i)=>w.classList.toggle('lit',i<p*words.length*1.05));const v=Math.max(-5,Math.min(5,(scrollY-last)/6));last=scrollY;if(!calm.matches){$$('.pen').forEach((f,i)=>f.style.setProperty('--sw',v*(1-i*.12)));clearTimeout(st);st=setTimeout(()=>$$('.pen').forEach(f=>f.style.setProperty('--sw',0)),90)}}
 const s=$(`[data-page=${page}] .string`);if(s){const p=prog(s,.85,.45);s.style.setProperty('--p',p);[...s.children].forEach((l,i)=>l.classList.toggle('lit',p>=i/4+.02))}};
addEventListener('scroll',scrolled,{passive:true});addEventListener('resize',scrolled);
paint(PG[at(location.pathname)]?at(location.pathname):'home');
if(location.hash=='#download')go('download');
}
