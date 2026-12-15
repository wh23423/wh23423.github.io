
(function(){
  var root=document.documentElement,body=document.body,hero=document.querySelector('.hero.stage'),progress=document.querySelector('.site-scroll-progress');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  var level=body.getAttribute('data-motion-level')||'balanced',scheduled=false,heroTop=hero?hero.offsetTop:0,heroHeight=hero?hero.offsetHeight:1;
  var connection=navigator.connection||{},limited=!!connection.saveData||(navigator.deviceMemory&&navigator.deviceMemory<4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<4);
  if(limited)level='subtle';body.setAttribute('data-motion-level',level);body.setAttribute('data-motion-quality',limited?'reduced':'full');
  body.setAttribute('data-motion-engine','choreography-v2');
  function pauseVideo(){document.querySelectorAll('video[autoplay]').forEach(function(video){video.pause();video.removeAttribute('autoplay');});}
  function update(){scheduled=false;var y=window.scrollY,total=root.scrollHeight-window.innerHeight;if(progress)progress.style.transform='scaleX('+(total>0?Math.min(1,Math.max(0,y/total)):0)+')';if(!hero||reduce.matches||level==='subtle'||!fine.matches)return;var fraction=Math.min(1,Math.max(0,(y-heroTop)/heroHeight)),amount=level==='immersive'?150:90;hero.style.setProperty('--media-shift',(fraction*amount)+'px');hero.style.setProperty('--copy-shift',(fraction*-amount*.45)+'px');hero.style.setProperty('--sculpture-shift',(fraction*-65)+'px');hero.style.setProperty('--scan-progress',(15+fraction*70)+'%');hero.style.setProperty('--headline-scale',String(1-fraction*.07));}
  function schedule(){if(!scheduled){scheduled=true;window.requestAnimationFrame(update);}}
  function resize(){heroTop=hero?hero.offsetTop:0;heroHeight=hero?hero.offsetHeight:1;schedule();}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',resize,{passive:true});update();
  // Long knowledge chapters reveal their facts individually, so a very tall
  // section never fades or blurs the entire document as one compositing layer.
  var targets=document.querySelectorAll('main > section:not(.hero):not(.industry-knowledge):not(.brand-journey),main > h2,main > .grid,.site-footer,.service-card,.case-card,.knowledge-heading,.knowledge-fact');
  targets.forEach(function(node){node.setAttribute('data-reveal','');if(node.matches('.service-card,.case-card')){var siblings=Array.from(node.parentElement.children);node.style.setProperty('--reveal-delay',(siblings.indexOf(node)%3*90)+'ms');}});
  function preference(){if(reduce.matches){root.classList.remove('motion-ready');pauseVideo();targets.forEach(function(node){node.classList.add('is-visible');});}else root.classList.add('motion-ready');schedule();}
  preference();if(reduce.addEventListener)reduce.addEventListener('change',preference);
  var videos=document.querySelectorAll('video[data-site-video]'),zh=(root.lang||'').toLowerCase().indexOf('zh')===0;
  function setVideo(video,play){var button=video.parentElement.querySelector('[data-video-toggle]');if(play){if(!video.src){video.src=video.getAttribute('data-src')||'';video.load();}var promise=video.play();if(promise&&promise.catch)promise.catch(function(){video.classList.remove('is-playing');if(button)button.setAttribute('aria-pressed','false');});}else video.pause();}
  function automaticVideo(video){var rect=video.parentElement.getBoundingClientRect(),visible=rect.bottom>0&&rect.top<window.innerHeight;setVideo(video,visible&&!document.hidden&&!reduce.matches&&!limited&&fine.matches&&level!=='subtle'&&video.getAttribute('data-user-paused')!=='true');}
  videos.forEach(function(video){var button=video.parentElement.querySelector('[data-video-toggle]');video.addEventListener('play',function(){video.classList.add('is-playing');if(button){button.textContent=zh?'暂停动态视觉':'Pause motion';button.setAttribute('aria-pressed','true');}});video.addEventListener('pause',function(){video.classList.remove('is-playing');if(button){button.textContent=zh?'播放动态视觉':'Play motion';button.setAttribute('aria-pressed','false');}});video.addEventListener('error',function(){video.classList.remove('is-playing');if(button){button.disabled=true;button.textContent=zh?'显示静态封面':'Static poster';}});if(button)button.addEventListener('click',function(){var play=video.paused;video.setAttribute('data-user-paused',play?'false':'true');setVideo(video,play);});if('IntersectionObserver'in window)new IntersectionObserver(function(){automaticVideo(video);},{threshold:.05}).observe(video.parentElement);});
  document.addEventListener('visibilitychange',function(){videos.forEach(automaticVideo);});if(reduce.addEventListener)reduce.addEventListener('change',function(){videos.forEach(automaticVideo);});
  if('IntersectionObserver' in window){var reveal=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');reveal.unobserve(entry.target);}});},{threshold:.06,rootMargin:'0px 0px -4% 0px'});targets.forEach(function(node){reveal.observe(node);});var active=new IntersectionObserver(function(entries){entries.forEach(function(entry){entry.target.classList.toggle('motion-paused',!entry.isIntersecting);});});document.querySelectorAll('.native-visual,.industry-art,.aurora-sculpture,.stage-inset,.cta-band').forEach(function(node){active.observe(node);});}else targets.forEach(function(node){node.classList.add('is-visible');});
  if('ResizeObserver' in window&&hero)new ResizeObserver(resize).observe(hero);
  if(fine.matches){document.querySelectorAll('[data-tilt]').forEach(function(node){node.addEventListener('pointermove',function(event){if(reduce.matches||level==='subtle')return;var rect=node.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5,strength=level==='immersive'?7:4;node.style.setProperty('--tilt-x',(-y*strength)+'deg');node.style.setProperty('--tilt-y',(x*strength)+'deg');node.style.setProperty('--glow-x',((x+.5)*100)+'%');node.style.setProperty('--glow-y',((y+.5)*100)+'%');});node.addEventListener('pointerleave',function(){node.style.setProperty('--tilt-x','0deg');node.style.setProperty('--tilt-y','0deg');});});
    document.querySelectorAll('.btn').forEach(function(node){node.addEventListener('pointermove',function(event){if(reduce.matches||level==='subtle')return;var rect=node.getBoundingClientRect();node.style.setProperty('--magnet-x',((event.clientX-rect.left-rect.width/2)*.12)+'px');node.style.setProperty('--magnet-y',((event.clientY-rect.top-rect.height/2)*.16)+'px');});node.addEventListener('pointerleave',function(){node.style.setProperty('--magnet-x','0px');node.style.setProperty('--magnet-y','0px');});});
    if(hero)hero.addEventListener('pointermove',function(event){if(reduce.matches||level!=='immersive')return;var rect=hero.getBoundingClientRect();hero.style.setProperty('--pointer-x',(((event.clientX-rect.left)/rect.width-.5)*12)+'px');});
  }
})();


(function(){
  var hero=document.querySelector('.hero.stage'),body=document.body;
  if(!hero||body.getAttribute('data-motion-level')!=='immersive')return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),fine=window.matchMedia('(hover: hover) and (pointer: fine)'),connection=navigator.connection||{};
  var capable=fine.matches&&window.innerWidth>760&&!connection.saveData&&!(navigator.deviceMemory&&navigator.deviceMemory<4)&&!(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<4);
  var canvas=hero.querySelector('[data-brand-particles]'),ctx=null;try{ctx=canvas&&capable?canvas.getContext('2d'):null;}catch(error){}
  var frame=0,previous=0,visible=true,width=1,height=1,points=[],pointer={x:-1000,y:-1000},dpr=1;
  var accent=getComputedStyle(body).getPropertyValue('--accent').trim()||'#6e95ff';
  function resize(){var rect=hero.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);if(!ctx)return;dpr=Math.min(1.5,window.devicePixelRatio||1);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:Math.min(44,Math.max(16,Math.round(width/32)))},function(_,i){return{x:((i*137.51)%997)/997*width,y:((i*73.37)%541)/541*height,vx:Math.sin(i+1)*.24,vy:Math.cos(i+2)*.22,r:i%4===0?2.1:1.1};});}
  function allowed(){return capable&&!reduce.matches&&!document.hidden&&visible;}
  function draw(time){frame=0;if(!allowed()||!ctx)return;if(time-previous>32){var delta=Math.min(2,(time-previous)/33||1);previous=time;ctx.clearRect(0,0,width,height);ctx.fillStyle=accent;ctx.strokeStyle=accent;for(var i=0;i<points.length;i++){var p=points[i];p.x=(p.x+p.vx*delta+width)%width;p.y=(p.y+p.vy*delta+height)%height;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();for(var j=i+1;j<points.length;j++){var q=points[j],distance=Math.hypot(p.x-q.x,p.y-q.y);if(distance<145){ctx.globalAlpha=(1-distance/145)*.16;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}var near=Math.hypot(p.x-pointer.x,p.y-pointer.y);if(near<180){ctx.globalAlpha=(1-near/180)*.35;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}}ctx.globalAlpha=1;}frame=window.requestAnimationFrame(draw);}
  function sync(){if(frame){window.cancelAnimationFrame(frame);frame=0;}previous=0;if(allowed()&&ctx)frame=window.requestAnimationFrame(draw);else if(ctx&&reduce.matches)ctx.clearRect(0,0,width,height);}
  var moveFrame=0;
  if(capable)hero.addEventListener('pointermove',function(event){if(reduce.matches)return;var rect=hero.getBoundingClientRect();pointer.x=event.clientX-rect.left;pointer.y=event.clientY-rect.top;if(!moveFrame)moveFrame=window.requestAnimationFrame(function(){moveFrame=0;hero.style.setProperty('--scene-x',(pointer.x/width*100)+'%');hero.style.setProperty('--scene-y',(pointer.y/height*100)+'%');});},{passive:true});
  hero.addEventListener('pointerleave',function(){pointer.x=-1000;pointer.y=-1000;});
  if('IntersectionObserver'in window)new IntersectionObserver(function(entries){entries.forEach(function(entry){visible=entry.isIntersecting;});sync();},{rootMargin:'60px'}).observe(hero);
  document.addEventListener('visibilitychange',sync);if(reduce.addEventListener)reduce.addEventListener('change',sync);
  window.addEventListener('pagehide',function(){visible=false;sync();});window.addEventListener('pageshow',function(){visible=true;sync();});
  window.addEventListener('resize',function(){resize();sync();},{passive:true});resize();sync();
})();


