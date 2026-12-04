(function(){var s=null;try{s=localStorage.getItem('theme')}catch(e){}
var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.dataset.theme=d?'dark':'light';
var b=document.getElementById('tbtn');
function lab(){b.textContent=document.documentElement.dataset.theme==='dark'?'Light mode':'Dark mode'}
if(b){lab();b.onclick=function(){var n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}lab()}}
var u=document.querySelector('.tools ul');
if(u){u.innerHTML+=u.innerHTML;u.querySelectorAll('li').forEach(function(l,i){if(i>=u.children.length/2)l.setAttribute('aria-hidden','true')})}
document.querySelectorAll('.car').forEach(function(c){var im=c.dataset.imgs.split('|'),i=0,a=c.dataset.alt;
c.innerHTML='<img alt=""><button class="p" aria-label="Previous image">&#10094;</button><button class="n" aria-label="Next image">&#10095;</button><span class="ct"></span>';
var g=c.querySelector('img'),t=c.querySelector('.ct');
function show(){g.src=im[i];g.alt=a+' (image '+(i+1)+' of '+im.length+')';t.textContent=(i+1)+' / '+im.length}
c.querySelector('.p').onclick=function(){i=(i-1+im.length)%im.length;show()};
c.querySelector('.n').onclick=function(){i=(i+1)%im.length;show()};show()});
document.querySelectorAll('.filters button').forEach(function(f){f.onclick=function(){
document.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===f)});
document.querySelectorAll('.proj').forEach(function(p){p.hidden=f.dataset.f!=='all'&&p.dataset.k!==f.dataset.f})}});
var h=location.hash;if(h.length>1){var el=document.getElementById(decodeURIComponent(h.slice(1)));if(el){var go=function(){el.scrollIntoView({behavior:'instant',block:'start'})};addEventListener('load',function(){go();setTimeout(go,400)})}}
})();
