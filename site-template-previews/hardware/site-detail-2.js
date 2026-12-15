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
(function(){
if(!document.body||!document.body.classList.contains('site-visual-hardware'))return;
var d=document,zh=/^zh/i.test(d.documentElement.lang||'zh'),Q=function(s,r){return(r||d).querySelector(s)},QA=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var btn=Q('[data-hw-menu-toggle]'),dr=d.getElementById('hw-mobile-drawer');
if(btn&&dr){
  function setO(o){btn.setAttribute('aria-expanded',o?'true':'false');if(o){dr.removeAttribute('hidden');var f=Q('a,button',dr);if(f)f.focus()}else dr.setAttribute('hidden','')}
  btn.addEventListener('click',function(){setO(dr.hasAttribute('hidden'))});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dr.hasAttribute('hidden')){setO(false);btn.focus()}});
  dr.addEventListener('click',function(e){if(e.target&&e.target.closest('a'))setO(false)});
}
var pg=Q('[data-hw-product-grid]');
if(pg){
  var pc=QA('[data-hw-prod-cat]'),pk=QA('[data-hw-product-card]',pg),ps=Q('[data-hw-prod-sort]'),cat='all';
  function upP(su){
    var sh=[];
    pk.forEach(function(c){var ok=cat==='all'||c.getAttribute('data-hw-product-cat')===cat;c.hidden=!ok;if(ok)sh.push(c)});
    if(ps){var m=ps.value||'default';pk.slice().sort(function(a,b){if(m==='price-asc'||m==='price-desc'){var pa=parseFloat(a.getAttribute('data-hw-price')||'NaN'),pb=parseFloat(b.getAttribute('data-hw-price')||'NaN');if(!isFinite(pa)&&!isFinite(pb))return 0;if(!isFinite(pa))return 1;if(!isFinite(pb))return -1;return m==='price-asc'?pa-pb:pb-pa}return(+a.getAttribute('data-hw-order')||0)-(+b.getAttribute('data-hw-order')||0)}).forEach(function(el){pg.appendChild(el)})}
    pc.forEach(function(ch){var on=(ch.getAttribute('data-hw-prod-cat')||'all')===cat;ch.classList.toggle('is-active',on);ch.setAttribute('aria-pressed',on?'true':'false')});
    if(window.__tmReplay)window.__tmReplay(sh);
    if(su&&history.replaceState){try{var u=new URL(location.href);if(cat==='all')u.searchParams.delete('cat');else u.searchParams.set('cat',cat);history.replaceState(null,'',u.toString())}catch(_){}}
  }
  pc.forEach(function(ch){ch.addEventListener('click',function(){cat=ch.getAttribute('data-hw-prod-cat')||'all';upP(true)})});
  if(ps)ps.addEventListener('change',function(){upP(false)});
  try{var ic=new URLSearchParams(location.search).get('cat');if(ic){cat=ic;upP(false)}}catch(_){}
}
QA('[data-hw-filter-group]').forEach(function(g){
  var n=g.getAttribute('data-hw-filter-group'),cs=QA('[data-hw-filter-val]',g),its=QA('[data-hw-item="'+n+'"]');
  cs.forEach(function(ch){ch.addEventListener('click',function(){var v=ch.getAttribute('data-hw-filter-val')||'all',sh=[];cs.forEach(function(b){var on=b===ch;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',on?'true':'false')});its.forEach(function(it){var ok=v==='all'||it.getAttribute('data-hw-item-cat')===v;it.hidden=!ok;if(ok)sh.push(it)});if(window.__tmReplay)window.__tmReplay(sh)})});
});
var sr=Q('[data-hw-support]');
if(sr){
  var qi=Q('[data-hw-support-search]',sr),ts=QA('[data-hw-tab]',sr),pn=QA('[data-hw-panel]',sr),pr=QA('[data-hw-sup-prod]',sr),em=Q('[data-hw-support-empty]',sr);
  var ct=ts[0]?ts[0].getAttribute('data-hw-tab'):'all',cp='all';
  function sy(){
    var q=(qi?qi.value:'').trim().toLowerCase(),tot=0;
    ts.forEach(function(t){var on=t.getAttribute('data-hw-tab')===ct;t.classList.toggle('is-active',on);t.setAttribute('aria-selected',on?'true':'false')});
    pn.forEach(function(p){var pk2=p.getAttribute('data-hw-panel'),at=q||ct==='all'||pk2===ct;p.hidden=!at;if(!at)return;var ps2=0;QA('[data-hw-doc]',p).forEach(function(x){var dp=x.getAttribute('data-hw-doc-prod')||'',ok=(cp==='all'||!dp||dp===cp)&&(!q||(x.textContent||'').toLowerCase().indexOf(q)!==-1);x.hidden=!ok;if(ok){ps2++;tot++}});if(q&&ps2===0)p.hidden=true});
    if(em)em.hidden=tot>0;
  }
  ts.forEach(function(t){t.addEventListener('click',function(){ct=t.getAttribute('data-hw-tab')||'all';sy()})});
  pr.forEach(function(b){b.addEventListener('click',function(){cp=b.getAttribute('data-hw-sup-prod')||'all';pr.forEach(function(x){var on=x===b;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',on?'true':'false')});sy()})});
  if(qi)qi.addEventListener('input',sy);sy();
}
QA('form[data-hw-form]').forEach(function(fm){
  var st=Q('[data-hw-form-status]',fm),ep=fm.getAttribute('data-endpoint')||'',si=fm.getAttribute('data-site-id')||'',tk=fm.getAttribute('data-token')||'';
  fm.addEventListener('submit',function(e){
    e.preventDefault();var ok=true;
    QA('.hw-field',fm).forEach(function(f){var i=Q('input,select,textarea',f);if(!i)return;var v=(i.value||'').trim(),b=i.hasAttribute('required')&&!v;if(!b&&i.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))b=true;f.classList.toggle('is-invalid',b);if(b)ok=false});
    if(!ok){if(st)st.textContent=zh?'请完善标红的必填项。':'Please complete the highlighted fields.';return}
    var fd=new FormData(fm),pl={name:String(fd.get('name')||''),company:String(fd.get('company')||''),contact:String(fd.get('contact')||''),message:'['+String(fd.get('topic')||'咨询')+'] '+String(fd.get('message')||''),sourcePage:'contact',siteId:si,token:tk};
    if(!ep){if(st)st.textContent=zh?'表单校验通过（样板演示模式）。':'Form validated (demo mode).';return}
    fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(pl)}).then(function(r){if(st)st.textContent=r.ok?(zh?'已收到您的留言，我们将尽快回复。':'Message received.'):(zh?'提交失败，请稍后重试。':'Submission failed.');if(r.ok)fm.reset()}).catch(function(){if(st)st.textContent=zh?'网络异常，请稍后重试。':'Network error.'});
  });
});
})();