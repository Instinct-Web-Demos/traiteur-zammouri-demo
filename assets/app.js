(function(){
 var d=document,h=d.documentElement,L=['fr','en','ar'];
 function setLang(l){ if(L.indexOf(l)<0)l='fr'; h.lang=l; h.dir=l==='ar'?'rtl':'ltr'; try{localStorage.setItem('ta-lang',l)}catch(e){}
  d.querySelectorAll('.langs button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===l)});
  d.querySelectorAll('#ftype option').forEach(function(o){var t=o.dataset[l];if(t)o.textContent=t;});}
 var s='fr'; try{s=localStorage.getItem('ta-lang')||'fr'}catch(e){} var q=(location.search.match(/lang=(fr|en|ar)/)||[])[1]; if(q)s=q;
 setLang(s);
 d.querySelectorAll('.langs button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});
 var mb=d.querySelector('.menu-btn'); if(mb){mb.addEventListener('click',function(){var o=h.classList.toggle('nav-open');mb.setAttribute('aria-expanded',o)}); d.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('nav-open')})});}
 var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var els=d.querySelectorAll('.card,.qcard,.cols3>div,.grid6 figure,.pagehead,.endcard,.callout');
 els.forEach(function(e){e.classList.add('rv')});
 if('IntersectionObserver' in window && !rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});els.forEach(function(e){io.observe(e)})}
 else els.forEach(function(e){e.classList.add('in')});
 setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},2500);
 var f=d.getElementById('qform'); if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
  var lang=h.lang;
  var T={
   fr:['Bonjour, je souhaite un devis pour Traiteur Zammouri.','Nom','Evénement','Date','Invités','Message'],
   en:['Hello, I would like a quote for Traiteur Zammouri.','Name','Event','Date','Guests','Message'],
   ar:['سلام، أريد عرض ثمن لالزموري ترايتور.','الاسم','المناسبة','التاريخ','عدد الضيوف','رسالة']};
  var t=T[lang]||T.fr, lines=[t[0]];
  var v=function(id){var el=d.getElementById(id);return el?el.value.trim():''};
  if(v('fname'))lines.push(t[1]+': '+v('fname'));
  if(v('ftype'))lines.push(t[2]+': '+v('ftype'));
  if(v('fdate'))lines.push(t[3]+': '+v('fdate'));
  if(v('fguests'))lines.push(t[4]+': '+v('fguests'));
  if(v('fmsg'))lines.push(t[5]+': '+v('fmsg'));
  window.open('?text='+encodeURIComponent(lines.join('\n')),'_blank');});}
})();
