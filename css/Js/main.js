// js/main.js

// Menu Hambúrguer
const hamburger = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  // Adiciona/remove a classe 'active' no menu
  navMenu.classList.toggle('active');
  // Adiciona/remove a classe 'active' no ícone
  hamburger.classList.toggle('active');
  
  // Atualiza o aria-expanded para acessibilidade
  const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', !isExpanded);
});

// Dropdown Mobile
// Pega todos os links de dropdown
const dropdownLinks = document.querySelectorAll('.nav-menu .dropdown > a');

dropdownLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Previne o link de navegar (só no mobile)
    if (window.innerWidth < 768) {
      e.preventDefault();
      // Pega o .dropdown-menu irmão
      const dropdownMenu = link.nextElementSibling;
      // Adiciona/remove a classe 'active'
      dropdownMenu.classList.toggle('active');
    }
  });
});