(function(){
  var D=null,CI=null;
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
  function fmt(iso){var d=new Date(iso+'T00:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
  function left(iso){var t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(iso+'T00:00:00')-t)/86400000)}
  function wa(code){return 'https://wa.me/923295209868?text='+encodeURIComponent('Hello Nibaha Haq, I need Midterm and Finalterm preparation notes for '+code+'.')}
  function banner(){
    var b=$('#ssBannerText');if(!b||!D)return;var a=D.admission,n=left(a.last_date),o=left(a.opens);
    var strong=document.createElement('strong'),txt;b.textContent='';
    if(o>0){strong.textContent=a.term+' admissions open on '+fmt(a.opens);b.appendChild(strong);return}
    if(n>0){strong.textContent=a.term+' admissions are open.';b.appendChild(strong);b.appendChild(document.createTextNode(' Last date to apply: '+fmt(a.last_date)+' ('+a.applies_to+').'));var c=document.createElement('span');c.className='ss-count';c.textContent=n+(n===1?' day left':' days left');b.appendChild(c)}
    else if(n===0){strong.textContent='Last day today.';b.appendChild(strong);b.appendChild(document.createTextNode(' '+a.term+' admission closes today ('+fmt(a.last_date)+') for '+a.applies_to+'.'))}
    else{strong.textContent=a.term+' admission date has passed.';b.appendChild(strong);b.appendChild(document.createTextNode(' The last date was '+fmt(a.last_date)+'. Check '+a.portal+' for merit-based or extended dates.'))}
  }
  function fill(){if(!D)return;$$('[data-d]').forEach(function(e){var v=D.admission[e.getAttribute('data-d')];if(v)e.textContent=fmt(v)})}
  function ymd(iso){return iso.replace(/-/g,'')}
  function nextDay(iso){var d=new Date(iso+'T00:00:00');d.setDate(d.getDate()+1);var m=('0'+(d.getMonth()+1)).slice(-2),dd=('0'+d.getDate()).slice(-2);return d.getFullYear()+m+dd}
  function ics(){
    if(!D)return;var a=D.admission,now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
    var ev=[[a.last_date,a.term+' admission: last date to apply','Apply on '+a.portal+' before the deadline ('+a.applies_to+'). Guide: https://lmshandling.com'+a.guide],[a.fee_deadline,a.term+' admission: Rs. '+a.processing_fee+' processing fee deadline','Pay the processing fee challan (for example on Easypaisa). Guide: https://lmshandling.com'+a.guide]];
    var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nibaha Haq//Admission//EN','CALSCALE:GREGORIAN'];
    ev.forEach(function(e,i){L.push('BEGIN:VEVENT','UID:nh-adm-'+i+'-'+ymd(e[0])+'@lmshandling.com','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+ymd(e[0]),'DTEND;VALUE=DATE:'+nextDay(e[0]),'SUMMARY:'+e[1],'DESCRIPTION:'+e[2].replace(/,/g,'\\,'),'BEGIN:VALARM','TRIGGER:-P2D','ACTION:DISPLAY','DESCRIPTION:Reminder: '+e[1],'END:VALARM','END:VEVENT')});
    L.push('END:VCALENDAR');var blob=new Blob([L.join('\r\n')],{type:'text/calendar;charset=utf-8'});var u=URL.createObjectURL(blob),x=document.createElement('a');x.href=u;x.download='vu-admission-deadlines.ics';document.body.appendChild(x);x.click();setTimeout(function(){URL.revokeObjectURL(u);x.remove()},500)}
  function finder(){
    var inp=$('#ssCode'),out=$('#ssResults');if(!inp||!out)return;
    function load(cb){if(CI)return cb();fetch('/assets/course-index.json?v=1').then(function(r){return r.json()}).then(function(j){CI=j;cb()}).catch(function(){})}
    function render(){
      var q=inp.value.trim().toLowerCase().replace(/\s+/g,'');out.textContent='';if(q.length<2)return;
      var hasD=/\d/.test(q);var m=CI.filter(function(e){return e.c.toLowerCase().indexOf(q)===0||(!hasD&&e.n.toLowerCase().replace(/\s+/g,'').indexOf(q)>-1)}).slice(0,6);
      if(!m.length){var p=document.createElement('p');p.className='ss-none';p.textContent='No match found. Message us on WhatsApp with your course code and we will check.';out.appendChild(p);return}
      m.forEach(function(e){var r=document.createElement('div');r.className='r';var b=document.createElement('b');b.textContent=e.c;var s=document.createElement('span');s.textContent=e.n;r.appendChild(b);r.appendChild(s);
        if(e.p){var g=document.createElement('a');g.href='/blog/'+e.p;g.textContent='Read guide';r.appendChild(g)}
        var w=document.createElement('a');w.href=wa(e.c);w.target='_blank';w.rel='noopener';w.textContent='Get notes on WhatsApp';r.appendChild(w);out.appendChild(r)})}
    inp.addEventListener('focus',function(){load(function(){})});
    inp.addEventListener('input',function(){load(render)});
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=out.querySelector('a');if(f){e.preventDefault();f.click()}}})}
  function calc(){
    var f=$('#ssCalc');if(!f)return;
    f.addEventListener('submit',function(e){e.preventDefault();
      var a=parseFloat(f.cg.value),b=parseFloat(f.ch.value),c=parseFloat(f.sg.value),d=parseFloat(f.sh.value),o=$('#ssCalcOut');
      if([a,b,c,d].some(isNaN)||a<0||a>4||c<0||c>4||b<0||d<=0){o.textContent='Please enter valid numbers: CGPA and GPA between 0 and 4, credit hours above 0.';return}
      var r=(a*b+c*d)/(b+d);o.textContent='Your new CGPA would be about '+r.toFixed(2)+' (estimate).'})}
  function install(){
    var btn=$('#ssInstall'),tip=$('#ssInstallTip'),dp=null;if(!btn)return;
    window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;btn.hidden=false});
    var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.navigator.standalone;
    if(ios){btn.hidden=false}
    btn.addEventListener('click',function(){if(dp){dp.prompt();dp=null;btn.hidden=true}else if(tip){tip.hidden=false}})}
  function checklist(){
    var boxes=$$('.ss-check input');if(!boxes.length)return;var K='nh-adm-checklist',s={};
    try{s=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
    boxes.forEach(function(b){var k=b.getAttribute('data-k');b.checked=!!s[k];b.addEventListener('change',function(){s[k]=b.checked;try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}})})}
  function dayText(n){return n<=0?'Today':n===1?'1 day left':n+' days left'}
  function heroChip(){
    if(!D)return;var c=$('#heroChip'),n=left(D.admission.last_date);
    if(c&&n>0){c.textContent=D.admission.term+' admission: '+n+(n===1?' day left':' days left');c.hidden=false}
    var c2=$('#heroChip2'),F=D.fall2026||{},best=null;
    [[F.midterm_exam,'Mid-term exams','/services/midterm-files'],[F.finalterm_exam,'Final-term exams','/services/finalterm-files']].forEach(function(x){
      if(!x[0])return;var d=left(x[0]);if(d>=0&&d<=45&&(!best||d<best.d))best={d:d,l:x[1],h:x[2]}});
    var on=F.midterm_exam&&F.midterm_end&&left(F.midterm_exam)<0&&left(F.midterm_end)>=0;
    if(c2&&on){c2.textContent='Mid-term exams: ongoing until '+new Date(F.midterm_end+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'});c2.href='/services/midterm-files';c2.hidden=false}
    else if(c2&&best){c2.textContent=best.l+': '+dayText(best.d);c2.href=best.h;c2.hidden=false}}
  function heroDates(){
    var box=$('#hdRows');if(!box||!D)return;var A=D.admission||{},F=D.fall2026||{},CAL='/blog/vu-fall-2026-semester-calendar',ADM='/blog/vu-spring-2027-admission';
    function lg(iso){return new Date(iso+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
    function sh(iso){return new Date(iso+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'})}
    function rng(s,e){var x=new Date(s+'T00:00:00'),y=new Date((e||s)+'T00:00:00');return x.getMonth()===y.getMonth()&&e?x.getDate()+' to '+sh(e):sh(s)+' to '+sh(e||s)}
    var ac=[];
    if(F.midterm_exam)ac.push({s:F.midterm_exam,e:F.midterm_end,l:'Mid-term exams',sub:F.midterm_end?rng(F.midterm_exam,F.midterm_end)+' (ongoing)':'',h:CAL});
    if(F.midterm_reschedule_last_date)ac.push({s:F.midterm_reschedule_last_date,l:'Mid-term rescheduling deadline',sub:'Before 11:00 AM. New exam: '+(F.midterm_reschedule_exam?sh(F.midterm_reschedule_exam):''),h:CAL+'#midterm-update'});
    if(F.midterm_result_expected_start)ac.push({s:F.midterm_result_expected_start,e:F.midterm_result_expected_end,x:1,l:'Mid-term result (expected)',sub:'Expected '+rng(F.midterm_result_expected_start,F.midterm_result_expected_end||F.midterm_result_expected_start),h:CAL+'#midterm-update'});
    if(F.finalterm_datesheet_expected)ac.push({s:F.finalterm_datesheet_expected,l:'Final-term datesheet (expected)',sub:'Expected around '+sh(F.finalterm_datesheet_expected),h:CAL+'#midterm-update'});
    if(F.finalterm_exam)ac.push({s:F.finalterm_exam,l:'Final-term exams',sub:new Date(F.finalterm_exam+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'}),h:CAL});
    if(F.finalterm_result)ac.push({s:F.finalterm_result,l:'Final-term result',sub:new Date(F.finalterm_result+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'}),h:CAL});
    var ad=[];
    if(A.last_date)ad.push({s:A.last_date,l:'Admission last date',sub:'Non-merit programs',h:ADM});
    if(A.fee_deadline)ad.push({s:A.fee_deadline,l:'Admission fee deadline',sub:'Rs. '+(A.processing_fee||500)+' processing fee',h:ADM});
    if(A.classes_start)ad.push({s:A.classes_start,l:(A.term||'Next semester')+' classes begin',sub:'',h:ADM});
    function live(x){return left(x.e||x.s)>=0}
    function eff(x){return Math.max(0,left(x.s))}
    ac=ac.filter(live).sort(function(a,b){return eff(a)-eff(b)||(a.s<b.s?-1:1)});
    ad=ad.filter(live).sort(function(a,b){return a.s<b.s?-1:1});
    var L=ac.concat(ad).sort(function(a,b){return eff(a)-eff(b)||(a.s<b.s?-1:1)});
    if(!L.length)return;box.textContent='';
    L.forEach(function(x,i){var d=new Date(x.s+'T00:00:00'),n=left(x.s),on=n<0;
      var a=document.createElement('a');a.className='hd-row'+(i===0?' next':'');a.href=x.h;
      var dt=document.createElement('span');dt.className='hd-date';var b=document.createElement('b');b.textContent=d.getDate();var m=document.createElement('i');m.textContent=d.toLocaleDateString('en-GB',{month:'short'});dt.appendChild(b);dt.appendChild(m);
      var lb=document.createElement('span');lb.className='hd-lab';lb.appendChild(document.createTextNode(x.l));var sm=document.createElement('small');sm.textContent=x.sub||lg(x.s);lb.appendChild(sm);
      var em=document.createElement('em');em.textContent=on?(x.x?'Expected now':'Ongoing'):dayText(n);
      a.appendChild(dt);a.appendChild(lb);a.appendChild(em);box.appendChild(a)});
    if(L.length>3)hdSlide(box)}
  function hdSlide(box){
    var rows=[].slice.call(box.children),N=rows.length,view=document.createElement('div');view.className='hd-view';
    box.parentNode.insertBefore(view,box);view.appendChild(box);box.classList.add('hd-track');
    rows.slice(0,3).forEach(function(r){var c=r.cloneNode(true);c.setAttribute('aria-hidden','true');c.tabIndex=-1;c.classList.remove('next');box.appendChild(c)});
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,i=0,hold=0,gap=8;
    function h(){return rows[0].offsetHeight+gap}
    function mark(){[].slice.call(box.children).forEach(function(r,k){r.classList.toggle('next',k===i)})}
    function go(n,anim){i=n;box.style.transition=anim&&!reduce?'transform .7s cubic-bezier(.4,0,.2,1)':'none';box.style.transform='translateY(-'+(i*h())+'px)';mark()}
    function step(){if(hold>Date.now()||document.hidden)return;
      if(i>=N){go(0,false);void box.offsetHeight}
      go(i+1,true);
      if(i>=N)setTimeout(function(){if(i>=N)go(0,false)},reduce?60:760)}
    function pause(){hold=Date.now()+9000}
    ['mouseenter','focusin','touchstart'].forEach(function(e){view.addEventListener(e,pause,{passive:true})});
    window.addEventListener('resize',function(){go(i%N,false)});
    mark();setInterval(step,reduce?5000:3400)}
  function heroPh(){
    var inp=$('#ssCode');if(!inp)return;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var w=['CS201','MGT101','ENG101','PSY101','STA301','CS301','ECO401'],i=0;
    setInterval(function(){if(document.activeElement===inp||inp.value)return;i=(i+1)%w.length;inp.placeholder='Course code, e.g. '+w[i]},2600)}
  function heroType(){
    var el=$('#heroType');if(!el)return;var w=(el.getAttribute('data-words')||'').split(',').filter(Boolean);if(w.length<2)return;
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var i=0,k=w[0].length,del=true,t;
    function tick(){var cur=w[i];
      if(del){k--;el.textContent=cur.slice(0,k);if(k<=0){del=false;i=(i+1)%w.length;t=260}else t=55}
      else{var nx=w[i];k++;el.textContent=nx.slice(0,k);if(k>=nx.length){del=true;t=1700}else t=95}
      setTimeout(tick,t)}
    setTimeout(tick,1800)}
  function init(){banner();fill();heroChip();heroDates();heroPh();finder();calc();install();checklist();
    $$('[data-ics]').forEach(function(b){b.addEventListener('click',ics)});
    if($('#ssBar'))document.body.classList.add('has-ss-bar')}
  fetch('/assets/site-dates.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){D=j}).catch(function(){}).then(function(){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()});
})();
