import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import './SmoothScroll.css';

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dispose: (() => void) | undefined;

    const configure = () => {
      dispose?.();
      dispose = undefined;
      if (preference.matches) return;

      const lenis = new Lenis({
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.09,
        wheelMultiplier: 0.9,
      });
      let frame = 0;
      const tick = (time: number) => {
        lenis.raf(time);
        frame = window.requestAnimationFrame(tick);
      };
      const synchronizeLock = () => {
        if (document.body.style.overflow === 'hidden') lenis.stop();
        else lenis.start();
      };
      const visibility = () => {
        window.cancelAnimationFrame(frame);
        if (!document.hidden) frame = window.requestAnimationFrame(tick);
      };
      const observer = new MutationObserver(synchronizeLock);
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['style'],
      });
      synchronizeLock();
      visibility();

      const navigate = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          lenis.isStopped
        )
          return;
        const link =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>('a[href]')
            : null;
        if (
          !link ||
          link.hasAttribute('download') ||
          (link.target && link.target !== '_self')
        )
          return;
        const url = new URL(link.href, window.location.href);
        if (
          url.origin !== location.origin ||
          url.pathname !== location.pathname ||
          url.search !== location.search ||
          !url.hash
        )
          return;
        let target: HTMLElement | null;
        try {
          target = document.getElementById(
            decodeURIComponent(url.hash.slice(1))
          );
        } catch {
          return;
        }
        if (!target) return;
        event.preventDefault();
        if (location.hash !== url.hash)
          window.history.pushState(null, '', url.hash);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        const offset =
          parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop
          ) || 0;
        lenis.scrollTo(target, { offset: -offset });
      };
      document.addEventListener('click', navigate);
      document.addEventListener('visibilitychange', visibility);
      dispose = () => {
        window.cancelAnimationFrame(frame);
        observer.disconnect();
        document.removeEventListener('click', navigate);
        document.removeEventListener('visibilitychange', visibility);
        lenis.destroy();
      };
    };
    configure();
    preference.addEventListener('change', configure);
    return () => {
      preference.removeEventListener('change', configure);
      dispose?.();
    };
  }, []);
  return null;
}
