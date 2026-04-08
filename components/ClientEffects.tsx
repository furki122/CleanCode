'use client';

import { useEffect } from 'react';

export function ClientEffects() {
  useEffect(() => {
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('#nav-menu');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroVisual = document.querySelector<HTMLElement>('.hero__visual');
    const heroFx = document.querySelector<HTMLElement>('.heroFx');

    function setMenuOpen(isOpen: boolean) {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navMenu.classList.toggle('is-open', isOpen);
    }

    const cleanupFns: Array<() => void> = [];

    if (!prefersReducedMotion) {
      const targets = document.querySelectorAll('[data-animate]');
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
      );
      targets.forEach((el) => io.observe(el));
      cleanupFns.push(() => io.disconnect());
    }

    if (!prefersReducedMotion && heroVisual) {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY || 0;
          const offset = Math.min(40, y * 0.08);
          const offsetFx = Math.min(50, y * 0.06);
          heroVisual.style.transform = `translateY(${-offset}px)`;
          if (heroFx) {
            heroFx.style.transform = `translateY(${offsetFx}px)`;
          }
          ticking = false;
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      cleanupFns.push(() => window.removeEventListener('scroll', onScroll));
    }

    if (!prefersReducedMotion) {
      const tiltTargets = document.querySelectorAll<HTMLElement>(
        '.feature, .project, .contactCard, .pricingCard',
      );

      const onMove = (e: PointerEvent) => {
        const el = e.currentTarget as HTMLElement;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * 8;
        const rotateX = (0.5 - py) * 8;
        el.style.setProperty('--mx', `${Math.round(px * 100)}%`);
        el.style.setProperty('--my', `${Math.round(py * 100)}%`);
        el.style.transform = `translateY(-3px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      };

      const onLeave = (e: PointerEvent) => {
        const el = e.currentTarget as HTMLElement;
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
        el.style.transform = '';
      };

      tiltTargets.forEach((el) => {
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
      });
      cleanupFns.push(() =>
        tiltTargets.forEach((el) => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        }),
      );
    }

    const onDocClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const clickedInside =
        target.closest('.nav__menu') || target.closest('.nav__toggle') || target.closest('.nav');
      if (!clickedInside) setMenuOpen(false);
    };

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    if (navToggle && navMenu) {
      const onToggleClick = () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!expanded);
      };
      navToggle.addEventListener('click', onToggleClick);
      document.addEventListener('click', onDocClick);
      document.addEventListener('keydown', onKeydown);
      const anchorCleanups: Array<() => void> = [];
      navMenu.querySelectorAll('a[href*="#"]').forEach((a) => {
        const close = () => setMenuOpen(false);
        a.addEventListener('click', close);
        anchorCleanups.push(() => a.removeEventListener('click', close));
      });
      cleanupFns.push(() => {
        navToggle.removeEventListener('click', onToggleClick);
        document.removeEventListener('click', onDocClick);
        document.removeEventListener('keydown', onKeydown);
        anchorCleanups.forEach((fn) => fn());
      });
    }

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

  return null;
}
