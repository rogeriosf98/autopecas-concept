const aviso = document.querySelector('dialog');
document.querySelectorAll('[data-demo]').forEach(button => {
  button.onclick = () => aviso.showModal();
});

// Libera os controles quando passam pelo canto inferior da tela.
const floating = document.querySelector('.float');
const controls = document.querySelectorAll('main button, footer button, footer a, #diferenciais div, main h2, main h3, main p, main strong, footer .grid > div, footer p');
function evitarSobreposicao() {
  const box = floating.getBoundingClientRect();
  const overlap = [...controls].some(control => {
    const rect = control.getBoundingClientRect();
    return rect.right > box.left && rect.top < box.bottom && rect.bottom > box.top;
  });
  floating.style.visibility = overlap ? 'hidden' : 'visible';
}
window.addEventListener('scroll', evitarSobreposicao, {passive:true});
window.addEventListener('resize', evitarSobreposicao);
evitarSobreposicao();

