(function(){try{
var D=document,d=D.documentElement,R=requestAnimationFrame,M=matchMedia,
Q=function(s,r){return(r||D).querySelector(s)},QA=function(s,r){return[].slice.call((r||D).querySelectorAll(s))},
A=function(n,k){return n.getAttribute(k)},on=d.classList.contains('tm-on'),
mob=M('(max-width:767px)'),fine=M('(hover:hover) and (pointer:fine)'),wide=M('(min-width:1024px)'),
red=M('(prefers-reduced-motion: reduce)').matches,els=QA('body [data-tm]'),hdr=Q('[data-tm-header]'),
ah=hdr&&A(hdr,'data-tm-header')==='autohide',para=QA('[data-tm-parallax]'),stk=QA('[data-tm-sticky]'),curt=QA('[data-tm-curtain]'),scr=QA('[data-tm-scrub]'),
topB=null,prog=null,ly=pageYOffset;
function done(n){n.classList.add('tm-done')}
function cnt(el){
  var end=parseFloat(A(el,'data-tm-count')||'0');if(!isFinite(end))return;
  var dec=parseInt(A(el,'data-tm-dec')||'0',10)||0,pl=A(el,'data-tm-fmt')==='plain',dur=mob.matches?1000:1400,t0=0;
  function fmt(v){return pl?v.toFixed(dec):v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
  if(!on||red){el.textContent=fmt(end);return}
  (function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),v=end*(1-Math.pow(1-p,3));
    el.textContent=fmt(dec?v:Math.round(v));if(p<1)R(step);else el.textContent=fmt(end)})(performance.now());
}
function trigC(n){(n.matches&&n.matches('[data-tm-count]')?[n]:QA('[data-tm-count]',n)).forEach(function(c){if(!c.__tmC){c.__tmC=1;cnt(c)}})}
function show(n,sk){
  if(n.classList.contains('tm-in'))return;
  if(sk)n.setAttribute('data-tm-skip','');
  n.classList.add('tm-in');trigC(n);
  if(sk){R(function(){done(n)});return}
  var f=0,fin=function(e){if(f||(e&&e.target!==n)||(e&&e.propertyName!=='opacity'&&!n.matches('[data-tm=settle],[data-tm=line]')))return;f=1;n.removeEventListener('transitionend',fin);done(n)};
  n.addEventListener('transitionend',fin);setTimeout(function(){if(!f){f=1;n.removeEventListener('transitionend',fin);done(n)}},1500);
}
var io=null;
if(on&&!red&&'IntersectionObserver'in window){
  io=new IntersectionObserver(function(es){var k=0;es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);show(e.target,k++>=8)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(n){if(!n.closest('[data-tm-hero]'))io.observe(n)});
  R(function(){R(function(){els.filter(function(n){return n.closest('[data-tm-hero]')}).forEach(function(n){show(n,0)})})});
}
window.__tmRevealAll=function(){els.forEach(function(n){n.classList.add('tm-in','tm-done')});d.classList.remove('tm-on')};
window.__tmReplay=function(ns){
  if(!on||red)return;
  [].slice.call(ns||[]).slice(0,12).forEach(function(n,i){
    n.classList.remove('tm-reflow-end');n.classList.add('tm-reflow-start');n.style.transitionDelay=(i*35)+'ms';
    R(function(){R(function(){n.classList.remove('tm-reflow-start');n.classList.add('tm-reflow-end');setTimeout(function(){n.classList.remove('tm-reflow-end');n.style.transitionDelay=''},260+i*35)})});
  });
};
addEventListener('beforeprint',window.__tmRevealAll);
if(Q('.cl-demo-badge'))D.body.classList.add('has-demo-badge');
topB=D.createElement('button');topB.type='button';topB.className='tm-top';
topB.setAttribute('aria-label',/^zh/i.test(d.lang)?'回到顶部':'Back to top');topB.textContent='↑';
topB.onclick=function(){scrollTo({top:0,behavior:on&&!red?'smooth':'auto'});var f=Q('a[href],button');if(f)f.focus({preventScroll:true})};
D.body.appendChild(topB);
if(on&&!red&&Q('[data-tm-progress]')){prog=D.createElement('div');prog.className='tm-progress';prog.setAttribute('aria-hidden','true');D.body.appendChild(prog)}
if(on&&!red&&fine.matches&&wide.matches){
  QA('[data-tm-mouse-parallax]').forEach(function(el){
    var h=el.closest('[data-tm-hero]')||el.parentElement;if(!h)return;
    var amp=parseFloat(A(el,'data-tm-mouse-parallax')||'10')||10,mt=0,mx=0,my=0;
    h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();mx=((e.clientX-r.left)/Math.max(1,r.width)-.5)*2*amp;my=((e.clientY-r.top)/Math.max(1,r.height)-.5)*2*amp;if(!mt){mt=1;R(function(){mt=0;el.style.transform='translate3d('+mx.toFixed(1)+'px,'+my.toFixed(1)+'px,0) scale(1.03)'})}},{passive:true});
    h.addEventListener('mouseleave',function(){el.style.transform=''},{passive:true});
  });
}
if(on&&!red&&fine.matches){
  QA('[data-tm-tilt]').forEach(function(c){
    var md=Math.min(6,parseFloat(A(c,'data-tm-tilt')||'5')||5),tt=0,rx=0,ry=0;
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();rx=-((e.clientY-r.top)/Math.max(1,r.height)-.5)*2*md;ry=((e.clientX-r.left)/Math.max(1,r.width)-.5)*2*md;if(!tt){tt=1;R(function(){tt=0;c.style.transform='perspective(900px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) translate3d(0,-4px,0)'})}},{passive:true});
    c.addEventListener('mouseleave',function(){c.style.transform=''},{passive:true});
  });
}
var tick=0,docH=d.scrollHeight,pa=para.length>0;
function meas(){docH=d.scrollHeight;para.forEach(function(p){var pr=p.parentElement;if(pr){p.__tmTop=pr.offsetTop;p.__tmH=pr.offsetHeight||600}});stk.forEach(function(s){s.__tmTop=s.offsetTop;s.__tmH=s.offsetHeight||innerHeight});curt.forEach(function(c){c.__tmTop=c.offsetTop;c.__tmH=c.offsetHeight||innerHeight});scr.forEach(function(s){s.__tmTop=s.offsetTop;s.__tmH=s.offsetHeight||innerHeight})}
meas();
if(para.length&&'IntersectionObserver'in window){var pio=new IntersectionObserver(function(es){es.forEach(function(e){pa=e.isIntersecting})},{threshold:0});para.forEach(function(p){if(p.parentElement)pio.observe(p.parentElement)})}
addEventListener('resize',meas,{passive:true});
function frame(){
  tick=0;var y=pageYOffset;
  if(on&&io&&y+innerHeight>=docH-4)els.forEach(function(n){if(!n.classList.contains('tm-in')){io.unobserve(n);show(n,0)}});
  if(hdr){hdr.classList.toggle('is-scrolled',y>8);if(on&&!red&&ah){if(y>120&&y>ly+4)hdr.classList.add('is-hidden');else if(y<ly-4||y<=80)hdr.classList.remove('is-hidden')}}
  ly=y;
  if(prog)prog.style.transform='scaleX('+Math.min(1,Math.max(0,y/Math.max(1,docH-innerHeight))).toFixed(4)+')';
  if(topB)topB.classList.toggle('is-show',y>600);
  if(on&&!red&&wide.matches&&stk.length){
    stk.forEach(function(s){
      var p=Math.min(1,Math.max(0,(y-(s.__tmTop||0))/Math.max(1,(s.__tmH||innerHeight)-innerHeight))),med=Q('[data-tm-sticky-media]',s);
      if(med)med.style.transform='scale('+(0.94+0.1*p).toFixed(3)+') rotate('+(-6+12*p).toFixed(2)+'deg)';
      var sts=QA('[data-tm-sticky-step]',s);
      sts.forEach(function(st,i){var lit=p>=i/Math.max(1,sts.length)*0.82+0.04;st.classList.toggle('is-lit',lit);if(lit)trigC(st)});
    });
  }else if(stk.length){stk.forEach(function(s){var med=Q('[data-tm-sticky-media]',s);if(med&&med.style.transform)med.style.transform='';QA('[data-tm-sticky-step]',s).forEach(function(st){st.classList.add('is-lit')})})}
  if(on&&!red&&wide.matches&&curt.length){
    curt.forEach(function(c){
      var p=Math.min(1,Math.max(0,(y-(c.__tmTop||0))/Math.max(1,c.__tmH||innerHeight))),veil=Q('[data-tm-curtain-veil]',c),med=Q('[data-tm-curtain-media]',c);
      if(veil)veil.style.opacity=(p*0.42).toFixed(3);
      if(med)med.style.transform='scale('+(1+0.04*p).toFixed(3)+')';
    });
  }else if(curt.length){curt.forEach(function(c){var veil=Q('[data-tm-curtain-veil]',c),med=Q('[data-tm-curtain-media]',c);if(veil&&veil.style.opacity)veil.style.opacity='0';if(med&&med.style.transform)med.style.transform=''})}
  if(on&&!red&&wide.matches&&scr.length){
    var lp=function(raw,p,fb){if(!raw)return fb;var ps=raw.split(',');var a=parseFloat(ps[0]),b=parseFloat(ps[1]);return isFinite(a)&&isFinite(b)?a+(b-a)*p:fb};
    scr.forEach(function(s){
      var p=Math.min(1,Math.max(0,(y-(s.__tmTop||0))/Math.max(1,(s.__tmH||innerHeight)-innerHeight)));
      QA('[data-tm-scrub-layer]',s).forEach(function(ly2){
        var sx=lp(A(ly2,'data-scrub-x'),p,0),sy=lp(A(ly2,'data-scrub-y'),p,0),sc=lp(A(ly2,'data-scrub-s'),p,1),op=A(ly2,'data-scrub-o');
        ly2.style.transform='translate3d('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px,0) scale('+sc.toFixed(3)+')';
        if(op)ly2.style.opacity=lp(op,p,1).toFixed(3);
      });
    });
  }else if(scr.length){scr.forEach(function(s){QA('[data-tm-scrub-layer]',s).forEach(function(ly2){if(ly2.style.transform)ly2.style.transform='';if(ly2.style.opacity)ly2.style.opacity=''})})}
  if(on&&!red&&wide.matches&&fine.matches&&pa){
    para.forEach(function(p){var top=(p.__tmTop||0)-y,h=p.__tmH||600;if(top+h<0||top>innerHeight)return;var sp=parseFloat(A(p,'data-tm-parallax')||'0.15')||0.15,mx=h*0.08,v=Math.max(-mx,Math.min(mx,-top*sp));p.style.transform='translate3d(0,'+v.toFixed(1)+'px,0) scale(1.16)'});
  }else if(para.length&&(!on||red||!wide.matches||!fine.matches)){para.forEach(function(p){if(p.style.transform)p.style.transform=''})}
}
addEventListener('scroll',function(){if(!tick){tick=1;R(frame)}},{passive:true});frame();
QA('[data-tm-carousel]').forEach(function(car){
  var sl=QA('.tm-slide',car);if(sl.length<2)return;
  var dt=QA('.tm-carousel-dot',car),idx=0,ps=0;
  function go(nx){idx=(nx+sl.length)%sl.length;sl.forEach(function(s,i){s.classList.toggle('is-active',i===idx)});dt.forEach(function(b,i){if(i===idx)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
  dt.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
  car.addEventListener('mouseenter',function(){ps=1});car.addEventListener('mouseleave',function(){ps=0});
  car.addEventListener('focusin',function(){ps=1});car.addEventListener('focusout',function(){ps=0});
  D.addEventListener('visibilitychange',function(){ps=D.hidden});
  if(on&&!red)setInterval(function(){if(!ps)go(idx+1)},6000);
});
QA('[data-tm-hover-switch]').forEach(function(root){
  var trs=QA('[data-tm-switch-trigger]',root),pns=QA('[data-tm-switch-panel]',root);if(!trs.length||!pns.length)return;
  function act(id){
    trs.forEach(function(t){var on2=A(t,'data-tm-switch-trigger')===id;t.classList.toggle('is-active',on2);if(on2)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')});
    pns.forEach(function(p){p.classList.toggle('is-active',A(p,'data-tm-switch-panel')===id)});
  }
  trs.forEach(function(t,idx){
    var id=A(t,'data-tm-switch-trigger');
    t.addEventListener('mouseenter',function(){act(id)});
    t.addEventListener('focus',function(){act(id)});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();var nx=trs[(idx+1)%trs.length];nx.focus();act(A(nx,'data-tm-switch-trigger'))}else if(e.key==='ArrowUp'){e.preventDefault();var pv=trs[(idx-1+trs.length)%trs.length];pv.focus();act(A(pv,'data-tm-switch-trigger'))}});
  });
});
window.__tmReady=true;
}catch(e){try{document.documentElement.classList.remove('tm-on')}catch(_){}}})();
(()=>{try{
const D=document,P="data-cf-",IA="is-active",AP="aria-pressed",AC="aria-current",AD="aria-disabled",AE="aria-expanded",
Q=(s,r)=>(r||D).querySelector(s),QA=(s,r)=>[...(r||D).querySelectorAll(s)],C=(s,r)=>Q(`[${P}${s}]`,r),CA=(s,r)=>QA(`[${P}${s}]`,r),
A=(e,k,v)=>e&&e.setAttribute(k,v),G=(e,k)=>e&&e.getAttribute(k)||"",E=(e,k)=>G(e,P+k),L=(e,c,o)=>e&&e.classList.toggle(c,o),
F=(a,f)=>a.forEach(f),T=(ls,t,k)=>F(ls,x=>{const o=x===t;L(x,IA,o);k&&A(x,k,o+"")}),O=(e,ev,fn,op)=>e.addEventListener(ev,fn,op),
B=matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",K="cf_demo_bag_v1",
mb=C("menu-btn"),md=C("drawer");
if(mb&&md){const df=()=>QA("a,button",md),sm=o=>{o=!!o;A(mb,AE,o+"");md.hidden=!o;L(md,"is-open",o);o&&df()[0]?.focus()};mb.onclick=()=>sm(md.hidden);O(D,"keydown",e=>{if(md.hidden)return;const k=e.key;if(k==="Escape")sm(0),mb.focus();else if(k==="Tab"){const ls=df(),n=ls.length,a=D.activeElement,s=e.shiftKey;if(n&&(s?a===ls[0]||!md.contains(a):a===ls[n-1]||!md.contains(a)))e.preventDefault(),ls[s?n-1:0].focus()}});F(QA("a",md),a=>a.onclick=()=>sm(0))}
const hd=C("header");
if(hd){let t=0;const sh=()=>{t=0;L(hd,"is-compact",pageYOffset>80)};O(window,"scroll",()=>!t&&(t=1,requestAnimationFrame(sh)),{passive:true});sh()}
F(CA("hero"),h=>{
const sl=CA("slide",h),nm=CA("slide-num",h);let ix=0;if(sl.length<2)return;
const go=n=>{ix=(n+sl.length)%sl.length;F(sl,(s,i)=>{const o=i===ix;L(s,IA,o);A(s,"aria-hidden",(!o)+"")});T(nm,nm[ix],AC)};
F(nm,(b,i)=>b.onclick=()=>go(i));
const pv=C("slide-prev",h),nx=C("slide-next",h);pv&&(pv.onclick=()=>go(ix-1));nx&&(nx.onclick=()=>go(ix+1));
h.onkeydown=e=>e.key==="ArrowRight"?(e.preventDefault(),go(ix+1)):e.key==="ArrowLeft"&&(e.preventDefault(),go(ix-1));
});
F(CA("hscroll"),rl=>{
const tk=C("hscroll-track",rl),pv=C("hscroll-prev",rl),nx=C("hscroll-next",rl),dt=CA("hscroll-dot",rl),cs=tk?CA("hscroll-card",tk):[];if(!tk)return;
const sp=()=>cs[0]?cs[0].getBoundingClientRect().width+20:320,sd=(b,o)=>b&&(A(b,AD,o+""),L(b,"is-disabled",o)),
sy=()=>{const m=Math.max(0,tk.scrollWidth-tk.clientWidth-4),f=m<=4;sd(pv,f||tk.scrollLeft<=4);sd(nx,f||tk.scrollLeft>=m);dt.length&&T(dt,dt[Math.max(0,Math.min(dt.length-1,Math.round(tk.scrollLeft/Math.max(1,sp()))))],AC)},
mv=d=>tk.scrollBy({left:d*sp(),behavior:B}),to=l=>tk.scrollTo({left:l,behavior:B});
F([[pv,-1],[nx,1]],([b,d])=>b&&(b.onclick=()=>G(b,AD)!=="true"&&mv(d),b.onkeydown=e=>(e.key==="Enter"||e.key===" ")&&G(b,AD)==="true"&&e.preventDefault()));
F(dt,(d,i)=>d.onclick=()=>to(i*sp()));
rl.onkeydown=e=>{const k=e.key;if(k==="ArrowRight"){e.preventDefault();mv(1)}else if(k==="ArrowLeft"){e.preventDefault();mv(-1)}else if(k==="Home"){e.preventDefault();to(0)}else if(k==="End"){e.preventDefault();to(tk.scrollWidth)}};
let ht=0;O(tk,"scroll",()=>!ht&&(ht=1,requestAnimationFrame(()=>(ht=0,sy()))),{passive:true});O(window,"resize",sy,{passive:true});sy();
});
F(CA("filter-root"),rt=>{
const its=CA("filter-item",rt),ce=C("filter-count",rt),rb=C("filter-reset",rt),st={};
const ap=()=>{const sh=[];F(its,it=>{let ok=1;for(const k in st)if(st[k]&&st[k]!=="all"&&!E(it,k).split(",").includes(st[k]))ok=0;it.hidden=!ok;ok&&sh.push(it)});ce&&(ce.textContent=sh.length);typeof __tmReplay==="function"&&__tmReplay(sh)};
F(CA("filter-group",rt),g=>{const k=E(g,"filter-group")||"cat",ch=CA("filter-val",g);F(ch,c=>c.onclick=()=>{st[k]=E(c,"filter-val")||"all";T(ch,c,AP);ap()})});
rb&&(rb.onclick=()=>{for(const k in st)delete st[k];F(CA("filter-group",rt),g=>{const ch=CA("filter-val",g);T(ch,ch[0],AP)});ap()});
});
const pd=C("pdp");
if(pd){
const bp=+E(pd,"base-price")||118,pe=C("pdp-price",pd),ab=C("pdp-add",pd),lv=C("pdp-live",pd),ps={w:"200g",m:1,g:"整豆",o:"once"};
const sp2=()=>{const p=Math.round(bp*ps.m*(ps.o==="sub"?.85:1));pe&&(pe.textContent="¥"+p);ab&&(A(ab,P+"price",p),A(ab,P+"weight",ps.w),A(ab,P+"grind",ps.g));lv&&(lv.textContent=`${ps.w} · ${ps.g} · ${ps.o==="sub"?"订阅85折":"单次"} · ¥${p}`)};
F(CA("opt-group",pd),g=>{const k=E(g,"opt-group"),bs=CA("opt-val",g);F(bs,b=>b.onclick=()=>{T(bs,b,AP);const v=E(b,"opt-val");k==="weight"?(ps.w=v,ps.m=+E(b,"wmul")||1):k==="grind"?ps.g=v:ps.o=v;sp2()})});sp2();
}
const sw=C("sub-wizard");
if(sw){
const ss={t:"花果明亮单品",f:"每 2 周配送",b:2},sp3=C("sub-price",sw),sm3=C("sub-summary",sw),sb3=C("sub-add",sw);
const sy3=()=>{const tot=Math.round((ss.t.includes("单品")?118:98)*ss.b*(ss.b>=3?.8:.85));sp3&&(sp3.textContent="¥"+tot);sm3&&(sm3.textContent=`${ss.t} · ${ss.f} · 每次 ${ss.b} 袋（免\u2060邮）`);sb3&&(A(sb3,P+"name","订阅："+ss.t),A(sb3,P+"weight",ss.b+"袋/"+ss.f),A(sb3,P+"grind","整豆"),A(sb3,P+"price",tot))};
F(CA("sub-group",sw),g=>{const k=E(g,"sub-group"),bs=CA("sub-val",g);F(bs,b=>b.onclick=()=>{T(bs,b,AP);const v=E(b,"sub-val");k==="bags"?ss.b=+v||1:k==="taste"?ss.t=v:ss.f=v;sy3()})});sy3();
}
const co=C("cart-open"),cd=C("cart-drawer"),cb=C("cart-backdrop"),cc=C("cart-close"),cl=C("cart-list"),ce2=C("cart-empty"),cf=C("cart-foot"),cs2=C("cart-subtotal"),cn=C("cart-count"),ts=C("toast");let tm2=0;
const lb=()=>{try{return JSON.parse(localStorage.getItem(K)||"[]")}catch{return[]}},sv=a=>{try{localStorage.setItem(K,JSON.stringify(a))}catch{}},
tt=m=>ts&&(ts.textContent=m,ts.hidden=false,clearTimeout(tm2),tm2=setTimeout(()=>ts.hidden=true,2200)),
rb2=()=>{const b=lb();let q=0,s=0;F(b,i=>{q+=i.qty;s+=i.price*i.qty});cn&&(cn.textContent=q);if(!cl)return;cl.innerHTML="";if(!b.length){ce2&&(ce2.hidden=false);cf&&(cf.hidden=true);return}ce2&&(ce2.hidden=true);cf&&(cf.hidden=false);cs2&&(cs2.textContent="¥"+s);F(b,(i,x)=>{const r=D.createElement("div");r.className="cf-cart-item";r.innerHTML=`<div class="cf-cart-item-info"><strong></strong><p></p><span>¥${i.price}</span></div><div class="cf-cart-qty"><button type="button" data-d="-1">−</button><span>${i.qty}</span><button type="button" data-d="1">+</button><button type="button" class="cf-cart-del" data-del="1">移除</button></div>`;Q("strong",r).textContent=i.name;Q("p",r).textContent=i.weight+" · "+i.grind;F(QA("[data-d]",r),bt=>bt.onclick=()=>{const b2=lb();b2[x].qty+=+G(bt,"data-d");b2[x].qty<=0&&b2.splice(x,1);sv(b2);rb2()});Q("[data-del]",r).onclick=()=>{const b2=lb();b2.splice(x,1);sv(b2);rb2()};cl.appendChild(r)})},
so=o=>cd&&cb&&(cd.hidden=!o,cb.hidden=!o,L(cd,"is-open",o),A(co,AE,o+""),o&&cc&&cc.focus());
co&&(co.onclick=()=>{rb2();so(true)});cc&&(cc.onclick=()=>{so(false);co&&co.focus()});cb&&(cb.onclick=()=>so(false));
O(D,"keydown",e=>e.key==="Escape"&&cd&&!cd.hidden&&(so(false),co&&co.focus()));
F(CA("add"),b=>b.onclick=()=>{const it={name:E(b,"name")||"咖啡豆",weight:E(b,"weight")||"200g",grind:E(b,"grind")||"整豆",price:+E(b,"price")||100,qty:1},bg=lb(),f=bg.find(x=>x.name===it.name&&x.weight===it.weight&&x.grind===it.grind);f?f.qty++:bg.push(it);sv(bg);rb2();tt("已加入清单："+it.name);so(true)});rb2();
const fm=C("form");
if(fm){
const ms=Q('textarea[name="message"]',fm),sj=Q('input[name="subject"]',fm),nt=C("form-status",fm),ic=CA("intent");
F(ic,c=>c.onclick=()=>{T(ic,c,AP);sj&&(sj.value=E(c,"intent"))});
const bg2=lb();if(bg2.length&&ms&&!ms.value.trim()){ms.value="【已选选购清单】\n"+bg2.map(i=>`- ${i.name}｜${i.weight}｜${i.grind} × ${i.qty}（¥${i.price*i.qty}）`).join("\n");sj&&!sj.value&&(sj.value="选购清单咨询")}
fm.onsubmit=e=>{e.preventDefault();nt&&(nt.hidden=false,nt.textContent="演示表单已收到，咖啡顾问将尽快响应。")};
}
}catch{}})();