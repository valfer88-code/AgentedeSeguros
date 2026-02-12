// Elementos UI
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
const overlay = document.getElementById('overlay');
const header = document.getElementById('header');

// Menú Hamburguesa
function toggleMenu() {
    mainNav.classList.toggle('active');
    overlay.classList.toggle('active');
    menuToggle.classList.toggle('active');
    document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : 'auto';
}

menuToggle.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// Cerrar menú al clickear un link
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        if(mainNav.classList.contains('active')) toggleMenu();
    });
});

// Scroll Header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Chatbot Logic
const chatIcon = document.getElementById('chatIcon');
const chatWindow = document.getElementById('chatWindow');
const closeChat = document.getElementById('closeChat');
const chatForm = document.getElementById('chatForm');

chatIcon.addEventListener('click', () => {
    chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
});

closeChat.addEventListener('click', () => {
    chatWindow.style.display = 'none';
});

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const interes = document.getElementById('interes').value;
    const mensaje = `Hola! Mi nombre es ${nombre} y me gustaría recibir información sobre el seguro de ${interes}.`;
    const url = `https://wa.me/5492615351667?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
});

const handleScrollReveal = () => {
  const reveals = document.querySelectorAll(".reveal");
  const triggerPoint = window.innerHeight * 0.85; // Se activa al ver el 85% de la pantalla

  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerPoint) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", handleScrollReveal);
// Ejecutar al inicio por si ya están visibles
handleScrollReveal();