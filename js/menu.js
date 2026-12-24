const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

function setMenu(open) {
  menu.classList.toggle('active', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
}

toggle.onclick = () => setMenu(!menu.classList.contains('active'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(max-width:1080px)').onchange = () => setMenu(false);
