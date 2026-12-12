
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('an-grid'))xfilter({chips:'[data-f]',items:'.an',count:'#an-count',one:'animal',many:'animals'});
 var lines=document.getElementById('t-lines');
 if(lines){d2step(document,calc);
  function calc(){var a=d2val('t-adult'),c=d2val('t-child'),s=d2val('t-senior'),h='',t=0,ppl=a+c+s;
   if(a){h+='<li><span>'+a+' × adult (€18)</span><b>'+d2euro(a*18)+'</b></li>';t+=a*18}
   if(c){h+='<li><span>'+c+' × child (€11)</span><b>'+d2euro(c*11)+'</b></li>';t+=c*11}
   if(s){h+='<li><span>'+s+' × senior (€14)</span><b>'+d2euro(s*14)+'</b></li>';t+=s*14}
   var fam=0;if(a>=2&&c>=2){var fp=52+Math.max(0,c-2)*9+Math.max(0,a-2)*18+s*14;if(fp<t){fam=t-fp;h+='<li><span>Family ticket (2 adults + up to 3 children)</span><b>−'+d2euro(fam)+'</b></li>';t=fp}}
   document.querySelectorAll('[name=extra]:checked').forEach(function(x){var p=+x.value*ppl;t+=p;h+='<li><span>'+x.dataset.n+' × '+ppl+'</span><b>'+d2euro(p)+'</b></li>'});
   lines.innerHTML=h||'<li>Add some visitors to see prices.</li>';document.getElementById('t-total').textContent=d2euro(t);
   document.getElementById('t-note').textContent=fam?'🐢 Family ticket applied, you save '+d2euro(fam)+'!':'Tip: 2 adults + 2 or more children unlocks a family ticket.'}
  document.querySelectorAll('[name=extra]').forEach(function(i){i.addEventListener('change',calc)});calc();
  window.ccCheck=function(){if(d2val('t-adult')+d2val('t-child')+d2val('t-senior')<1){xtoast('Add at least one visitor 🐠');return false}return true}}
 var tabs=document.querySelectorAll('.dtab');
 if(tabs.length){function day(d){tabs.forEach(function(t){t.setAttribute('aria-pressed',t.dataset.d===d)});var n=0;document.querySelectorAll('.trow').forEach(function(r){var s=r.dataset.day===d;r.classList.toggle('xhide',!s);if(s)n++});document.getElementById('tt-count').textContent=n+(n===1?' talk or feed on ':' talks and feeds on ')+d}
  tabs.forEach(function(t){t.onclick=function(){day(t.dataset.d)}});var dd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date().getDay()];day(dd)}
})();