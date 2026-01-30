document.querySelectorAll('.checkup-carousel').forEach(carousel => {
  const track = carousel.querySelector('.checkup-track'); // стиль хэндлера чекапов, импорт из css
  const prevBtn = carousel.querySelector('.checkup-btn--prev'); // стиль кнопки назад, импорт из css
  const nextBtn = carousel.querySelector('.checkup-btn--next'); // стиль кнопки вперед, импорт из css

  const SLIDE_WIDTH = 1542; // ширина слайда в px
  let isAnimating = false;
  let autoInterval;

  // начальная позиция
  track.style.transform = 'translateX(0px)';

  function nextSlide() {
    if (isAnimating) return;
    isAnimating = true;

    track.style.transition = 'transform 0.5s ease';
    track.style.transform = `translateX(-${SLIDE_WIDTH}px)`;

    track.addEventListener('transitionend', function handler() {
      track.removeEventListener('transitionend', handler);
      track.style.transition = 'none';
      track.appendChild(track.firstElementChild);
      track.style.transform = 'translateX(0px)';
      isAnimating = false;
    });
  }

  function prevSlide() {
    if (isAnimating) return;
    isAnimating = true;

    track.style.transition = 'none';
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transform = `translateX(-${SLIDE_WIDTH}px)`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        track.style.transition = 'transform 0.5s ease';
        track.style.transform = 'translateX(0px)';
      });
    });

    track.addEventListener('transitionend', function handler() {
      track.removeEventListener('transitionend', handler);
      isAnimating = false;
    });
  }


  function startAuto() {
    autoInterval = setInterval(nextSlide, 6000);
  }

  function stopAuto() {
    clearInterval(autoInterval);
  }

  startAuto();

  nextBtn.addEventListener('click', () => {
    stopAuto();
    nextSlide();
    startAuto();
  });

  prevBtn.addEventListener('click', () => {
    stopAuto();
    prevSlide();
    startAuto();
  });

  carousel.addEventListener('mouseenter', stopAuto); // остановка при наведении курсора
  carousel.addEventListener('mouseleave', startAuto); // заново запускаем цикл, когда кусор убирают со слайдера
});