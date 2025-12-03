
const btn = document.getElementById('menu-btn');
const nav = document.getElementById('navbar');

btn.addEventListener('click', () => {
  nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
});