(function () {
  var body = document.body;
  var journey = document.querySelector('[data-brand-journey]');
  if (!journey || body.getAttribute('data-motion-level') !== 'immersive') return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktop = window.matchMedia('(min-width:1000px) and (hover:hover) and (pointer:fine)');
  var beats = journey.querySelectorAll('[data-journey-beat]');
  var label = journey.querySelector('.journey-bottomline>span');
  var count = beats.length;
  var active = true;
  var frame = 0;
  if (!count) return;

  function clamp(value) {
    return Math.min(1, Math.max(0, value));
  }

  function setLinkAvailability(beat, visible) {
    beat.querySelectorAll('a').forEach(function (link) {
      if (visible) link.removeAttribute('tabindex');
      else link.setAttribute('tabindex', '-1');
    });
  }

  function render() {
    frame = 0;
    if (!active || document.hidden || !desktop.matches || reduced.matches) return;
    var rect = journey.getBoundingClientRect();
    var travel = Math.max(1, journey.offsetHeight - window.innerHeight);
    var progress = clamp(-rect.top / travel);
    var chapterSpan = .7 / count;
    var fade = Math.min(.08, chapterSpan / 3);
    journey.style.setProperty('--journey-progress', progress.toFixed(4));
    journey.style.setProperty('--journey-intro', clamp(progress / .28).toFixed(4));
    journey.style.setProperty('--journey-expand', clamp((progress - .06) / .32).toFixed(4));
    var current = Math.min(count - 1, Math.floor(Math.max(0, progress - .22) / chapterSpan));
    beats.forEach(function (beat, index) {
      var start = .22 + index * chapterSpan;
      var entering = clamp((progress - start) / fade);
      var leaving = index === count - 1 ? 1 : 1 - clamp((progress - start - chapterSpan + fade) / fade);
      var opacity = entering * leaving;
      beat.style.setProperty('--beat-opacity', opacity.toFixed(4));
      beat.style.setProperty('--beat-shift', ((1 - opacity) * 55) + 'px');
      beat.style.pointerEvents = opacity > .15 ? 'auto' : 'none';
      setLinkAvailability(beat, opacity > .15);
    });
    if (label) {
      label.innerHTML = String(current + 1).padStart(2, '0') + ' <b>/</b> ' + String(count).padStart(2, '0');
    }
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(render);
  }

  function preference() {
    var header = document.querySelector('.site-header');
    var position = header ? getComputedStyle(header).position : '';
    var headerHeight = (position === 'sticky' || position === 'fixed') ? header.getBoundingClientRect().height : 0;
    var enabled = desktop.matches && !reduced.matches;
    journey.style.setProperty('--journey-header', headerHeight + 'px');
    body.classList.toggle('experience-ready', enabled);
    if (!enabled) {
      beats.forEach(function (beat) {
        beat.style.pointerEvents = '';
        setLinkAvailability(beat, true);
      });
    }
    schedule();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', preference, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  if (reduced.addEventListener) reduced.addEventListener('change', preference);
  if (desktop.addEventListener) desktop.addEventListener('change', preference);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      active = entries[0].isIntersecting;
      if (active) schedule();
    }, { rootMargin: '100px' }).observe(journey);
  }
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(journey);
  preference();
})();


