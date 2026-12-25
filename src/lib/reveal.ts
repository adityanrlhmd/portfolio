// Ref callback: the element fades up the first time it scrolls into view. Once done, the
// animation leaves no styles behind, so hover styles on the same element keep working.
export const reveal = (el: HTMLElement | null) => {
  if (
    !el?.animate || // jsdom
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;

  const animation = el.animate(
    [{ opacity: 0, translate: '0 1.5rem', offset: 0 }],
    { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
  );
  animation.pause(); // holds the hidden first frame

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      animation.play();
      observer.disconnect();
    },
    { threshold: 0.15 }
  );
  observer.observe(el);

  return () => {
    observer.disconnect();
    animation.cancel();
  };
};
