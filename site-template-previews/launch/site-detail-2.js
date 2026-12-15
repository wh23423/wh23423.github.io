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
var D=document,Q=function(s,r){return(r||D).querySelector(s)},QA=function(s,r){return[].slice.call((r||D).querySelectorAll(s))},
red=matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Mobile drawer menu
var mBtn=Q('[data-ln-menu-btn]'),mDrw=Q('[data-ln-drawer]');
if(mBtn&&mDrw){
  function setMenu(open){
    mBtn.setAttribute('aria-expanded',open?'true':'false');
    mDrw.hidden=!open;
    mDrw.classList.toggle('is-open',open);
  }
  mBtn.addEventListener('click',function(){setMenu(mDrw.hidden)});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mDrw.hidden){setMenu(false);mBtn.focus()}});
  QA('a',mDrw).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
}

// 2. Sticky product subnav coordination (data-tm-subnav)
var sub=Q('[data-tm-subnav]'),hdr=Q('[data-tm-header]');
if(sub){
  var sToggle=Q('[data-ln-subnav-toggle]',sub),sPanel=Q('[data-ln-subnav-panel]',sub);
  if(sToggle&&sPanel){
    sToggle.addEventListener('click',function(){
      var open=!sub.classList.contains('is-menu-open');
      sub.classList.toggle('is-menu-open',open);
      sToggle.setAttribute('aria-expanded',open?'true':'false');
    });
    QA('a',sPanel).forEach(function(a){a.addEventListener('click',function(){sub.classList.remove('is-menu-open');sToggle.setAttribute('aria-expanded','false')})});
    D.addEventListener('keydown',function(e){if(e.key==='Escape'&&sub.classList.contains('is-menu-open')){sub.classList.remove('is-menu-open');sToggle.setAttribute('aria-expanded','false');sToggle.focus()}});
  }
  var sTick=0;
  function syncSub(){
    sTick=0;
    var y=pageYOffset;
    sub.classList.toggle('is-stuck',y>40);
    if(hdr){
      var hidden=hdr.classList.contains('is-hidden');
      sub.classList.toggle('is-header-hidden',hidden);
    }
  }
  addEventListener('scroll',function(){if(!sTick){sTick=1;requestAnimationFrame(syncSub)}},{passive:true});
  syncSub();

  var sLinks=QA('[data-ln-subnav-link]',sub);
  if(sLinks.length&&'IntersectionObserver'in window){
    var targets=sLinks.map(function(a){var id=(a.getAttribute('href')||'').replace(/^#/,'');return id?D.getElementById(id):null}).filter(Boolean);
    if(targets.length){
      var sio=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting)return;
          var id='#'+e.target.id;
          sLinks.forEach(function(a){a.classList.toggle('is-active',a.getAttribute('href')===id)});
        });
      },{rootMargin:'-25% 0px -60% 0px',threshold:0.05});
      targets.forEach(function(t){sio.observe(t)});
    }
  }
}

// 3. Accessible horizontal highlight card rail (data-tm-hscroll)
QA('[data-tm-hscroll]').forEach(function(rail){
  var track=Q('[data-ln-hscroll-track]',rail),bar=Q('[data-ln-hscroll-bar]',rail),prev=Q('[data-ln-hscroll-prev]',rail),next=Q('[data-ln-hscroll-next]',rail),dots=QA('[data-ln-hscroll-dot]',rail);
  if(!track)return;
  var cards=QA('[data-ln-hscroll-card]',track);
  function cardStep(){return cards[0]?cards[0].getBoundingClientRect().width+20:360}
  function setBtnDisabled(btn,off){
    if(!btn)return;
    btn.setAttribute('aria-disabled',off?'true':'false');
    btn.classList.toggle('is-disabled',off);
  }
  function updateState(){
    var maxL=Math.max(0,track.scrollWidth-track.clientWidth-4);
    var fits=maxL<=4;
    if(bar)bar.hidden=fits;
    setBtnDisabled(prev,fits||track.scrollLeft<=4);
    setBtnDisabled(next,fits||track.scrollLeft>=maxL);
    if(dots.length){
      var idx=Math.max(0,Math.min(dots.length-1,Math.round(track.scrollLeft/Math.max(1,cardStep()))));
      dots.forEach(function(b,i){b.setAttribute('aria-current',i===idx?'true':'false');b.classList.toggle('is-active',i===idx)});
    }
  }
  function moveBy(dir){
    track.scrollBy({left:dir*cardStep(),behavior:red?'auto':'smooth'});
  }
  if(prev){
    prev.addEventListener('click',function(){if(prev.getAttribute('aria-disabled')==='true')return;moveBy(-1)});
    prev.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&prev.getAttribute('aria-disabled')==='true')e.preventDefault()});
  }
  if(next){
    next.addEventListener('click',function(){if(next.getAttribute('aria-disabled')==='true')return;moveBy(1)});
    next.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&next.getAttribute('aria-disabled')==='true')e.preventDefault()});
  }
  dots.forEach(function(b,i){b.addEventListener('click',function(){track.scrollTo({left:i*cardStep(),behavior:red?'auto':'smooth'})})});
  rail.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();moveBy(1)}
    else if(e.key==='ArrowLeft'){e.preventDefault();moveBy(-1)}
    else if(e.key==='Home'){e.preventDefault();track.scrollTo({left:0,behavior:red?'auto':'smooth'})}
    else if(e.key==='End'){e.preventDefault();track.scrollTo({left:track.scrollWidth,behavior:red?'auto':'smooth'})}
  });
  var hTick=0;
  track.addEventListener('scroll',function(){if(!hTick){hTick=1;requestAnimationFrame(function(){hTick=0;updateState()})}},{passive:true});
  addEventListener('resize',updateState,{passive:true});
  updateState();
});