(function(){
 var host=document.querySelector('.aurora-sculpture'),body=document.body;
 if(!host||body.getAttribute('data-motion-level')!=='immersive')return;
 var reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),fine=window.matchMedia('(hover:hover) and (pointer:fine)'),connection=navigator.connection||{};
 if(reduce.matches||!fine.matches||window.innerWidth<1000||connection.saveData||(navigator.deviceMemory&&navigator.deviceMemory<4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<4))return;
 var canvas=document.createElement('canvas');canvas.className='brand-spatial-canvas';canvas.setAttribute('aria-hidden','true');host.appendChild(canvas);
 var gl;try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false});}catch(error){}if(!gl){canvas.remove();return;}
 var vertex='attribute vec3 aPosition;attribute vec3 aNormal;uniform float uTime;uniform vec2 uPointer;uniform float uAspect;varying vec3 vNormal;varying vec3 vPosition;void main(){float a=uTime*.16+uPointer.x*.22,b=-.32+sin(uTime*.18)*.16+uPointer.y*.16;mat3 ry=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));mat3 rx=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));mat3 r=rx*ry;vec3 p=r*aPosition;vNormal=r*aNormal;vPosition=p;float z=4.7-p.z;gl_Position=vec4(p.x*3.7/uAspect,p.y*3.7,p.z*.15,z);}';
 var fragment='precision mediump float;uniform vec3 uAccent;uniform vec3 uSecondary;varying vec3 vNormal;varying vec3 vPosition;void main(){vec3 n=normalize(vNormal),eye=normalize(vec3(0.,0.,4.7)-vPosition),ref=reflect(-eye,n);float diffuse=max(dot(n,normalize(vec3(-.6,.9,1.3))),0.);float fres=pow(1.-max(dot(n,eye),0.),2.8);float band=pow(max(0.,sin(ref.y*6.+ref.x*2.)),12.);float rim=pow(max(0.,dot(ref,normalize(vec3(-.4,.6,1.)))),36.);vec3 base=mix(uSecondary*.5,uAccent*.7,clamp(n.y*.6+.4,0.,1.));vec3 color=base*(.18+diffuse*.72)+vec3(.8,.92,1.)*band*.86+vec3(1.)*rim*1.4+mix(uAccent,uSecondary,ref.x*.5+.5)*fres*.8;gl_FragColor=vec4(color,1.);}';
 function shader(type,source){var s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('shader');return s;}
 var program;try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('program');}catch(error){canvas.remove();return;}
 gl.useProgram(program);var vertices=[],normals=[],indices=[],segments=144,sides=20;
 function center(t){var r=1.05+.34*Math.cos(3*t);return[r*Math.cos(2*t),r*Math.sin(2*t)*.8,.43*Math.sin(3*t)];}
 function norm(v){var m=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/m,v[1]/m,v[2]/m];}
 function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
 for(var i=0;i<=segments;i++){var t=i/segments*Math.PI*2,c=center(t),c2=center(t+.001),tangent=norm([c2[0]-c[0],c2[1]-c[1],c2[2]-c[2]]),normal=norm(cross(tangent,[0,0,1])),binormal=norm(cross(tangent,normal));for(var j=0;j<=sides;j++){var angle=j/sides*Math.PI*2,n=[normal[0]*Math.cos(angle)+binormal[0]*Math.sin(angle),normal[1]*Math.cos(angle)+binormal[1]*Math.sin(angle),normal[2]*Math.cos(angle)+binormal[2]*Math.sin(angle)];vertices.push(c[0]+n[0]*.19,c[1]+n[1]*.19,c[2]+n[2]*.19);normals.push(n[0],n[1],n[2]);if(i<segments&&j<sides){var k=i*(sides+1)+j;indices.push(k,k+sides+1,k+1,k+1,k+sides+1,k+sides+2);}}}
 function attribute(name,data){var buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);var location=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,3,gl.FLOAT,false,0,0);}
 attribute('aPosition',vertices);attribute('aNormal',normals);var indexBuffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);var timeUniform=gl.getUniformLocation(program,'uTime'),pointerUniform=gl.getUniformLocation(program,'uPointer'),aspectUniform=gl.getUniformLocation(program,'uAspect');
 function color(name,fallback){var value=getComputedStyle(body).getPropertyValue(name).trim();if(!/^#[a-f0-9]{6}$/i.test(value))value=fallback;return[parseInt(value.slice(1,3),16)/255,parseInt(value.slice(3,5),16)/255,parseInt(value.slice(5,7),16)/255];}
 gl.uniform3fv(gl.getUniformLocation(program,'uAccent'),color('--accent','#a6ffcb'));gl.uniform3fv(gl.getUniformLocation(program,'uSecondary'),color('--accent2','#8674ff'));
 var frame=0,previous=0,visible=true,lost=false,pointer={x:0,y:0},smooth={x:0,y:0},clock=0;
 function resize(){if(window.innerWidth<1000||reduce.matches){host.removeAttribute('data-spatial-ready');return;}var rect=host.getBoundingClientRect(),dpr=Math.min(1.5,window.devicePixelRatio||1);canvas.width=Math.min(1500,Math.round(rect.width*1.16*dpr));canvas.height=Math.max(1,Math.round(canvas.width*rect.height/Math.max(1,rect.width)));gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(aspectUniform,canvas.width/canvas.height);}
 function allowed(){return visible&&!lost&&!document.hidden&&!reduce.matches&&window.innerWidth>=1000;}
 function draw(now){frame=0;if(!allowed())return;if(now-previous>=32){clock+=Math.min(.06,(now-previous)/1000||.033);previous=now;smooth.x+=(pointer.x-smooth.x)*.07;smooth.y+=(pointer.y-smooth.y)*.07;gl.uniform1f(timeUniform,clock);gl.uniform2f(pointerUniform,smooth.x,smooth.y);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);host.setAttribute('data-spatial-ready','true');}frame=window.requestAnimationFrame(draw);}
 function sync(){if(frame)window.cancelAnimationFrame(frame);frame=0;previous=performance.now();if(allowed())frame=window.requestAnimationFrame(draw);}
 var hero=host.closest('.hero');hero.addEventListener('pointermove',function(event){var r=hero.getBoundingClientRect();pointer.x=(event.clientX-r.left)/r.width*2-1;pointer.y=(event.clientY-r.top)/r.height*2-1;},{passive:true});hero.addEventListener('pointerleave',function(){pointer.x=0;pointer.y=0;});
 canvas.addEventListener('webglcontextlost',function(event){event.preventDefault();lost=true;host.removeAttribute('data-spatial-ready');sync();});
 document.addEventListener('visibilitychange',sync);window.addEventListener('resize',function(){resize();sync();},{passive:true});window.addEventListener('pagehide',function(){visible=false;sync();});window.addEventListener('pageshow',function(){visible=true;sync();});if(reduce.addEventListener)reduce.addEventListener('change',sync);
 if('IntersectionObserver'in window)new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;sync();}).observe(host);resize();sync();
})();

