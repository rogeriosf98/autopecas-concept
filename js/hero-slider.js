// O CSS determina a largura de cada imagem e quantas aparecem por vez.
function iniciarCarrossel(root) {
  const track = root.querySelector('.track');
  const slides = [...track.children];
  const dots = root.querySelector('.dots');
  const pause = root.querySelector('.pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let total = 0;
  let timer;
  let paused = motion.matches;

  function show(next) {
    index = (next + total) % total;
    const step = slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    track.style.transform = 'translateX(' + (-index * step) + 'px)';
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i < index || i > index + slides.length - total)));
  }

  function resize() {
    const count = Number(getComputedStyle(root).getPropertyValue('--count')) || 1;
    const positions = slides.length - count + 1;
    if (positions !== total) {
      total = positions;
      dots.replaceChildren();
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', 'Mostrar imagem ' + (i + 1));
        dot.onclick = () => show(i);
        dots.append(dot);
      }
    }
    show(Math.min(index, total - 1));
  }

  function playback(force = false) {
    clearInterval(timer);
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Iniciar rotação' : 'Pausar rotação');
    if (!paused && !document.hidden && (force === true || !root.matches(':hover, :focus-within'))) {
      timer = setInterval(() => show(index + 1), 5000);
    }
  }

  root.querySelector('.next').onclick = () => show(index + 1);
  root.querySelector('.prev').onclick = () => show(index - 1);
  pause.onclick = () => { paused = !paused; playback(true); };
  motion.onchange = () => { paused = motion.matches; playback(); };
  for (const name of ['mouseenter', 'mouseleave', 'focusin', 'focusout']) {
    root.addEventListener(name, () => requestAnimationFrame(playback));
  }
  document.addEventListener('visibilitychange', playback);
  new ResizeObserver(resize).observe(track);
  resize();
  playback();
}
iniciarCarrossel(document.querySelector('#hero'));

