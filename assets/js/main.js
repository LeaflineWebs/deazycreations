/* =====================================================================
   Deazy Creations — site script
   EDIT HERE:
   - GALLERY: add a print by adding a line. Put photos in assets/img/.
       {srcs:['assets/img/a.webp','assets/img/b.webp'], title:'...', cats:['models-minis'], caption:'...', type:'mine'}
       type: 'mine' (our prints) or 'customer' (customers' prints)
       cats: any of custom-parts, prototypes, gifts-decor, models-minis, cosplay-props, small-batches
       2+ photos flip every 3 seconds.
   - COLORS: PLA colors page. status 'now' or 'soon'.
   - FORM_EMAIL: where form submissions go (via formsubmit.co).
   ===================================================================== */
var FORM_EMAIL = 'deazycreations@gmail.com';

var GALLERY = [
  {srcs:['assets/img/shark-3-front.webp','assets/img/shark-1-on-bed.webp','assets/img/shark-2-side.webp','assets/img/shark-4-parts.webp'],
   title:'Articulated shark', cats:['models-minis'], caption:'A flexible, wiggly shark printed in white PLA, with moving joints along its body.', type:'mine'},
  {srcs:['assets/img/claw-3-in-hand.webp','assets/img/claw-1-on-bed.webp','assets/img/claw-2-side.webp'],
   title:'Curved claw with finger loop', cats:['models-minis'], caption:'A smooth curved claw with a finger hole, printed in white PLA.', type:'mine'}
];

var COLORS = [
  {name:'White', hex:'#f4f2ee', status:'now'}
  /* add more, e.g. {name:'Galaxy Black', hex:'#1b1b1f', status:'soon'} */
];

var CATS = {
  'custom-parts':['Custom parts','Replacement brackets, clips and knobs, printed to fit.'],
  'prototypes':['Prototypes','Test models so you can check the fit and feel of a product idea.'],
  'gifts-decor':['Gifts & décor','Personalized signs, keychains, planters and desk pieces.'],
  'models-minis':['Models & minis','Tabletop miniatures, display models and collectibles in fine detail.'],
  'cosplay-props':['Cosplay & props','Large builds printed in sections, ready to sand and paint.'],
  'small-batches':['Small batches','Repeat orders of the same part, printed to the same spec each time.']
};

(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(i){return document.getElementById(i)}
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}

$('yr').textContent=new Date().getFullYear();

/* ---------- nav: solid on scroll + mobile menu ---------- */
var nav=$('nav'),menu=$('menubtn');
function onScroll(){nav.classList.toggle('solid',window.scrollY>24)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open?'true':'false');
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  document.body.style.overflow=open?'hidden':'';
}
menu.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
$('navlinks').addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
window.addEventListener('resize',function(){if(window.innerWidth>900)setMenu(false)});

