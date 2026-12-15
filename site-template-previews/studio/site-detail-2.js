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
(function(){try{
var D=document,Q=function(s,r){return(r||D).querySelector(s)},QA=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
// 1. Mobile drawer
var mBtn=Q('.st-menu-toggle'),drawer=Q('#st-mobile-drawer');
if(mBtn&&drawer){
  function setOpen(v){mBtn.setAttribute('aria-expanded',String(v));drawer.hidden=!v;D.body.classList.toggle('st-drawer-open',v)}
  mBtn.addEventListener('click',function(){setOpen(drawer.hidden)});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden){setOpen(false);mBtn.focus()}});
  QA('a',drawer).forEach(function(a){a.addEventListener('click',function(){setOpen(false)})});
}
// 2. Work page: list/grid view switch + industry chip filter
var workGrid=Q('[data-st-work-list]');
if(workGrid){
  var vBtns=QA('[data-st-view]'),fBtns=QA('[data-st-filter]'),items=QA('[data-st-case-item]',workGrid),curCat='all';
  function applyWork(){
    var shown=[];
    items.forEach(function(el){
      var ok=curCat==='all'||el.getAttribute('data-st-cat')===curCat;
      el.hidden=!ok;if(ok)shown.push(el);
    });
    if(window.__tmReplay)window.__tmReplay(shown);
  }
  vBtns.forEach(function(b){
    b.addEventListener('click',function(){
      var mode=b.getAttribute('data-st-view')||'gallery';
      workGrid.setAttribute('data-view',mode);
      vBtns.forEach(function(x){var on=x===b;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',String(on))});
      applyWork();
    });
  });
  fBtns.forEach(function(b){
    b.addEventListener('click',function(){
      curCat=b.getAttribute('data-st-filter')||'all';
      fBtns.forEach(function(x){var on=x===b;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',String(on))});
      applyWork();
    });
  });
}
// 3. Ideas page: category chip filter
var ideaList=Q('[data-st-idea-list]');
if(ideaList){
  var iBtns=QA('[data-st-idea-filter]'),iCards=QA('[data-st-idea-item]',ideaList);
  iBtns.forEach(function(b){
    b.addEventListener('click',function(){
      var cat=b.getAttribute('data-st-idea-filter')||'all',shown=[];
      iBtns.forEach(function(x){var on=x===b;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',String(on))});
      iCards.forEach(function(c){var ok=cat==='all'||c.getAttribute('data-st-cat')===cat;c.hidden=!ok;if(ok)shown.push(c)});
      if(window.__tmReplay)window.__tmReplay(shown);
    });
  });
}
// 4. Contact form progressive validation + /api/inquiries submit
var form=Q('#st-contact-form');
if(form){
  var status=Q('[data-st-form-status]',form);
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=(Q('[name=name]',form)?.value||'').trim(),
        company=(Q('[name=company]',form)?.value||'').trim(),
        contact=(Q('[name=contact]',form)?.value||'').trim(),
        scope=(Q('[name=projectType]',form)?.value||'').trim(),
        msg=(Q('[name=message]',form)?.value||'').trim();
    var bad=[];
    QA('[required]',form).forEach(function(inp){var ok=!!inp.value.trim();inp.classList.toggle('is-invalid',!ok);if(!ok)bad.push(inp)});
    if(bad.length){bad[0].focus();if(status){status.textContent=form.getAttribute('data-err-required')||'请完整填写必填项。';status.className='st-form-status is-err'}return}
    var ep=form.getAttribute('data-endpoint')||'/api/inquiries',
        sid=form.getAttribute('data-site-id')||'',
        tok=form.getAttribute('data-token')||'';
    var fullMsg=(scope?'[项目类型: '+scope+'] ':'')+msg;
    if(status){status.textContent=form.getAttribute('data-msg-sending')||'正在提交...';status.className='st-form-status'}
    fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name,company:company,contact:contact,message:fullMsg,sourcePage:'contact',siteId:sid||undefined,token:tok||undefined})})
      .then(function(r){if(!r.ok)throw new Error(String(r.status));if(status){status.textContent=form.getAttribute('data-msg-ok')||'已收到您的项目需求，我们将在 1 个工作日内联系您。';status.className='st-form-status is-ok'}form.reset()})
      .catch(function(){if(status){status.textContent=form.getAttribute('data-msg-fail')||'当前为静态预览模式，请通过页面邮箱或电话直接联系我们。';status.className='st-form-status is-err'}});
  });
}
}catch(e){}})();