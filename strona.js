(function(){
var q=function(s){return document.querySelector(s)};
// zestaw wjezdza raz, gdy sekcja sie pokaze
var j=q('.jedzie'),p=q('.pasek');
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){j.classList.add('jest');o.disconnect()}},{threshold:.35}).observe(j);
// dolny pasek telefonu: po hero, chowa sie przy kontakcie
var h=true,k=false,u=function(){p.classList.toggle('jest',!h&&!k)};
new IntersectionObserver(function(e){h=e[0].isIntersecting;u()}).observe(q('.hero .btn'));
new IntersectionObserver(function(e){k=e[0].isIntersecting;u()}).observe(q('.kontakt'));
// powiekszanie zdjec
var d=q('dialog'),im=d.querySelector('img'),op=d.querySelector('p'),f=[].slice.call(document.querySelectorAll('.foto')),n=0,x0=null;
function pokaz(i){n=(i+f.length)%f.length;im.src=f[n].href;im.alt=op.textContent=f[n].dataset.podpis}
f.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();pokaz(i);d.showModal()})});
q('.zam').onclick=function(){d.close()};q('.pop').onclick=function(){pokaz(n-1)};q('.nas').onclick=function(){pokaz(n+1)};
q('.ob').addEventListener('click',function(e){if(e.target!==im)d.close()});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')pokaz(n-1);if(e.key==='ArrowRight')pokaz(n+1)});
d.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',function(e){if(x0===null)return;var r=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(r)>45)pokaz(n+(r<0?1:-1))});
// formularz pokazowy, bez wysylki
q('#f').addEventListener('submit',function(e){e.preventDefault();var w=q('.wynik'),t=this.tel;w.hidden=false;
if(t.value.replace(/\D/g,'').length<9){w.textContent='Proszę wpisać numer telefonu, 9 cyfr.';t.setAttribute('aria-invalid','true');t.focus();return}
t.removeAttribute('aria-invalid');w.textContent='Formularz działa, ale to podgląd: nic nie zostało wysłane ani zapisane. W pilnej sprawie proszę dzwonić: 789 151 991.'});
})();