/* ---------- hero: photo plate crossfade ---------- */
(function(){
  var plate=$('heroplate');if(!plate)return;
  var imgs=plate.querySelectorAll('img'),cap=$('platecap'),names=['Articulated shark','Curved claw','Articulated shark, side'],i=0;
  if(reduce||imgs.length<2)return;
  setInterval(function(){
    if(document.hidden)return;
    imgs[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on');cap.textContent=names[i];
  },4200);
})();

/* ---------- hero: layer-by-layer build card ---------- */
(function(){
  var svg=$('vase');if(!svg)return;
  var cap=$('buildcap'),bar=$('buildbar'),N=44,H=7,base=388;
  function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
  var SH=[
    ['Vase',function(t){return 70+52*Math.sin(t*Math.PI*.95+.25)-34*t+14*Math.sin(t*14)}],
    ['Chess pawn',function(t){var b=t<.6?18+46*Math.exp(-t*8):0,c=(t>.5&&t<.58)?34:0,h=t>.58?32*Math.sqrt(Math.max(0,1-Math.pow((t-.8)/.22,2))):0;return Math.max(b,c,h,10)}],
    ['Lighthouse',function(t,i){var w=66-36*t+(i%9<2?5:0);if(t>.88)w=Math.max(w,50);if(t>.94)w=22;return w}],
    ['Bottle',function(t){var w=46-30*sm(.55,.72,t);if(t>.95)w=24;return w}],
    ['Bowl',function(t){return 22+56*Math.sqrt(t)}],
    ['Pen cup',function(t){return 80-8*t+(t<.06?8:0)}]
  ];
  var A='#f5f2ec',B='#cfc8bb',HOT='#ff5a1f';
  var floor=document.createElementNS(NS,'rect');
  floor.setAttribute('x',20);floor.setAttribute('y',base+2);floor.setAttribute('width',260);floor.setAttribute('height',6);floor.setAttribute('rx',3);floor.setAttribute('fill','#3a3448');
  svg.appendChild(floor);
  var noz=document.createElementNS(NS,'path');noz.setAttribute('d','M-14 0h28l-8 16h-12z');noz.setAttribute('fill',HOT);svg.appendChild(noz);
  var layers=[],k=0;
  function build(){
    layers.forEach(function(r){r.remove()});layers=[];
    var f=SH[k][1];
    for(var i=0;i<N;i++){
      var w=f(i/(N-1),i),r=document.createElementNS(NS,'rect');
      r.setAttribute('x',150-w/2);r.setAttribute('y',base-(i+1)*H+1);r.setAttribute('width',w);r.setAttribute('height',H-1.5);r.setAttribute('rx',2);
      r.setAttribute('fill',i%2?A:B);r.style.opacity=reduce?1:0;
      svg.insertBefore(r,noz);layers.push(r);
    }
    cap.textContent='Now printing: '+SH[k][0];
  }
  function run(){
    build();
    if(reduce){noz.style.display='none';bar.style.width='100%';return}
    noz.style.opacity=1;var i=0;
    (function step(){
      if(i>=N){layers[N-1].setAttribute('fill',HOT);noz.style.opacity=0;cap.textContent='Done: '+SH[k][0];setTimeout(flip,1600);return}
      var r=layers[i];r.style.opacity=1;
      if(i>0)layers[i-1].setAttribute('fill',(i-1)%2?A:B);
      r.setAttribute('fill',HOT);
      noz.setAttribute('transform','translate('+(+r.getAttribute('x')+(+r.getAttribute('width'))/2)+','+(base-(i+1)*H-18)+')');
      bar.style.width=((i+1)/N*100)+'%';
      i++;setTimeout(step,70);
    })();
  }
  function flip(){
    svg.style.transform='rotateY(90deg)';
    setTimeout(function(){k=(k+1)%SH.length;bar.style.width='0';run();svg.style.transform='none'},400);
  }
  run();
})();

/* ---------- process: printer scenes that rotate ---------- */
(function(){
  var fig=$('rig'),first=$('printer');if(!fig||!first)return;
  var capR=$('rigcap'),dots=el('div','dots');
  function mk(inner){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 400 290');s.setAttribute('class','scene');s.setAttribute('aria-hidden','true');s.innerHTML=inner;fig.appendChild(s);return s}
  var D='5.5s',INK='#e9e4da';
  var d2='M122 62H278',xx=278;
  for(var yy=76;yy<=272;yy+=14){d2+='V'+yy+(xx===278?'H122':'H278');xx=xx===278?122:278}
  var S2='<rect x="100" y="42" width="200" height="236" class="pg"/>'
    +'<path d="'+d2+'" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-width="5" stroke="'+INK+'"><animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;.9;1" dur="'+D+'" repeatCount="indefinite"/></path>'
    +'<circle r="8" class="pr"><animateMotion dur="'+D+'" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.9;1" path="'+d2+'"/></circle>';
  var d3='M200 150';
  for(var th=.2;th<=37.7;th+=.12){var rr=4+th*2.2;d3+='L'+(200+rr*Math.cos(th)).toFixed(1)+' '+(150+rr*Math.sin(th)).toFixed(1)}
  var S3='<circle cx="200" cy="150" r="112" class="pg"/>'
    +'<path d="'+d3+'" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-width="4" stroke="'+INK+'"><animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;.9;1" dur="'+D+'" repeatCount="indefinite"/></path>'
    +'<circle r="8" class="pr"><animateMotion dur="'+D+'" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.9;1" path="'+d3+'"/></circle>';
  var S4='<polygon points="200,282 320,222 200,162 80,222" class="pg"/>';
  for(var j=0;j<16;j++){
    var y0=222-6*j,a0=(j*.04+.02).toFixed(3),a1=(j*.04+.021).toFixed(3),top=j===15;
    S4+='<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;'+a0+';'+a1+';.92;1" dur="'+D+'" repeatCount="indefinite"/>'
      +'<polygon points="130,'+y0+' 200,'+(y0+35)+' 200,'+(y0+41)+' 130,'+(y0+6)+'" fill="#bdb5a6"/>'
      +'<polygon points="270,'+y0+' 200,'+(y0+35)+' 200,'+(y0+41)+' 270,'+(y0+6)+'" fill="#958d7f"/>'
      +'<polygon points="200,'+(y0-35)+' 270,'+y0+' 200,'+(y0+35)+' 130,'+y0+'" fill="'+(top?'#ff5a1f':'#efeae1')+'"/></g>';
  }
  var S5='<rect x="60" y="258" width="300" height="16" class="pa"/><rect x="190" y="250" width="110" height="8" class="pg"/>'
    +'<rect x="320" y="30" width="12" height="228" class="pa"/>'
    +'<circle cx="95" cy="100" r="52" class="pk"/><circle cx="95" cy="100" r="22" class="ps"/>'
    +'<g><animateTransform attributeName="transform" type="rotate" from="0 95 100" to="360 95 100" dur="4s" repeatCount="indefinite"/><rect x="91" y="52" width="8" height="96" class="pg"/><rect x="47" y="96" width="96" height="8" class="pg"/></g>'
    +'<line x1="140" y1="70" x2="245" y2="200" stroke-width="3" stroke="#ff5a1f"><animate attributeName="y2" values="200;60;60" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/></line>'
    +'<rect x="227" y="250" width="36" height="0" fill="url(#lyl)"><animate attributeName="y" values="250;110;110" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/><animate attributeName="height" values="0;140;140" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/></rect>'
    +'<g><animateTransform attributeName="transform" type="translate" values="0 166;0 26;0 26" keyTimes="0;.85;1" dur="'+D+'" repeatCount="indefinite"/><rect x="225" y="46" width="107" height="10" class="pa"/><rect x="225" y="34" width="40" height="30" class="pk"/><path d="M237 64h16l-4 20h-8z" class="pr"/></g>';
  var scenes=[first,mk(S2),mk(S3),mk(S4),mk(S5)],names=['Gantry printer','Infill pass','Spiral vase','Layer by layer','Filament feed'],cur=0,hold=0;
  fig.appendChild(dots);
  function show(i){
    cur=i;
    scenes.forEach(function(sv,j){
      sv.classList.toggle('on',j===i);
      if(j===i&&sv.setCurrentTime){try{sv.setCurrentTime(reduce?4.7:0);if(reduce)sv.pauseAnimations()}catch(e){}}
    });
    Array.prototype.forEach.call(dots.children,function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
    capR.textContent=names[i];
  }
  names.forEach(function(n,i){
    var b=el('button');b.type='button';b.setAttribute('aria-label','Show '+n);
    b.onclick=function(){show(i);hold=Date.now()+12000};dots.appendChild(b);
  });
  show(0);
  if(!reduce)setInterval(function(){if(!document.hidden&&Date.now()>hold)show((cur+1)%scenes.length)},5600);
})();

/* ---------- ticker ---------- */
(function(){
  var h=$('half'),t=$('track');if(!h||reduce)return;
  function build(){
    t.querySelectorAll('.half.copy').forEach(function(n){n.remove()});
    var w=h.getBoundingClientRect().width;if(!w)return;
    var n=Math.ceil(window.innerWidth/w)+1;
    for(var i=0;i<n;i++){
      var c=h.cloneNode(true);c.removeAttribute('id');c.classList.add('copy');c.setAttribute('aria-hidden','true');
      c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1});t.appendChild(c);
    }
    t.style.setProperty('--d',w+'px');t.style.setProperty('--dur',(w/60)+'s');
  }
  build();
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,150)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(build);
})();

