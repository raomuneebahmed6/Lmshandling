(function(){
"use strict";
var DATA=null;
function $(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function load(cb){
  if(DATA) return cb(DATA);
  fetch("/assets/choose-degree-data.json?v=1").then(function(r){return r.json()}).then(function(d){DATA=d;cb(d)}).catch(function(){});
}
function pill(d,slug){return '<li><a href="/degrees/'+slug+'">'+esc(d[slug].n||d[slug].name)+'</a></li>'}
var GEN=["accounting-finance","business-administration","commerce","bbit","public-administration","economics","mass-communication","psychology","sociology","statistics","bed-hons-elementary","bed-hons-early-childhood"];
var CS=["computer-science","software-engineering","information-technology","data-science"];

/* 1. Where do I start: eligibility checker */
function initStart(){
  var f=$("cd2Start"),o=$("cd2StartOut"); if(!f||!o) return;
  var done=$("cd2Done"),grp=$("cd2Group");
  function sync(){grp.closest("label").hidden=(done.value==="bsc14")}
  done.addEventListener("change",sync); sync();
  f.addEventListener("submit",function(e){
    e.preventDefault();
    load(function(d){
      var lvl=done.value,g=grp.value,maths=$("cd2Maths").value,marks=$("cd2Marks").value;
      if(lvl==="bsc14"){
        o.innerHTML='<div class="cd2-box ok"><h3>You already have a 14-year degree (BA, BSc, BCom or ADP)</h3><p>Look at the <a href="/admissions/bs-lateral">BS-Lateral programs</a> first. VU decides course exemptions through its Equivalence Committee for applicants with at least 45% marks or a 2.00 CGPA. If you want to start a different field from scratch, read the <a href="/admissions/bs">BS (4 year) page</a>.</p></div><p class="cd2-note">Confirm eligibility and exemptions on the <a href="https://www.vu.edu.pk/apply/" target="_blank" rel="noopener">official portal</a> before you apply.</p>';
        o.hidden=false; o.scrollIntoView({behavior:"smooth",block:"nearest"}); return;
      }
      var open=[],zs=[],chk=[],no=[],notes=[];
      var hasMaths=maths==="yes";
      var m45=(marks==="50"||marks==="45"), m50=(marks==="50"), below=(marks==="below"), unk=(marks==="await");
      function put(sl,state){({open:open,zs:zs,chk:chk,no:no})[state].push(sl)}
      /* general programs */
      GEN.forEach(function(sl){ if(unk) put(sl,"chk"); else if(m45) put(sl,"open"); else put(sl,"zs") });
      /* English: no zero semester; Islamic Studies: page states no rule */
      var en="english-applied-linguistics"; if(unk) put(en,"chk"); else if(m45) put(en,"open"); else put(en,"no");
      var isl="islamic-studies"; if(unk) put(isl,"chk"); else if(m45) put(isl,"open"); else put(isl,"chk");
      /* CS family: Maths + 50%; Pre-Medical may join with 2 extra Maths courses */
      CS.forEach(function(sl){
        if(hasMaths){ if(unk) put(sl,"chk"); else if(m50) put(sl,"open"); else put(sl,"no") }
        else if(g==="premed"){ if(unk) put(sl,"chk"); else if(m50) put(sl,"open"); else put(sl,"no") }
        else put(sl,"no");
      });
      if(!hasMaths&&g==="premed") notes.push("Pre-Medical students can apply for Computer Science, Information Technology, Software Engineering and Data Science, but must pass two extra Mathematics courses (6 credit hours) in the first year. These programs ask for at least 50% marks.");
      /* Mathematics */
      if(hasMaths){ if(unk) put("mathematics","chk"); else if(m45) put("mathematics","open"); else put("mathematics","zs") } else { if(unk) put("mathematics","chk"); else if(m45) put("mathematics","open"); else put("mathematics","no") }
      /* Bio programs */
      var bioOK=(g==="premed"||g==="preeng"||g==="ics"), lifeOK=(g==="premed");
      function bio(sl,ok){ if(ok){ if(unk) put(sl,"chk"); else if(m45) put(sl,"open"); else put(sl,"no") } else if(lvl==="alevel"||lvl==="dae"||g==="other") put(sl,"chk"); else put(sl,"no") }
      bio("bioinformatics",bioOK); bio("biotechnology",lifeOK); bio("zoology",lifeOK);
      if(!hasMaths&&m45&&!unk) notes.push("Mathematics: without Mathematics in your 12 years you can still apply if you have at least 45% marks, but you must study an extra Mathematics course as a deficiency.");
      if(hasMaths&&below) notes.push("Mathematics: if your overall marks are below 45% but your Mathematics marks are above 50%, you can apply without the Zero Semester.");
      if(lvl==="alevel") notes.push("A-Level, Deeni Asnad and foreign qualifications need an equivalence certificate from IBCC or HEC.");
      if(lvl==="dae") notes.push("DAE: VU lists it as an equivalent qualification only for some programs. Confirm the equivalence with VU or IBCC before you apply.");
      if(below) notes.push("The Zero Semester is VU's route for candidates with less than 45% marks. It is not available for English (Applied Linguistics), the Computer Science family or the three lab-based science programs.");
      if(unk) notes.push("If your result has not come yet, ask VU whether you can apply before the result. We did not find this rule on the official pages we read.");
      var h="";
      function box(cls,title,list,extra){ if(!list.length) return ""; return '<div class="cd2-box '+cls+'"><h3>'+title+' ('+list.length+')</h3><ul class="cd2-pills">'+list.map(function(s){return pill(d,s)}).join("")+'</ul>'+(extra?'<p class="cd2-note">'+extra+'</p>':'')+'</div>' }
      h+=box("ok","You can apply for",open,"Based on the minimum qualification on VU's program pages. VU confirms eligibility at admission.");
      h+=box("zs","Possible after the Zero Semester",zs,"Candidates with less than 45% marks complete the Zero Semester first. Check the program page for details.");
      h+=box("chk","Check with VU before you apply",chk,"The official page does not give a clear yes or no for your answers, or it depends on your result.");
      h+=box("no","Not open to you as per VU's rules",no,"These programs ask for a different subject group, Mathematics or higher marks.");
      if(notes.length) h+='<div class="cd2-box"><h3>Please note</h3><ul class="cd2-steps">'+notes.map(function(n){return "<li>"+esc(n)+"</li>"}).join("")+'</ul></div>';
      h+='<p class="cd2-note">This tool follows the eligibility lines published on VU\'s program pages. It is a guide, not an admission decision, and rules can change each term. Always confirm on the <a href="https://www.vu.edu.pk/apply/" target="_blank" rel="noopener">official portal</a>.</p>';
      o.innerHTML=h; o.hidden=false; o.scrollIntoView({behavior:"smooth",block:"nearest"});
    });
  });
}

/* 2. Compare table */
function initCompare(){
  var tb=$("cd2Table"); if(!tb) return;
  var fm=$("cd2FMaths"),fc=$("cd2FCode"),fl=$("cd2FLab");
  function row(d,sl){var v=d[sl];return '<tr><td><a href="/degrees/'+sl+'">'+esc(v.n)+'</a></td><td><span class="cd2-tag '+v.m+'">'+esc(v.m)+'</span></td><td><span class="cd2-tag '+v.c+'">'+esc(v.c)+'</span></td><td>'+(v.lab?"Yes":"No")+'</td><td>'+(v.total?v.total+" credit hours":"See official page")+'</td><td>'+(v.cost?"about Rs. "+v.cost.toLocaleString("en-PK"):"See official page")+'</td><td>'+esc(v.e)+'</td></tr>'}
  function draw(d){
    var keys=Object.keys(d).filter(function(k){var v=d[k];if(fm.value&&v.m!==fm.value)return false;if(fc.value&&v.c!==fc.value)return false;if(fl.value==="no"&&v.lab)return false;if(fl.value==="yes"&&!v.lab)return false;return true});
    keys.sort(function(a,b){return d[a].n.localeCompare(d[b].n)});
    tb.querySelector("tbody").innerHTML=keys.length?keys.map(function(k){return row(d,k)}).join(""):'<tr><td colspan="7">No program matches these filters. Try a different combination.</td></tr>';
    $("cd2Count").textContent=keys.length+" of "+Object.keys(d).length+" programs";
  }
  load(function(d){draw(d);[fm,fc,fl].forEach(function(s){s.addEventListener("change",function(){draw(d)})})});
}

/* 3. Roadmap */
function initRoad(){
  var sel=$("cd2RoadSel"),out=$("cd2Road"); if(!sel||!out) return;
  load(function(d){
    Object.keys(d).filter(function(k){return d[k].sem}).sort(function(a,b){return d[a].n.localeCompare(d[b].n)}).forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=d[k].n;sel.appendChild(o)});
    function draw(){
      var k=sel.value; if(!k){out.innerHTML="";return}
      var v=d[k],max=0; v.sem.forEach(function(s){if(s.ch>max)max=s.ch});
      var h='<p class="cd2-note">Required courses only, as listed on VU\'s program page. Each semester also includes electives you choose. A semester with the most required credit hours is highlighted.</p><div class="cd2-road">';
      v.sem.forEach(function(s){
        h+='<div class="cd2-sem'+(s.ch===max?" heavy":"")+'"><h4>Semester '+s.n+(s.ch===max?'<span class="cd2-flag">Heaviest</span>':'')+'</h4><p><strong>'+s.ch+'</strong> required credit hours, '+s.c.length+' required courses'+(s.el?', '+s.el+' elective options':'')+'</p>';
        if(s.cap.length) h+='<p><strong>Project or practice:</strong> '+s.cap.map(esc).join("; ")+'</p>';
        h+='<details><summary>See required courses</summary><ul>'+s.c.map(function(c){return "<li>"+esc(c[0])+" "+esc(c[1])+" ("+c[2]+")</li>"}).join("")+'</ul></details></div>';
      });
      h+='</div><p class="cd2-note">Open the <a href="/degrees/'+k+'#scheme-bs">full scheme and semester fee calculator</a> for '+esc(v.n)+'.</p>';
      out.innerHTML=h;
    }
    sel.addEventListener("change",draw);
  });
}

/* 4. Share top 3 */
function initShare(){
  var r=$("cdResult"); if(!r||!window.MutationObserver) return;
  new MutationObserver(function(){
    if(r.hidden||r.querySelector(".cd2-share")) return;
    var names=[].map.call(r.querySelectorAll("ol > li > a > b"),function(b){return b.textContent});
    if(!names.length) return;
    var text="My top matches on Nibaha Haq's degree finder: "+names.map(function(n,i){return (i+1)+". "+n}).join(", ")+". Try it: https://lmshandling.com/admissions/choose-your-degree";
    var d=document.createElement("div"); d.className="cd2-share";
    d.innerHTML='<a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(text)+'">Share my top 3 on WhatsApp</a><button class="btn soft" type="button">Copy my top 3</button>';
    d.querySelector("button").addEventListener("click",function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(function(){b.textContent="Copied"}).catch(function(){window.prompt("Copy this text",text)})});
    r.appendChild(d);
  }).observe(r,{childList:true,subtree:true});
}
initStart();initCompare();initRoad();initShare();
})();