// 4. Finish / colorway interactive switcher
QA('[data-ln-finish-group]').forEach(function(grp){
  var btns=QA('[data-ln-finish-btn]',grp),panels=QA('[data-ln-finish-panel]',grp),live=Q('[data-ln-finish-label]',grp);
  function pick(idx){
    btns.forEach(function(b,i){var on=i===idx;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',on?'true':'false')});
    panels.forEach(function(p,i){p.classList.toggle('is-active',i===idx)});
    if(live&&btns[idx])live.textContent=btns[idx].getAttribute('data-ln-finish-name')||'';
  }
  btns.forEach(function(b,i){
    b.addEventListener('click',function(){pick(i)});
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){e.preventDefault();var n=(i+1)%btns.length;btns[n].focus();pick(n)}
      else if(e.key==='ArrowLeft'){e.preventDefault();var p=(i-1+btns.length)%btns.length;btns[p].focus();pick(p)}
    });
  });
});

// 5. Compare page model selector
var cmpRoot=Q('[data-ln-compare]');
if(cmpRoot){
  var raw=cmpRoot.getAttribute('data-ln-compare-data');
  var models=[];
  try{models=JSON.parse(raw||'[]')}catch(_){}
  var byId={};models.forEach(function(m){byId[m.id]=m});
  QA('[data-ln-cmp-select]',cmpRoot).forEach(function(sel){
    var col=sel.getAttribute('data-ln-cmp-col');
    sel.addEventListener('change',function(){
      var m=byId[sel.value];if(!m)return;
      var img=Q('[data-ln-cmp-img="'+col+'"]',cmpRoot);
      if(img&&m.imageUrl){img.src=m.imageUrl;img.alt=m.name}
      var pr=Q('[data-ln-cmp-price="'+col+'"]',cmpRoot);
      if(pr)pr.textContent=m.price||'';
      QA('[data-ln-cmp-cell][data-ln-cmp-col="'+col+'"]',cmpRoot).forEach(function(cell){
        var key=cell.getAttribute('data-ln-cmp-key')||'';
        cell.textContent=(m.specs&&m.specs[key])||'—';
      });
    });
  });
}

// 6. Filter chips (accessories / stories)
QA('[data-ln-filter-root]').forEach(function(root){
  var chips=QA('[data-ln-filter-chip]',root),items=QA('[data-ln-filter-item]',root);
  chips.forEach(function(ch){
    ch.addEventListener('click',function(){
      var cat=ch.getAttribute('data-ln-filter-chip')||'all';
      chips.forEach(function(c){var on=c===ch;c.classList.toggle('is-active',on);c.setAttribute('aria-pressed',on?'true':'false')});
      var shown=[];
      items.forEach(function(it){
        var match=cat==='all'||it.getAttribute('data-ln-cat')===cat;
        it.hidden=!match;
        if(match)shown.push(it);
      });
      if(typeof window.__tmReplay==='function')window.__tmReplay(shown);
    });
  });
});

// 7. Support live keyword filter
var sInput=Q('[data-ln-support-search]');
if(sInput){
  var sItems=QA('[data-ln-support-item]');
  sInput.addEventListener('input',function(){
    var q=(sInput.value||'').trim().toLowerCase();
    sItems.forEach(function(el){
      var txt=(el.textContent||'').toLowerCase();
      el.hidden=Boolean(q&&txt.indexOf(q)===-1);
    });
  });
}

// 8. Consult model quick-select & form validation
var cForm=Q('[data-ln-consult-form]');
if(cForm){
  var subj=Q('[name="interest"]',cForm),msgEl=Q('[name="message"]',cForm),status=Q('[data-ln-form-status]',cForm);
  QA('[data-ln-pick-model]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var val=btn.getAttribute('data-ln-pick-model')||'';
      QA('[data-ln-pick-model]').forEach(function(b){b.classList.toggle('is-active',b===btn);b.setAttribute('aria-pressed',b===btn?'true':'false')});
      if(subj)subj.value=val;
    });
  });
  cForm.addEventListener('submit',function(e){
    e.preventDefault();
    var name=(Q('[name="name"]',cForm)||{}).value||'';
    var contact=(Q('[name="contact"]',cForm)||{}).value||'';
    if(!name.trim()||!contact.trim()){
      if(status){status.textContent=D.documentElement.lang.indexOf('zh')===0?'请填写姓名与联系方式。':'Please enter your name and contact info.';status.className='ln-form-status is-error'}
      return;
    }
    var payload={
      name:name.trim(),
      contact:contact.trim(),
      message:((subj&&subj.value?'[意向机型: '+subj.value+'] ':'')+(msgEl?msgEl.value.trim():'')).trim(),
      sourcePage:'consult'
    };
    if(status){status.textContent=D.documentElement.lang.indexOf('zh')===0?'正在提交预约...':'Submitting...';status.className='ln-form-status'}
    fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      .then(function(r){if(!r.ok)throw new Error('err');if(status){status.textContent=D.documentElement.lang.indexOf('zh')===0?'已收到您的预约咨询，顾问将尽快联系您。':'Inquiry received. Our specialist will contact you soon.';status.className='ln-form-status is-ok'}cForm.reset()})
      .catch(function(){if(status){status.textContent=D.documentElement.lang.indexOf('zh')===0?'当前为静态演示模式，表单校验已通过。':'Static preview mode: validation passed.';status.className='ln-form-status is-ok'}});
  });
}
}catch(_){}})();