/* ---------- gallery ---------- */
function flip(ph,to){
  ph.querySelectorAll('img').forEach(function(x,n){x.classList.toggle('on',n===to)});
  ph.querySelectorAll('.dots button').forEach(function(x,n){x.classList.toggle('on',n===to)});
  var c=ph.querySelector('.count');if(c)c.textContent=(to+1)+' / '+ph.querySelectorAll('img').length;
  ph._i=to;
}
if(!reduce)setInterval(function(){
  if(document.hidden)return;
  document.querySelectorAll('.ph.multi').forEach(function(ph){
    if(!ph.offsetParent||ph.matches(':hover'))return;
    flip(ph,((ph._i||0)+1)%ph.querySelectorAll('img').length);
  });
},3000);
function photo(d){
  var ph=el('div','ph'),srcs=d.srcs&&d.srcs.length?d.srcs:[d.src];
  srcs.forEach(function(u,n){
    var img=el('img');img.src=u;img.alt=(d.title||'3D print')+(srcs.length>1?' (photo '+(n+1)+' of '+srcs.length+')':'');
    img.loading='lazy';img.decoding='async';img.width=960;img.height=1280;if(n===0)img.className='on';ph.appendChild(img);
  });
  if(srcs.length>1){
    ph.classList.add('multi');
    ph.appendChild(el('span','count','1 / '+srcs.length));
    var dots=el('div','dots');
    srcs.forEach(function(u,n){var b=el('button');b.type='button';b.setAttribute('aria-label','Show photo '+(n+1));if(n===0)b.className='on';b.onclick=function(){flip(ph,n)};dots.appendChild(b)});
    ph.appendChild(dots);
  }
  return ph;
}
function card(d,withTag){
  var it=el('article','item');it.appendChild(photo(d));
  var tx=el('div','txt');
  if(withTag)tx.appendChild(el('span','tag'+(d.type==='customer'?' tag-cust':''),d.type==='customer'?'Customer print':'Our print'));
  tx.appendChild(el('h3',null,d.title||'Untitled print'));
  if(d.caption)tx.appendChild(el('p',null,d.caption));
  it.appendChild(tx);return it;
}
(function(){
  var gal=$('gal'),fb=$('gfilter'),cur='all';
  var EMPTY={all:['Photos coming soon','Prints and gifts will appear here.'],mine:['Our prints','Photos of prints made by Deazy Creations are coming soon.'],customer:['Customers\' prints','Got a print from us? Email us a photo and we\'ll feature it here.']};
  function render(){
    gal.textContent='';
    var list=GALLERY.filter(function(d){return cur==='all'||d.type===cur});
    if(!list.length){
      var e=EMPTY[cur],it=el('div','item'),ph=el('div','ph');ph.appendChild(el('span','ph-empty','Photo coming soon'));
      var tx=el('div','txt');tx.appendChild(el('h3',null,e[0]));tx.appendChild(el('p',null,e[1]));
      it.appendChild(ph);it.appendChild(tx);gal.appendChild(it);return;
    }
    list.forEach(function(d){gal.appendChild(card(d,true))});
  }
  fb.addEventListener('click',function(e){
    var b=e.target.closest('button[data-f]');if(!b)return;
    cur=b.getAttribute('data-f');
    fb.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});
    render();
  });
  render();
  var rec=$('recent');GALLERY.slice(0,3).forEach(function(d){rec.appendChild(card(d,false))});
})();