(function(){
  if(!document.body||!document.body.classList.contains("site-visual-boutique"))return;
  var zh=(document.documentElement.lang||"").toLowerCase().indexOf("zh")===0;
  var key="aeorank:inquiry:"+location.origin;

  function readList(){
    try{var raw=localStorage.getItem(key);var arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr:[]}catch(_){return[]}
  }
  function saveList(arr){
    try{localStorage.setItem(key,JSON.stringify(arr))}catch(_){}
  }
  function totalCount(arr){
    var n=0;for(var i=0;i<arr.length;i++)n+=Math.max(1,Number(arr[i].qty)||1);return n;
  }
  function syncBadges(){
    var arr=readList();var n=totalCount(arr);
    document.querySelectorAll("[data-inquiry-count]").forEach(function(el){el.textContent=String(n)});
    document.querySelectorAll("[data-inquiry-add]").forEach(function(btn){
      var name=btn.getAttribute("data-name")||"";
      var has=arr.some(function(it){return it.name===name});
      btn.setAttribute("aria-pressed",has?"true":"false");
      if(has)btn.textContent=zh?"已加入 ✓":"Added ✓";
      else btn.textContent=btn.getAttribute("data-label")||(zh?"加入询价单":"Add to inquiry");
    });
  }
  function announce(msg){
    var live=document.getElementById("bq-live");
    if(live)live.textContent=msg;
  }

  /* Header scroll state is handled by template-motion.ts ([data-tm-header].is-scrolled) */

  /* Mobile menu drawer */
  var menuBtn=document.querySelector("[data-bq-menu-toggle]");
  var drawer=document.getElementById("bq-mobile-drawer");
  if(menuBtn&&drawer){
    function setDrawer(open){
      drawer.hidden=!open;
      menuBtn.setAttribute("aria-expanded",open?"true":"false");
      document.body.style.overflow=open?"hidden":"";
      if(open){var first=drawer.querySelector("a");if(first)first.focus()}
    }
    menuBtn.addEventListener("click",function(){setDrawer(drawer.hidden)});
    drawer.addEventListener("click",function(e){if(e.target&&e.target.tagName==="A")setDrawer(false)});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!drawer.hidden){setDrawer(false);menuBtn.focus()}});
  }

  /* Language dropdown close on Esc / outside click */
  document.querySelectorAll("details.bq-lang").forEach(function(det){
    document.addEventListener("click",function(e){if(det.open&&!det.contains(e.target))det.open=false});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&det.open){det.open=false;var s=det.querySelector("summary");if(s)s.focus()}});
  });

  /* Inquiry add buttons */
  document.addEventListener("click",function(e){
    var btn=e.target&&e.target.closest?e.target.closest("[data-inquiry-add]"):null;
    if(!btn)return;
    e.preventDefault();
    var name=btn.getAttribute("data-name")||"";
    var href=btn.getAttribute("data-href")||"products.html";
    if(!name)return;
    var arr=readList();
    var found=arr.find(function(it){return it.name===name});
    if(found)found.qty=(Number(found.qty)||1)+1;
    else arr.push({name:name,href:href,qty:1});
    saveList(arr);syncBadges();
    announce((zh?"已加入询价单：":"Added to inquiry list: ")+name);
  });

  /* Collections filter, color, sort + URL sync */
  var catalog=document.querySelector("[data-bq-catalog]");
  if(catalog){
    var cards=Array.prototype.slice.call(catalog.querySelectorAll("[data-bq-product]"));
    var catBtns=Array.prototype.slice.call(document.querySelectorAll("[data-bq-cat]"));
    var colorBtns=Array.prototype.slice.call(document.querySelectorAll("[data-bq-color]"));
    var sortSel=document.querySelector("[data-bq-sort]");
    var emptyEl=document.querySelector("[data-bq-catalog-empty]");
    var params=new URLSearchParams(location.search);
    var state={
      cat:params.get("category")||"all",
      color:params.get("color")||"all",
      sort:params.get("sort")||"featured",
      onlyNew:params.get("filter")==="new"||location.hash==="#new"
    };
    if(sortSel&&state.sort)sortSel.value=state.sort;
    function applyCatalog(){
      catBtns.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-bq-cat")===state.cat?"true":"false")});
      colorBtns.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-bq-color")===state.color?"true":"false")});
      var visible=[];
      cards.forEach(function(card){
        var c=card.getAttribute("data-cat")||"all";
        var col=card.getAttribute("data-color")||"all";
        var isNew=card.getAttribute("data-badge")==="new";
        var ok=(state.cat==="all"||c===state.cat)&&(state.color==="all"||col===state.color)&&(!state.onlyNew||isNew);
        card.hidden=!ok;
        if(ok)visible.push(card);
      });
      visible.sort(function(a,b){
        var pa=Number(a.getAttribute("data-price-num"))||0;
        var pb=Number(b.getAttribute("data-price-num"))||0;
        var ia=Number(a.getAttribute("data-index"))||0;
        var ib=Number(b.getAttribute("data-index"))||0;
        if(state.sort==="price-asc")return pa-pb;
        if(state.sort==="price-desc")return pb-pa;
        if(state.sort==="newest")return (b.getAttribute("data-badge")==="new"?1:0)-(a.getAttribute("data-badge")==="new"?1:0)||ia-ib;
        return ia-ib;
      });
      visible.forEach(function(card){catalog.appendChild(card)});
      if(window.__tmReplay)window.__tmReplay(visible);
      if(emptyEl)emptyEl.hidden=visible.length>0;
      try{
        var q=new URLSearchParams();
        if(state.cat!=="all")q.set("category",state.cat);
        if(state.color!=="all")q.set("color",state.color);
        if(state.sort!=="featured")q.set("sort",state.sort);
        if(state.onlyNew)q.set("filter","new");
        var qs=q.toString();
        history.replaceState(null,"",qs?("?"+qs):location.pathname);
      }catch(_){}
    }
    catBtns.forEach(function(b){b.addEventListener("click",function(){state.cat=b.getAttribute("data-bq-cat")||"all";state.onlyNew=false;applyCatalog()})});
    colorBtns.forEach(function(b){b.addEventListener("click",function(){state.color=b.getAttribute("data-bq-color")||"all";applyCatalog()})});
    if(sortSel)sortSel.addEventListener("change",function(){state.sort=sortSel.value;applyCatalog()});
    applyCatalog();
  }

  /* News category filter */
  var newsGrid=document.querySelector("[data-bq-news-list]");
  if(newsGrid){
    var nBtns=Array.prototype.slice.call(document.querySelectorAll("[data-bq-news-cat]"));
    var nCards=Array.prototype.slice.call(newsGrid.querySelectorAll("[data-bq-news-item]"));
    nBtns.forEach(function(btn){
      btn.addEventListener("click",function(){
        var cat=btn.getAttribute("data-bq-news-cat")||"all";
        nBtns.forEach(function(b){b.setAttribute("aria-pressed",b===btn?"true":"false")});
        var shown=[];
        nCards.forEach(function(card){var hide=cat!=="all"&&card.getAttribute("data-news-cat")!==cat;card.hidden=hide;if(!hide)shown.push(card)});
        if(window.__tmReplay)window.__tmReplay(shown);
      });
    });
  }

  /* Search page */
  var searchList=document.querySelector("[data-search-index]");
  if(searchList){
    var sInput=document.querySelector('input[type="search"][name="q"]');
    var sItems=Array.prototype.slice.call(searchList.querySelectorAll("li[data-search-text]"));
    var sEmpty=document.querySelector("[data-search-empty]");
    var sCount=document.querySelector("[data-search-count]");
    function runSearch(term){
      var q=(term||"").trim().toLowerCase();
      var shown=0;
      sItems.forEach(function(li){
        var hay=(li.getAttribute("data-search-text")||"").toLowerCase();
        var ok=!q||hay.indexOf(q)!==-1;
        li.hidden=!ok;
        if(ok)shown++;
      });
      if(sEmpty)sEmpty.hidden=shown>0;
      if(sCount)sCount.textContent=zh?("共匹配 "+shown+" 条结果"):(shown+" results");
    }
    var initQ=new URLSearchParams(location.search).get("q")||"";
    if(sInput){
      sInput.value=initQ;
      sInput.addEventListener("input",function(){runSearch(sInput.value)});
    }
    runSearch(initQ);
  }

  /* Inquiry list page */
  var inqPage=document.querySelector("[data-inquiry-page]");
  if(inqPage){
    var listEl=inqPage.querySelector("[data-inquiry-items]");
    var emptyInq=inqPage.querySelector("[data-inquiry-empty]");
    var clearBtn=inqPage.querySelector("[data-inquiry-clear]");
    var form=inqPage.querySelector("form[data-contact-form]");
    function renderInq(){
      var arr=readList();
      if(!listEl)return;
      listEl.innerHTML="";
      if(emptyInq)emptyInq.hidden=arr.length>0;
      if(clearBtn)clearBtn.hidden=arr.length===0;
      arr.forEach(function(it,idx){
        var li=document.createElement("li");
        li.className="bq-inquiry-row";
        var a=document.createElement("a");
        a.href=it.href||"products.html";a.textContent=it.name;
        var ctrl=document.createElement("div");ctrl.className="bq-qty-controls";
        var dec=document.createElement("button");dec.type="button";dec.textContent="-";dec.setAttribute("aria-label",zh?"减少数量":"Decrease");
        var qty=document.createElement("span");qty.textContent=String(Math.max(1,Number(it.qty)||1));
        var inc=document.createElement("button");inc.type="button";inc.textContent="+";inc.setAttribute("aria-label",zh?"增加数量":"Increase");
        var rm=document.createElement("button");rm.type="button";rm.textContent="×";rm.setAttribute("aria-label",zh?"移除":"Remove");
        dec.onclick=function(){if(it.qty>1){it.qty--;saveList(arr)}else{arr.splice(idx,1);saveList(arr)}renderInq();syncBadges()};
        inc.onclick=function(){it.qty=(Number(it.qty)||1)+1;saveList(arr);renderInq();syncBadges()};
        rm.onclick=function(){arr.splice(idx,1);saveList(arr);renderInq();syncBadges()};
        ctrl.append(dec,qty,inc,rm);li.append(a,ctrl);listEl.appendChild(li);
      });
    }
    if(clearBtn)clearBtn.addEventListener("click",function(){saveList([]);renderInq();syncBadges()});
    if(form){
      var sp=form.querySelector('input[name="sourcePage"]');
      if(sp)sp.value="inquiry-list";
      form.addEventListener("submit",function(){
        var arr=readList();
        if(!arr.length)return;
        var ta=form.querySelector('textarea[name="message"]');
        if(!ta)return;
        var summary=arr.map(function(it){return "- "+it.name+" x"+(Number(it.qty)||1)}).join("\n");
        var prefix=zh?"【询价单产品】\n":"[Inquiry Items]\n";
        if(ta.value.indexOf(prefix)===-1)ta.value=prefix+summary+(ta.value?"\n\n"+ta.value:"");
      },true);
    }
    renderInq();
  }

  /* Copy link button on news detail */
  document.addEventListener("click",function(e){
    var cp=e.target&&e.target.closest?e.target.closest("[data-bq-copy-link]"):null;
    if(!cp)return;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(location.href).then(function(){
        cp.textContent=zh?"已复制链接":"Link copied";
      }).catch(function(){});
    }
  });

  syncBadges();
})();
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