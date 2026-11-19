import { useEffect } from 'react';

export default function useCharacterReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = [
      ...document.querySelectorAll<HTMLElement>('[data-character-reveal]'),
    ];
    const active = new Set<HTMLElement>();
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      // Finish comfortably before a heading reaches the middle of the screen.
      active.forEach(element => {
        const top = element.getBoundingClientRect().top;
        const progress = Math.min(
          1,
          Math.max(0, (height * 0.9 - top) / (height * 0.34))
        );
        element.style.setProperty(
          '--character-progress',
          preference.matches ? '1' : String(progress)
        );
      });
    };
    const schedule = () => {
      if (!frame && !preference.matches)
        frame = window.requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) active.add(entry.target as HTMLElement);
          else active.delete(entry.target as HTMLElement);
        });
        schedule();
      },
      { rootMargin: '15% 0px', threshold: 0 }
    );
    elements.forEach(element => observer.observe(element));
    const preferenceChanged = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (preference.matches)
        elements.forEach(element =>
          element.style.setProperty('--character-progress', '1')
        );
      else schedule();
    };
    preference.addEventListener('change', preferenceChanged);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener('change', preferenceChanged);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      elements.forEach(element =>
        element.style.removeProperty('--character-progress')
      );
    };
  }, []);
}