/* ---------- category page ---------- */
window.deazyShowCat=function(slug){
  $('cat-title').textContent=CATS[slug][0];$('cat-desc').textContent=CATS[slug][1];
  var g=$('cgal');g.textContent='';
  var list=GALLERY.filter(function(d){return d.cats&&d.cats.indexOf(slug)>-1});
  list.forEach(function(d){g.appendChild(card(d,false))});
  $('cempty').style.display=list.length?'none':'';
};

/* ---------- PLA colors ---------- */
(function(){
  function tab(k){['now','soon'].forEach(function(x){var on=x===k;$('t-'+x).setAttribute('aria-selected',on?'true':'false');$('p-'+x).hidden=!on})}
  $('t-now').onclick=function(){tab('now')};$('t-soon').onclick=function(){tab('soon')};
  ['now','soon'].forEach(function(k){
    var box=$('sw-'+k),list=COLORS.filter(function(c){return c.status===k});
    $('e-'+k).style.display=list.length?'none':'';
    $('c-'+k).textContent=list.length?'('+list.length+')':'';
    list.forEach(function(c){
      var s=el('div','sw'),chip=el('div','chip');
      chip.style.backgroundColor=/^#[0-9a-f]{6}$/i.test(c.hex||'')?c.hex:'#cccccc';
      s.appendChild(chip);s.appendChild(el('div','nm',c.name));box.appendChild(s);
    });
  });
})();

