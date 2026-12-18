(() => {
  'use strict';
  const cfg = window.PG_CONFIG || {};
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('nav');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function closeMenu(){
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Abrir menu');
    if(menu) menu.textContent = '☰';
  }
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.textContent = open ? '×' : '☰';
    header?.classList.remove('is-hidden');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && nav?.classList.contains('open')){ closeMenu(); menu.focus(); }
  });
  document.addEventListener('click', e => { if(!e.target.closest('header')) closeMenu(); });
  matchMedia('(max-width: 1120px)').addEventListener('change', closeMenu);

  const projects = {
    fire: ['FIREMEN CURSOS','Projeto educacional com páginas de cursos e área do aluno.',cfg.firemenUrl],
    wanessa: ['Wanessa Cabral','Projeto de presença digital com páginas de procedimentos e apresentação profissional.',cfg.wanessaUrl]
  };
  const https = value => typeof value === 'string' && /^https:\/\//i.test(value);
  document.querySelectorAll('[data-project]').forEach(link => {
    const project = projects[link.dataset.project];
    if(!project) return;
    const [title, desc, url] = project;
    if(https(url)){
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else if (!https(link.getAttribute('href'))) {
      link.addEventListener('click', event => {
        event.preventDefault();
        document.querySelector('#detail-title').textContent = title;
        document.querySelector('#detail-text').textContent = desc;
        document.querySelector('#details').showModal();
      });
    }
  });
  if(https(cfg.instagram)){
    document.querySelectorAll('[data-brand]').forEach(a => {
      a.href = cfg.instagram;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label','Pedro Guimarães.dev no Instagram (abre em nova aba)');
    });
  }
  for(const key of ['linkedin','github']){
    if(https(cfg[key])){
      const a = document.createElement('a');
      a.href = cfg[key];
      a.textContent = key === 'linkedin' ? 'LinkedIn' : 'GitHub';
      a.rel = 'noopener noreferrer';
      a.target = '_blank';
      document.querySelector('#social')?.append(a);
    }
  }
  const profile = document.querySelector('#profile-photo');
  if(profile && typeof cfg.profilePhoto === 'string' && cfg.profilePhoto.trim()){
    profile.addEventListener('load', () => {
      profile.hidden = false;
      document.querySelector('#photo-placeholder').hidden = true;
      document.querySelector('#portrait-frame').classList.add('has-photo');
      document.querySelector('.hero-visual').removeAttribute('aria-label');
    }, {once:true});
    profile.addEventListener('error', () => { profile.hidden = true; }, {once:true});
    profile.src = cfg.profilePhoto.trim();
  }

  const quote = document.querySelector('#quote');
  if(quote){
    const name = quote.elements.nome;
    const description = quote.elements.descricao;
    const hint = quote.querySelector('#quote-hint');
    const progress = document.querySelector('.quote-progress-track');
    const progressText = document.querySelector('#quote-progress-text');
    const status = quote.querySelector('#status');
    const messagePanel = quote.querySelector('#quote-message-panel');
    const message = quote.querySelector('#message');
    const copy = quote.querySelector('.quote-copy');

    function refreshQuote(){
      const chosen = quote.querySelector('input[name="servico"]:checked');
      const fields = {servico: !!chosen, nome: !!name.value.trim(), descricao: !!description.value.trim()};
      const count = Object.values(fields).filter(Boolean).length;
      for(const [key, complete] of Object.entries(fields)){
        document.querySelector('[data-quote-field="'+key+'"]')?.classList.toggle('is-complete', complete);
      }
      if(progress){
        progress.setAttribute('aria-valuenow', String(count));
        progress.firstElementChild.style.width = (count/3*100)+'%';
      }
      const summary = count === 3 ? 'Tudo pronto!' : count+' de 3 preenchidos';
      if(progressText && progressText.textContent !== summary) progressText.textContent = summary;
      if(hint) hint.textContent = chosen?.dataset.hint || 'Descreva sua ideia com suas próprias palavras.';
    }
    quote.addEventListener('input', () => {
      name.setCustomValidity('');
      description.setCustomValidity('');
      messagePanel.hidden = true;
      status.textContent = '';
      refreshQuote();
    });
    quote.addEventListener('change', refreshQuote);
    if(new URLSearchParams(location.search).get('servico') === 'midia-eventos'){
      const eventOption = quote.querySelector('input[data-service="midia-eventos"]');
      if(eventOption) eventOption.checked = true;
    }
    addEventListener('pageshow', refreshQuote);
    refreshQuote();

    quote.addEventListener('submit', e => {
      e.preventDefault();
      if(!name.value.trim()){
        name.setCustomValidity('Informe seu nome.');
        name.reportValidity();
        return;
      }
      if(!description.value.trim()){
        description.setCustomValidity('Conte um pouco sobre seu projeto.');
        description.reportValidity();
        return;
      }
      const d = new FormData(quote);
      const msg = `Olá, Pedro! Meu nome é ${name.value.trim()}. Tenho interesse em ${d.get('servico')}. Projeto: ${description.value.trim()}`;
      const phone = String(cfg.whatsapp || '').replace(/\D/g,'');
      if(/^\d{10,15}$/.test(phone)){
        status.textContent = 'Abrindo o WhatsApp para revisar sua mensagem…';
        location.href = 'https://wa.me/'+phone+'?text='+encodeURIComponent(msg);
        return;
      }
      messagePanel.hidden = false;
      message.value = msg;
      status.textContent = 'Sua mensagem está pronta. O WhatsApp ainda não foi configurado; copie a mensagem para enviar manualmente.';
      message.focus();
      message.select();
    });

    copy?.addEventListener('click', async () => {
      if(messagePanel.hidden) return;
      try {
        if(!navigator.clipboard?.writeText) throw new Error('Clipboard indisponível');
        await navigator.clipboard.writeText(message.value);
        status.textContent = 'Mensagem copiada! Agora você pode enviá-la.';
      } catch {
        message.focus();
        message.select();
        status.textContent = 'Mensagem selecionada. Use a opção de copiar do seu dispositivo.';
      }
    });
  }

  if('IntersectionObserver' in window && !reducedMotion){
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:0.06});
    document.querySelectorAll('.services article,.projects article,.steps article,.split section,.contact,.page-intro').forEach(el => {
      el.classList.add('reveal'); observer.observe(el);
    });
  }

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  let lastY = Math.max(0,scrollY), scheduled = false;
  function updateScroll(){
    const y = Math.max(0, scrollY);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1,y/max) : 0})`;
    if(y < 25 || nav?.classList.contains('open') || header?.contains(document.activeElement)){
      header?.classList.remove('is-hidden');
    } else if(Math.abs(y-lastY) > 5) {
      header?.classList.toggle('is-hidden', y > lastY && y > 100);
    }
    lastY = y;
    scheduled = false;
  }
  function requestScroll(){ if(!scheduled){ scheduled = true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll',requestScroll,{passive:true});
  addEventListener('resize',requestScroll);
  updateScroll();

  if(!reducedMotion){
    document.querySelectorAll('.services,.projects,.steps').forEach(group =>
      Array.from(group.children).forEach((el,i) => el.style.setProperty('--delay',`${Math.min(i,4)*65}ms`)));
    if(matchMedia('(hover: hover) and (pointer: fine)').matches){
      document.querySelectorAll('.services article,.projects article,.steps article').forEach(card =>
        card.addEventListener('pointermove',e => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx',`${e.clientX-r.left}px`);
          card.style.setProperty('--my',`${e.clientY-r.top}px`);
        }));
    }
  }
})();
