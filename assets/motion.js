(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const loader=document.createElement('div'); loader.className='motion-loader';loader.setAttribute('role','status');loader.setAttribute('aria-live','polite');
 loader.innerHTML='<div class="motion-brand"><b>TALAYSAN<span>.</span></b><em>PALET VE ORMAN ÜRÜNLERİ</em><div class="motion-track"><i></i></div><span class="motion-label">YÜKLENİYOR</span></div>';
 document.body.append(loader);
 const meter=document.createElement('div');meter.className='scroll-meter';meter.setAttribute('aria-hidden','true');document.body.append(meter);
 let frame=0;const update=()=>{frame=0;const max=document.documentElement.scrollHeight-innerHeight;meter.style.transform='scaleX('+Math.min(1,Math.max(0,max>0?scrollY/max:0))+')'};const queue=()=>{if(!frame)frame=requestAnimationFrame(update)};addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);queue();
 let leaving=false;const started=performance.now();
 if(!reduced.matches)loader.classList.add('active');
 const finish=()=>{if(leaving)return;loader.classList.remove('active');document.documentElement.classList.add('motion-ready');queue()};
 const ready=()=>setTimeout(finish,Math.max(0,550-(performance.now()-started)));
 if(document.readyState==='complete')ready();else addEventListener('load',ready,{once:true});setTimeout(finish,2200);
 addEventListener('pageshow',e=>{if(e.persisted){leaving=false;finish()}});
 document.addEventListener('click',e=>{if(reduced.matches||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href]');if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))return;const url=new URL(a.href,location.href);if(url.origin!==location.origin||!['http:','https:','file:'].includes(url.protocol)||!url.pathname.endsWith('.html'))return;if(url.pathname===location.pathname&&url.search===location.search)return;e.preventDefault();if(leaving)return;leaving=true;loader.querySelector('.motion-label').textContent='SAYFA AÇILIYOR';loader.classList.add('active');setTimeout(()=>location.assign(url.href),340)});
})();
