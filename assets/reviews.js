(function(){
  document.addEventListener('click',function(e){
    var b=e.target.closest('.rv-prev,.rv-next');
    if(!b)return;
    var s=b.closest('.rv-slider'),t=s&&s.querySelector('.rv-track');
    if(!t)return;
    t.scrollBy({left:(b.classList.contains('rv-next')?1:-1)*Math.max(280,t.clientWidth*0.8),behavior:'smooth'});
  });
})();