/* ---------- forms (FormSubmit → email) ---------- */
function dzSend(subject,text,email,ok,fail){
  var d={_subject:subject,_template:'table',_captcha:'false',message:text};
  if(email)d.email=email;
  fetch('https://formsubmit.co/ajax/'+FORM_EMAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
    .then(function(r){return r.json()}).then(function(j){if(j&&(j.success===true||j.success==='true'))ok();else fail()}).catch(fail);
}
function wire(form,msgEl,subject,validate,okText){
  form.addEventListener('submit',function(e){
    e.preventDefault();
    msgEl.className='form-msg';
    var r=validate(form);
    if(r.error){msgEl.textContent=r.error;msgEl.classList.add('err');return}
    var sb=form.querySelector('button[type=submit]');sb.disabled=true;msgEl.textContent='Sending…';
    dzSend(subject,r.lines.join('\n'),r.email||'',function(){
      msgEl.textContent=okText;msgEl.classList.add('ok');form.reset();sb.disabled=false;
    },function(){
      msgEl.textContent='Sorry, that did not send. Please email '+FORM_EMAIL+' directly.';msgEl.classList.add('err');sb.disabled=false;
    });
  });
}
wire($('qf'),$('sent'),'Deazy Creations quote request',function(f){
  if(!f.name.value.trim()||!/\S+@\S+\.\S+/.test(f.email.value)||!f.msg.value.trim())return{error:'Please add your name, a valid email and a short description.'};
  return{email:f.email.value.trim(),lines:['Name: '+f.name.value.trim(),'Email: '+f.email.value.trim(),'Material: '+f.mat.value,'Quantity: '+f.qty.value,'','What to print:',f.msg.value.trim()]};
},'Thank you! Your quote request was sent. We will email you back soon.');
wire($('fbf'),$('fbmsg'),'Deazy Creations feedback',function(f){
  var q=f.querySelector('input[name=q]:checked'),s=f.querySelector('input[name=s]:checked');
  if(!q||!s)return{error:'Please choose a print quality rating and a shipping option.'};
  var L=['Print quality: '+q.value+' out of 5','Shipping: '+s.value];
  if(f.item.value.trim())L.push('Order: '+f.item.value.trim());
  if(f.msg.value.trim())L.push('','Comments:',f.msg.value.trim());
  if(f.name.value.trim())L.push('','From: '+f.name.value.trim());
  return{lines:L};
},'Thank you! Your feedback was sent.');
wire($('rcf'),$('rcmsg'),'Deazy Creations recommendation',function(f){
  var t=f.querySelector('input[name=t]:checked');
  if(!t||!f.msg.value.trim())return{error:'Please choose what it is about and write your recommendation.'};
  var L=['About: '+t.value,'','Recommendation:',f.msg.value.trim()];
  if(f.name.value.trim())L.push('','From: '+f.name.value.trim());
  if(f.email.value.trim())L.push('Reply to: '+f.email.value.trim());
  return{email:f.email.value.trim(),lines:L};
},'Thank you! Your recommendation was sent.');
(function(){
  function tab(k){['rate','rec'].forEach(function(x){var on=x===k;$('ft-'+x).setAttribute('aria-selected',on?'true':'false');$('fp-'+x).hidden=!on})}
  $('ft-rate').onclick=function(){tab('rate')};$('ft-rec').onclick=function(){tab('rec')};
})();

/* ---------- scroll reveal ---------- */
var io=null;
if(!reduce&&'IntersectionObserver' in window){
  io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
}
function reveal(scope){
  if(!io)return;
  scope.querySelectorAll('.sec-head,.cat,.mat,.steps li,.rig,.quote-copy,.form-card,.item,.lnk,.sw,.cta-band,.empty').forEach(function(n){
    if(n.classList.contains('in'))return;
    n.classList.add('rv');
    n.style.setProperty('--d',(Array.prototype.indexOf.call(n.parentNode.children,n)%6)*70+'ms');
    io.observe(n);
  });
}

/* ---------- hash router ---------- */
var views=['home','prints','ideas','feedback','pla'],anchors=['make','materials','process','quote'];
function want(){
  var h=location.hash.slice(1)||'home';
  if(views.indexOf(h)>-1)return h;
  if(h.indexOf('cat-')===0&&CATS[h.slice(4)])return 'cat';
  return 'home';
}
function route(){
  var h=location.hash.slice(1)||'home',v=want();
  if(v==='cat')window.deazyShowCat(h.slice(4));
  views.concat(['cat']).forEach(function(n){$('v-'+n).classList.toggle('on',n===v)});
  document.querySelectorAll('.nav-links a[data-v]').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-v')===(v==='cat'||v==='pla'?'home':v))});
  var t=anchors.indexOf(h)>-1?$(h):null,same=window.__pv===v;
  window.__pv=v;
  if(t)t.scrollIntoView({behavior:same&&!reduce?'smooth':'instant'});else window.scrollTo({top:0,behavior:'instant'});
  reveal($('v-'+v));
}
var tm=0;
window.addEventListener('hashchange',function(){
  var cur=document.querySelector('.view.on');
  if(reduce||!cur||want()===window.__pv){route();return}
  clearTimeout(tm);cur.classList.add('leaving');
  tm=setTimeout(function(){cur.classList.remove('leaving');route()},220);
});
route();
})();
