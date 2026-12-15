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
      lb.addEventListener('click',function(){lb.remove();});
      document.body.appendChild(lb);
    }
  });
  document.addEventListener('contextmenu',function(e){if(e.target.closest('.rv-img,.rv-lb'))e.preventDefault();});
  document.addEventListener('dragstart',function(e){if(e.target.closest('.rv-img'))e.preventDefault();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var l=document.querySelector('.rv-lb');if(l)l.remove();}});
  document.querySelectorAll('.rv-slider').forEach(function(s){
    var t=s.querySelector('.rv-track');if(!t||s.closest('.rv-grid'))return;
    var visible=true,hover=false;
    if('IntersectionObserver' in window)new IntersectionObserver(function(en){visible=en[0].isIntersecting;}).observe(s);
    s.addEventListener('mouseenter',function(){hover=true;});
    s.addEventListener('mouseleave',function(){hover=false;});
    ['touchstart','pointerdown','focusin','wheel'].forEach(function(ev){s.addEventListener(ev,function(){s._pause=Date.now()+9000;},{passive:true});});
    setInterval(function(){
      if(!visible||hover||document.hidden||Date.now()<(s._pause||0))return;
      step(t,1);
    },reduce?5000:3200);
  });
})();
