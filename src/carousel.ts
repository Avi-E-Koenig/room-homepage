// APG carousel (https://www.w3.org/WAI/ARIA/apg/patterns/carousel/), without
// auto-rotation: Previous / Next buttons, Left / Right arrow keys while focus
// is on those buttons, wrapping from the last slide to the first and back.
// The HTML marks slide 1 active, so without JavaScript the page shows slide 1.
const carousel = document.querySelector<HTMLElement>('[data-carousel]');

if (carousel) setUpCarousel(carousel);

function setUpCarousel(root: HTMLElement): void {
  const slides = [...root.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const images = [...root.querySelectorAll<HTMLElement>('[data-carousel-image]')];
  const controls = root.querySelector<HTMLElement>('[data-carousel-controls]');
  const previous = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const statusEl = root.querySelector<HTMLElement>('[data-carousel-status]');
  if (!controls || !previous || !next || !statusEl || slides.length === 0) return;
  const status: HTMLElement = statusEl; // narrowed once, so show() can use it

  let current = Math.max(
    0,
    slides.findIndex((slide) => slide.dataset.state === 'active'),
  );

  function show(index: number): void {
    // Wrap both ways: -1 → last slide, length → first slide
    current = (index + slides.length) % slides.length;
    const setState = (el: HTMLElement, i: number): void => {
      el.dataset.state = i === current ? 'active' : 'inactive';
    };
    slides.forEach(setState);
    images.forEach(setState);

    // One short polite announcement instead of reading the whole slide
    const title = slides[current]?.querySelector('h2')?.textContent ?? '';
    status.textContent = `Slide ${current + 1} of ${slides.length}: ${title}`;
  }

  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));

  // Arrows only on the buttons: on a slide's "Shop now" link they would hide
  // that slide (visibility: hidden) under focus and drop focus to <body>
  controls.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return; // keep browser shortcuts (Alt+← = back)
    if (event.key === 'ArrowLeft') show(current - 1);
    else if (event.key === 'ArrowRight') show(current + 1);
    else return;
    event.preventDefault();
  });

  controls.hidden = false;
}
