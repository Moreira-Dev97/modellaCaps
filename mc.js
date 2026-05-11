// FAQ Accordion
document.querySelectorAll('.faq-pergunta').forEach(pergunta => {
    pergunta.addEventListener('click', () => {
        const faqItem = pergunta.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Fecha todos
        document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

        // Abre o clicado se não estava ativo
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Animação fade-in-up ao scroll
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visivel');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

// Esconder/mostrar botão flutuante mobile baseado na posição
const btnFlutuante = document.getElementById('btnFlutuanteMobile');
const secaoOfertas = document.getElementById('ofertas');

function toggleBtnFlutuante() {
    if (!secaoOfertas || !btnFlutuante) return;
    const ofertasRect = secaoOfertas.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (ofertasRect.top > windowHeight || ofertasRect.bottom < 0) {
        btnFlutuante.style.display = 'flex';
    } else {
        if (window.innerWidth <= 768) {
            btnFlutuante.style.display = 'flex';
        }
    }
}

function ajustarFlutuanteMobile() {
    if (window.innerWidth <= 768) {
        btnFlutuante.style.display = 'flex';
    } else {
        btnFlutuante.style.display = 'none';
    }
}

window.addEventListener('scroll', () => {
    if (window.innerWidth <= 768) {
        toggleBtnFlutuante();
    }
});

window.addEventListener('resize', ajustarFlutuanteMobile);
ajustarFlutuanteMobile();

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerHeight = document.getElementById('headerSticky')?.offsetHeight || 60;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

console.log('✅ Modella Caps Landing Page Carregada – Pronta para Converter!');
console.log('🔥 Oferta Pague na Entrega em destaque máximo');