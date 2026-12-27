const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.lucide&&lucide.createIcons();
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(e=>o.observe(e))}
const links=$$('nav a'),secs=$$('main section');
function scrolled(){const h=document.documentElement.scrollHeight-innerHeight;$('#progress').style.scale=`${h?scrollY/h:0} 1`;$('#top').classList.toggle('on',scrollY>600);
let cur=secs[0].id;secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});if(scrollY>=h-4)cur='contact';links.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur))}
addEventListener('scroll',scrolled,{passive:true});scrolled();
const menu=$('#menu'),nav=$('#nav'),setMenu=v=>{nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));links.forEach(a=>a.onclick=()=>setMenu(false));
const box=$('#box'),close=()=>{box.classList.add('out');setTimeout(()=>{box.close();box.classList.remove('out')},230)};
$$('.zoom').forEach(b=>b.onclick=()=>{box.querySelector('img').src=b.querySelector('img').src;box.showModal()});
box.querySelector('button').onclick=close;box.onclick=e=>{if(e.target===box)close()};box.oncancel=e=>{e.preventDefault();close()};
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target,s=$('#status'),bad=[...f.elements].find(x=>x.willValidate&&(!x.checkValidity()||!x.value.trim()));
if(bad){s.textContent=`Check the ${bad.name} field${bad.name==='message'?' (at least 10 characters)':''}.`;bad.focus();return}
const d=new FormData(f);location.href=`mailto:suchethdza@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\nReply to: '+d.get('email'))}`;
s.textContent='Your email app should open. Press send there to deliver the message.'};
const st=$('#step'),steps=$$('.s');let n=0;
st.onclick=()=>{if(n===steps.length){steps.forEach(s=>s.classList.remove('in'));n=0}else steps[n++].classList.add('in');st.textContent=n===steps.length?'Start again':`Run step ${n+1}`};
const th=$$('#themes button'),theme=t=>{document.documentElement.dataset.theme=t;th.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));try{localStorage.setItem('theme',t)}catch(e){}};
th.forEach(b=>b.onclick=()=>theme(b.dataset.t));let saved;try{saved=localStorage.getItem('theme')}catch(e){}theme(saved||'purple');
const pr=$$('.project'),fl=document.createElement('div');fl.className='filters';
['All','FastAPI','Flask','Live demo'].forEach((n,i)=>{const x=document.createElement('button');x.textContent=n;x.setAttribute('aria-pressed',!i);x.onclick=()=>{[...fl.children].forEach(c=>c.setAttribute('aria-pressed',c===x));pr.forEach(p=>p.hidden=!!i&&!p.textContent.includes(n))};fl.append(x)});$('#projects h2').after(fl);
const cp=document.createElement('button');cp.className='btn ghost';cp.textContent='Copy email';cp.onclick=()=>navigator.clipboard.writeText('suchethdza@gmail.com').then(()=>cp.textContent='Email copied',()=>cp.textContent='suchethdza@gmail.com');$('#contact .row').append(cp);
$$('.slider').forEach(s=>{const t=s.querySelector('.track'),n=t.children.length;if(n<2)return;let i=0,paused=false;
const make=(c,label,text,fn)=>{const b=document.createElement('button');b.className=c;b.textContent=text;b.setAttribute('aria-label',label);b.onclick=fn;return b};
const go=k=>{i=(k+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:'smooth'})};
const dots=document.createElement('div');dots.className='dots';for(let k=0;k<n;k++)dots.append(make('','Screenshot '+(k+1),'',()=>go(k)));
const mark=()=>[...dots.children].forEach((d,k)=>d.setAttribute('aria-current',k===i));mark();
t.addEventListener('scroll',()=>{i=Math.round(t.scrollLeft/(t.clientWidth||1));mark()},{passive:true});
s.append(make('arrow prev','Previous screenshot','‹',()=>go(i-1)),make('arrow next','Next screenshot','›',()=>go(i+1)),dots);
s.onpointerenter=s.onfocusin=()=>paused=true;s.onpointerleave=s.onfocusout=()=>paused=false;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const r=s.getBoundingClientRect();if(!paused&&!box.open&&r.bottom>0&&r.top<innerHeight)go(i+1)},3500)});
