const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});if('IntersectionObserver' in window){document.documentElement.classList.add('js');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>obs.observe(e))}
// Firma bilgilerini burada doldurun. WhatsApp: ulke kodu dahil, sadece rakam.
const CONTACT = { gmail: '', whatsapp: '' };
const form = document.querySelector('#contact-form');
if(form){
 const n=new URLSearchParams(location.search).get('urun');
 if(['0','1','2'].includes(n)) document.querySelector('#product').selectedIndex=Number(n)+1;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const channel=e.submitter?.value || 'gmail';
  const message='Merhaba Talaysan,\n\n'+Array.from(new FormData(form)).filter(([k,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n');
  const result=document.querySelector('#result');
  const recipient=channel==='gmail'?CONTACT.gmail:CONTACT.whatsapp;
  if(!recipient){result.textContent='Firma '+(channel==='gmail'?'e-posta adresi':'WhatsApp numarası')+' henüz tanımlanmadı. Mesaj gönderilmedi.';return;}
  const url=channel==='gmail'?'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(recipient)+'&su='+encodeURIComponent('Talaysan - '+form.elements['Konu'].value)+'&body='+encodeURIComponent(message):'https://wa.me/'+recipient.replace(/\D/g,'')+'?text='+encodeURIComponent(message);
  window.open(url,'_blank','noopener,noreferrer');result.textContent='Hazır mesaj açıldı. Gönderimi uygulamada onaylayın.';
 });
}
const dialog=document.querySelector('#gallery-dialog');
if(dialog){const buttons=[...document.querySelectorAll('.gallery-open')];let current=0;const show=i=>{current=(i+buttons.length)%buttons.length;const img=buttons[current].querySelector('img');dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.querySelector('.gallery-count').textContent=(current+1)+' / '+buttons.length;};buttons.forEach((b,i)=>b.addEventListener('click',()=>{show(i);dialog.showModal();}));dialog.querySelector('.gallery-close').addEventListener('click',()=>dialog.close());dialog.querySelector('.gallery-prev').addEventListener('click',()=>show(current-1));dialog.querySelector('.gallery-next').addEventListener('click',()=>show(current+1));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1);});}
