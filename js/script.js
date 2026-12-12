// === AVISO ===
window.addEventListener('load', () => {
alert('⚠️ Aviso: Este site é uma simulação para fins de demonstração por um fã da série "The Boys" da Amazon Prime Video. Ele não é afiliado, patrocinado ou endossado pelo serviço de streaming ou qualquer entidade (fictícia ou não) relacionada.');
});

// === SLIDESHOW ===
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;
let autoTimer;

function updateSlide(index) {
    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');
    currentIndex = (index + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}

function proximoSlide() { updateSlide(currentIndex + 1); resetTimer(); }
function slideAnterior() { updateSlide(currentIndex - 1); resetTimer(); }
function irParaSlide(i) { updateSlide(i); resetTimer(); }

function resetTimer() {
    clearInterval(autoTimer);
    autoTimer = setInterval(proximoSlide, 5000);
}

autoTimer = setInterval(proximoSlide, 5000);

// === NAVBAR SCROLL ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.style.background = window.scrollY > 60
        ? 'rgba(10,10,10,0.98)'
        : 'rgba(10,10,10,0.92)';
});

// === HERO BG PARALLAX ===
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
    heroBg.classList.add('loaded');
    window.addEventListener('scroll', () => {
        heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.15}px)`;
    });
}

// === LOGIN / CADASTRO (MODAIS SIMPLES) ===
function funcaoLogin() {
    alert('🔒 Área restrita — Acesso exclusivo para funcionários da Vought International.');
}
function funcaoCadastro() {
    alert('📋 Cadastro de parceiros e fornecedores autorizados. Em breve disponível.');
}
// Anos de história da Vought, calculados automaticamente a partir da fundação (1940)
const anosHistoria = document.getElementById('anos-historia');
if (anosHistoria) {
    anosHistoria.textContent = new Date().getFullYear() - 1940;
}
