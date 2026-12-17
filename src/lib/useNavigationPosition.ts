import { useEffect, useState, type RefObject } from 'react';

// Check the lower sections first to find the last one that reached the navbar.
const homeSections = [
  { id: 'contact', href: '/#contact' },
  { id: 'testimonials', href: '/#testimonials' },
  { id: 'services', href: '/#services' },
  { id: 'accommodations', href: '/search' },
];

const alignmentTolerance = 2;

export function useNavigationPosition(pathname: string, headerRef: RefObject<HTMLElement | null>) {
  const [activeHomeLink, setActiveHomeLink] = useState('/');
  const [overHero, setOverHero] = useState(pathname === '/' || pathname === '/senti-lavalleja');
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    let main: HTMLElement | null = null;
    let hero: Element | null = null;
    let sections: { element: HTMLElement | null; href: string }[] = [];
    let sectionObserver: IntersectionObserver | undefined;
    let anchor: { target: HTMLElement; documentTop: number; scrollTop: number } | undefined;
    let anchorFrame = 0;
    let idleTimer = 0;
    let scrollPadding = 0;
    let sectionLine = 0;

    function updateLocation() {
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      setOverHero(Boolean(hero && hero.getBoundingClientRect().bottom >= headerHeight));
      const section = sections.find(({ element }) =>
        element && element.getBoundingClientRect().top <= sectionLine
      );
      setActiveHomeLink(section?.href ?? '/');
    }

    function alignAnchor(target: HTMLElement) {
      if (Math.abs(target.getBoundingClientRect().top - scrollPadding) > alignmentTolerance) {
        target.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'instant' });
      }
      const scrollTop = window.scrollY;
      anchor = { target, scrollTop, documentTop: target.getBoundingClientRect().top + scrollTop };
    }

    function followHash() {
      anchor = undefined;
      const target = document.getElementById(window.location.hash.slice(1));
      if (target?.matches('section') && main?.contains(target)) alignAnchor(target);
      updateLocation();
    }

    function observeSections() {
      const root = document.documentElement;
      const viewportHeight = Math.max(1, root.clientHeight);
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      scrollPadding = Number.parseFloat(getComputedStyle(root).scrollPaddingBlockStart) || headerHeight;
      sectionLine = Math.min(Math.max(headerHeight, scrollPadding) + 4, viewportHeight - 1);

      sectionObserver?.disconnect();
      sectionObserver = new IntersectionObserver(updateLocation, {
        rootMargin: `-${sectionLine}px 0px -${viewportHeight - sectionLine - 1}px 0px`,
      });
      if (hero) sectionObserver.observe(hero);
      for (const { element } of sections) {
        if (element) sectionObserver.observe(element);
      }

      if (anchor) alignAnchor(anchor.target);
      updateLocation();
    }

    const layoutObserver = new ResizeObserver(() => {
      // The catalog and reviews can grow after the browser has followed the fragment.
      if (anchor) alignAnchor(anchor.target);
      updateLocation();
    });

    function observePage() {
      const nextMain = document.getElementById('main-content');
      if (!nextMain || nextMain === main) return;

      main = nextMain;
      hero = main.querySelector('.camp-page-hero');
      sections = pathname === '/' ? homeSections.map(({ id, href }) => ({
        element: document.getElementById(id),
        href,
      })) : [];
      anchor = undefined;
      layoutObserver.disconnect();
      layoutObserver.observe(main);
      observeSections();
      followHash();
    }

    function handleAnchorClick(event: MouseEvent) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link?.hash || link.origin !== location.origin || link.pathname !== location.pathname || link.target === '_blank') return;

      window.cancelAnimationFrame(anchorFrame);
      anchorFrame = window.requestAnimationFrame(() => {
        if (location.href === link.href) followHash();
      });
    }

    function handleScroll() {
      // A scroll with no layout change means the visitor moved away from the fragment.
      if (anchor && Math.abs(window.scrollY - anchor.scrollTop) > alignmentTolerance) {
        const documentTop = anchor.target.getBoundingClientRect().top + window.scrollY;
        if (Math.abs(documentTop - anchor.documentTop) <= alignmentTolerance) anchor = undefined;
      }

      if (!idleTimer) setScrolling(true);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        idleTimer = 0;
        setScrolling(false);
        updateLocation();
      }, 160);
    }

    setScrolling(false);
    observePage();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', observeSections);
    window.addEventListener('hashchange', followHash);
    document.addEventListener('click', handleAnchorClick, true);
    document.addEventListener('astro:page-load', observePage);

    return () => {
      window.cancelAnimationFrame(anchorFrame);
      window.clearTimeout(idleTimer);
      sectionObserver?.disconnect();
      layoutObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', observeSections);
      window.removeEventListener('hashchange', followHash);
      document.removeEventListener('click', handleAnchorClick, true);
      document.removeEventListener('astro:page-load', observePage);
    };
  }, [pathname, headerRef]);

  return { activeHomeLink, overHero, scrolling };
}
