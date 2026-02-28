const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-menu');

botaoMenu.addEventListener('click', () => {
  menu.classList.toggle('active');
  botaoMenu.classList.toggle('active');
});