(function(){
  function money(n){return 'Rs. '+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');}
  document.querySelectorAll('.bs-sem').forEach(function(sem){
    var rate=+sem.dataset.rate,base=+sem.dataset.base,lab=+sem.dataset.lab||0,req=+sem.dataset.req,reqpr=+sem.dataset.reqpr;
    function q(s){return sem.querySelector(s);}
    function update(){
      var cr=req,pr=reqpr;
      sem.querySelectorAll('.bs-opt:checked').forEach(function(c){cr+=+c.dataset.cr;pr+=+c.dataset.pr;});
      q('.f-cr').textContent=cr;q('.f-crt').textContent=cr;
      q('.f-tui').textContent=money(cr*rate);
      q('.f-tot').textContent=money(cr*rate+base);
      var row=q('.f-labr');
      if(row){row.hidden=pr<=0;q('.f-pr').textContent=pr;q('.f-lab').textContent=money(pr*lab);}
    }
    sem.addEventListener('change',function(e){if(e.target.classList.contains('bs-opt'))update();});
    update();
  });
})();
document.addEventListener("click",function(e){if(e.defaultPrevented)return;var a=e.target.closest("#scheme-bs a[data-open]");if(!a)return;if(typeof openCodeModal==="function"){e.preventDefault();openCodeModal(a.getAttribute("data-open"));}});
