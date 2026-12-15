(function(){
  function load(e){var u=e.getAttribute('data-src');if(u&&!e.style.backgroundImage){e.style.backgroundImage='url('+u+')';}}
  var imgs=document.querySelectorAll('.rv-img[data-src]');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){load(x.target);io.unobserve(x.target);}});},{rootMargin:'0px 900px 600px 900px'});
    imgs.forEach(function(e){io.observe(e);});
  }else{imgs.forEach(load);}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var B=reduce?'auto':'smooth';
  function step(t,dir){
    var c=t.querySelector('.rv-card');if(!c)return;
    var w=c.getBoundingClientRect().width+16;
    var max=t.scrollWidth-t.clientWidth;
    if(dir>0&&t.scrollLeft>=max-4)t.scrollTo({left:0,behavior:B});
    else if(dir<0&&t.scrollLeft<=4)t.scrollTo({left:max,behavior:B});
    else t.scrollBy({left:dir*w,behavior:B});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('.rv-prev,.rv-next');
    if(b){var s=b.closest('.rv-slider'),t=s&&s.querySelector('.rv-track');if(t){step(t,b.classList.contains('rv-next')?1:-1);s._pause=Date.now()+9000;}return;}
    var im=e.target.closest('.rv-img');
    if(im&&!im.closest('.rv-lb')){
      var lb=document.createElement('div');lb.className='rv-lb';
      var c=im.cloneNode(false);c.style.aspectRatio=im.style.aspectRatio;c.style.backgroundImage='url('+im.getAttribute('data-src')+')';lb.appendChild(c);
      lb.addEventListener('click',function(){lb.remove();document.body.classList.remove('rv-lbopen');});
      document.body.appendChild(lb);document.body.classList.add('rv-lbopen');
    }
  });
  document.addEventListener('contextmenu',function(e){if(e.target.closest('.rv-img,.rv-lb'))e.preventDefault();});
  document.addEventListener('dragstart',function(e){if(e.target.closest('.rv-img'))e.preventDefault();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var l=document.querySelector('.rv-lb');if(l){l.remove();document.body.classList.remove('rv-lbopen');}}});
  var GAP=16;
  function build(s){
    var t=s.querySelector('.rv-track');if(!t||s.closest('.rv-grid')||s._built)return;
    s._built=true;
    var cards=[].slice.call(t.querySelectorAll('.rv-card'));
    if(cards.length<5){s.classList.add('rv-static');return;}
    s.classList.add('rv-marquee');
    var w=cards[0].getBoundingClientRect().width||215;
    var setW=cards.length*(w+GAP);
    var k=Math.max(1,Math.ceil(1800/setW));
    var frag=document.createDocumentFragment();
    for(var g=0;g<(k*2)-1;g++){cards.forEach(function(c){var n=c.cloneNode(true);n.setAttribute('aria-hidden','true');n.querySelectorAll('[role=img]').forEach(function(x){x.removeAttribute('role');x.removeAttribute('aria-label');});frag.appendChild(n);});}
    t.appendChild(frag);
    t.removeAttribute('tabindex');
    var dist=k*setW;
    t.style.setProperty('--rv-dist',dist+'px');
    t.style.setProperty('--rv-dur',Math.round(dist/(window.innerWidth<600?38:48))+'s');
    if('IntersectionObserver' in window){
      var io2=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){load(x.target);io2.unobserve(x.target);}});},{rootMargin:'0px 700px 400px 700px'});
      t.querySelectorAll('.rv-img[data-src]').forEach(function(e){io2.observe(e);});
    }else{t.querySelectorAll('.rv-img[data-src]').forEach(load);}
  }
  function init(){document.querySelectorAll('.rv-slider').forEach(build);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
