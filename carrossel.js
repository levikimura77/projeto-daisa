const carousel = document.querySelector('.hero-meal');
const slideWindow = carousel.querySelector('.hero-slides');
const carouselItems = daisa.categories.flatMap((category) => category.items)
  .filter((item) => !item.outOfStock && item.photo);

if (carouselItems.length) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const slideDuration = 3500;
  let currentSlide = slideWindow.firstElementChild;
  let selectedIndex = Math.max(0, carouselItems.findIndex((item) =>
    item.photo.src === currentSlide.querySelector('img').getAttribute('src')));
  let onScreen = !('IntersectionObserver' in window);
  let loadingSlide = false;
  let timer;

  function makeSlide(item) {
    const slide = document.createElement('figure');
    slide.className = 'hero-slide';
    const photo = new Image(item.photo.width, item.photo.height);
    photo.alt = item.photo.alt === item.name ? '' : item.photo.alt;
    photo.src = item.photo.src;
    const caption = document.createElement('figcaption');
    const name = document.createElement('span');
    name.textContent = item.name;
    caption.append(name);
    slide.append(photo, caption);
    return slide;
  }

  function schedule() {
    clearTimeout(timer);
    if (onScreen && !document.hidden && !reducedMotion.matches && !loadingSlide) {
      timer = setTimeout(showNextSlide, slideDuration);
    }
  }

  async function showNextSlide() {
    loadingSlide = true;
    const nextIndex = (selectedIndex + 1) % carouselItems.length;
    const nextSlide = makeSlide(carouselItems[nextIndex]);
    const image = nextSlide.querySelector('img');

    try {
      await image.decode();
    } catch {
      // The product name remains readable if the image fails to load.
    }
    loadingSlide = false;
    if (!onScreen || document.hidden || reducedMotion.matches) return;

    slideWindow.append(nextSlide);
    const previousSlide = currentSlide;
    currentSlide = nextSlide;
    selectedIndex = nextIndex;
    previousSlide.setAttribute('aria-hidden', 'true');

    if (!nextSlide.animate) {
      previousSlide.remove();
    } else {
      const timings = { duration: 280, easing: 'cubic-bezier(.23, 1, .32, 1)' };
      previousSlide.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-100%)' },
      ], timings).finished.then(() => previousSlide.remove(), () => {});
      nextSlide.animate([
        { transform: 'translateX(100%)' },
        { transform: 'translateX(0)' },
      ], timings);
    }

    schedule();
  }

  const initialItem = carouselItems[selectedIndex];
  currentSlide.querySelector('figcaption span').textContent = initialItem.name;
  if (currentSlide.querySelector('img').getAttribute('src') !== initialItem.photo.src) {
    currentSlide = makeSlide(initialItem);
    slideWindow.replaceChildren(currentSlide);
  }

  if (carouselItems.length > 1) {
    reducedMotion.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        schedule();
      }, { threshold: 0.25 }).observe(carousel);
    }
    schedule();
  }
}
