const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

function showNotice(text){
  const toast=document.getElementById('toast');
  toast.textContent=text; toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),2600);
}
