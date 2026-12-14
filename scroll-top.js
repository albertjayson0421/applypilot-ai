(() => {
  const button = document.getElementById('scrollToTop');
  const scroller = document.scrollingElement || document.documentElement;
  const update = () => { button.hidden = scroller.scrollTop < 240; };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  new ResizeObserver(update).observe(document.body);
  button.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  });
  update();
})();
