(() => {
  const hero = document.querySelector('.rp-showcase');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('[data-slide]')];
  const jumps = [...hero.querySelectorAll('[data-jump]')];
  const pause = hero.querySelector('[data-pause]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 6000;
  let index = 0;
  let timer;
  let deadline;
  let remaining = interval;
  let stopped = false;
  let hovering = false;
  let explicitPlay = false;
  let visible = true;

  function schedule() {
    if (timer !== undefined) {
      remaining = Math.max(0, deadline - performance.now());
      clearTimeout(timer);
      timer = undefined;
    }
    const reading = hovering || hero.contains(document.activeElement);
    const paused = stopped || (!explicitPlay && reading)
      || reduced.matches || document.hidden || !visible;
    hero.classList.toggle('is-paused', paused);
    pause.hidden = reduced.matches;
    if (paused) return;
    deadline = performance.now() + remaining;
    timer = setTimeout(() => select((index + 1) % slides.length), remaining);
  }

  function select(next) {
    clearTimeout(timer);
    timer = undefined;
    remaining = interval;
    index = next;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.inert = !active;
      slide.setAttribute('aria-hidden', String(!active));
      jumps[i].setAttribute('aria-current', String(active));
    });
    schedule();
  }

  jumps.forEach((button, i) => button.addEventListener('click', () => select(i)));
  pause.addEventListener('click', () => {
    stopped = !stopped;
    explicitPlay = !stopped;
    pause.setAttribute('aria-label', stopped ? pause.dataset.playLabel : pause.dataset.pauseLabel);
    pause.querySelector('path').setAttribute('d', stopped ? 'M6 3l13 9-13 9z' : 'M5 3h5v18H5zm9 0h5v18h-5z');
    schedule();
  });
  hero.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { explicitPlay = false; hovering = true; schedule(); }
  });
  hero.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  hero.addEventListener('pointerover', event => {
    if (explicitPlay && !pause.contains(event.target)) { explicitPlay = false; schedule(); }
  });
  hero.addEventListener('focusin', () => { explicitPlay = false; schedule(); });
  hero.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(hero);
  hero.querySelector('.slide-controls').hidden = false;
  schedule();
})();
