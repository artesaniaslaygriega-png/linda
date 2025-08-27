// Mensaje de bienvenida al cargar la página
window.addEventListener('load', () => {
  alert("¡Bienvenido a Estética Bella Vida! 💖");
});

// Smooth scroll para los enlaces del menú
const links = document.querySelectorAll('nav a');
for (const link of links) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
}

// Resaltar sección activa mientras se hace scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY || window.pageYOffset;
  sections.forEach(section => {
    if (
      scrollPos >= section.offsetTop - 50 &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      links.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`nav a[href="#${section.id}"]`);
      if(activeLink) activeLink.classList.add('active');
    }
  });
});
