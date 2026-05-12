/*
 carousel.js — Carrusel automático simple.
 - Cambia la posición del track para mostrar slides horizontales.
 - Pausa la rotación al hacer hover o touch para mejorar la experiencia.
*/
document.addEventListener('DOMContentLoaded', function () {
  // Buscar el carrusel en la página
  const carousel = document.querySelector('.hero-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  let index = 0;
  let intervalId = null;

  // Actualiza la posición del track según el índice actual
  function update() {
    const offset = -index * carousel.clientWidth;
    track.style.transform = `translateX(${offset}px)`;
  }

  function next() { index = (index + 1) % slides.length; update(); }

  // Inicia el temporizador que avanza las slides cada 2 segundos
  function startInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(next, 2000); // avanzar cada 2s
  }

  // Pausar el avance automático cuando el usuario interactúa
  carousel.addEventListener('mouseenter', () => { clearInterval(intervalId); });
  carousel.addEventListener('mouseleave', () => { startInterval(); });
  carousel.addEventListener('touchstart', () => { clearInterval(intervalId); });
  carousel.addEventListener('touchend', () => { startInterval(); });

  // set widths for track and slides based on carousel pixel width
  // Calcula anchos en píxeles para track y slides según el ancho del carrusel
  function setSizes(){
    const w = carousel.clientWidth;
    track.style.width = `${w * slides.length}px`;
    slides.forEach(slide => { slide.style.width = `${w}px`; });
  }

  setSizes();
  window.addEventListener('resize', () => { setSizes(); update(); });

  update();
  startInterval();
});
