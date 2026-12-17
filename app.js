const cfg=window.PG_CONFIG;const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));const projects={fire:['FIREMEN CURSOS','Projeto educacional com páginas de cursos e área do aluno. Veja a apresentação do projeto neste portfólio.',cfg.firemenUrl],wanessa:['Wanessa Cabral','Projeto de presença digital com páginas de procedimentos e apresentação profissional. Veja a apresentação do projeto neste portfólio.',cfg.wanessaUrl]};document.querySelectorAll('[data-project]').forEach(link=>{
 const [title,desc,url]=projects[link.dataset.project];
 if(/^https:\/\//.test(url)){
  if(link.tagName==='A'){link.href=url;link.target='_blank';link.rel='noopener noreferrer'}
  else link.addEventListener('click',()=>window.open(url,'_blank','noopener,noreferrer'));
  return;
 }
 link.addEventListener('click',event=>{
  event.preventDefault();
  document.querySelector('#detail-title').textContent=title;
  document.querySelector('#detail-text').textContent=desc;
  document.querySelector('#details').showModal();
 });
});for(const key of ['instagram','linkedin','github']){if(/^https:\/\//.test(cfg[key])){const a=document.createElement('a');a.href=cfg[key];a.textContent=key+' ';a.rel='noopener';a.target='_blank';document.querySelector('#social').append(a)}}document.querySelector('#quote')?.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(e.target);const msg=`Olá, Pedro! Meu nome é ${d.get('nome')}. Tenho interesse em ${d.get('servico')}. Projeto: ${d.get('descricao')}`;const phone=cfg.whatsapp.replace(/\D/g,'');if(/^\d{10,15}$/.test(phone)){location.href='https://wa.me/'+phone+'?text='+encodeURIComponent(msg);return}const out=document.querySelector('#message');out.hidden=false;out.value=msg;out.select();document.querySelector('#status').textContent='WhatsApp ainda não configurado. Copie a mensagem abaixo para enviar manualmente.'});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:0.08});
 document.querySelectorAll('.services article,.projects article,.steps article,.split section,.contact,.page-intro').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
}

// Progressive motion and keyboard-friendly navigation.
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
let scheduled=false;function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;scheduled=false}function requestProgress(){if(!scheduled){scheduled=true;requestAnimationFrame(updateProgress)}}addEventListener('scroll',requestProgress,{passive:true});addEventListener('resize',requestProgress);updateProgress();
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.services,.projects,.steps').forEach(group=>Array.from(group.children).forEach((el,i)=>el.style.setProperty('--delay',`${Math.min(i,4)*65}ms`)));if(matchMedia('(hover: hover) and (pointer: fine)').matches){document.querySelectorAll('.services article,.projects article,.steps article').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',`${e.clientX-r.left}px`);card.style.setProperty('--my',`${e.clientY-r.top}px`)}))}}
