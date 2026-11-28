const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.menu-link');
const formulario = document.getElementById('formulario');
const ano = document.getElementById('ano');

if (ano) ano.textContent = new Date().getFullYear();

menuToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
    });
});

const sections = document.querySelectorAll('main section[id]');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = document.querySelector(`.menu-link[href="#${entry.target.id}"]`);
            active?.classList.add('active');
        }
    });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

sections.forEach(section => observer.observe(section));

formulario?.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const telefone = '5584981363278';

    if (!nome || !mensagem) return;

    const texto = `Olá, me chamo ${nome}. ${mensagem}`;
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
});

// ===== NAVEGAÇÃO INTELIGENTE =====
(() => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
        const currentY = window.scrollY;

        if (currentY <= 12) {
            navbar.classList.remove('nav-hidden');
            navbar.classList.add('nav-visible');
        } else if (currentY > lastScrollY + 4) {
            // Rolando para baixo
            navbar.classList.add('nav-hidden');
            navbar.classList.remove('nav-visible');
        } else if (currentY < lastScrollY - 4) {
            // Rolando para cima
            navbar.classList.remove('nav-hidden');
            navbar.classList.add('nav-visible');
        }

        lastScrollY = Math.max(currentY, 0);
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });

    navbar.classList.add('nav-visible');
})();
