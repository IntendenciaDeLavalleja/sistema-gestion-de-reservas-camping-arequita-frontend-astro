import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { useStore } from '@nanostores/react';
import { ChevronDown, Compass, Globe, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { $language, initLanguage, setLanguage, type Language } from '../stores/language';
import { $theme, initTheme, toggleTheme } from '../stores/theme';
import { t } from '../i18n/translations';
import { useNavigationPosition } from '../lib/useNavigationPosition';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'es', label: 'Español', flag: '🇺🇾' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
];

type Panel = 'search' | 'language' | 'navigation';

export default function Navbar({ pathname, logoSrc }: { pathname: string; logoSrc: string }) {
  const lang = useStore($language, { ssr: 'initial' });
  const theme = useStore($theme, { ssr: 'initial' });
  const [panel, setPanel] = useState<Panel | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const { activeHomeLink, overHero, scrolling } = useNavigationPosition(pathname, headerRef);
  const linksRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    initLanguage();
    initTheme();
  }, []);

  useEffect(() => {
    setPanel(null);
  }, [pathname]);

  useEffect(() => {
    if (panel === 'search') searchRef.current?.focus();
    if (panel === 'navigation') linksRef.current?.querySelector('a')?.focus();
    if (!panel) return;

    const dismissOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setPanel(null);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [panel]);

  function togglePanel(next: Panel, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setPanel((current) => current === next ? null : next);
  }

  function handleSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) window.location.href = '/search?q=' + encodeURIComponent(query);
  }

  const navLinks = [
    { href: '/', label: t('nav_home', lang) },
    { href: '/search', label: t('nav_accommodations', lang) },
    { href: '/#services', label: t('nav_services', lang) },
    { href: '/#testimonials', label: t('nav_reviews', lang) },
    { href: '/#contact', label: t('nav_contact', lang) },
  ];
  const themeLabel = t(theme === 'emerald' ? 'nav_theme_dark' : 'nav_theme_light', lang);
  const searchOpen = panel === 'search';
  const languageOpen = panel === 'language';
  const navigationOpen = panel === 'navigation';
  const activeLink = pathname === '/' ? activeHomeLink : pathname;

  return (
    <>
      <a href="#main-content" className="camp-skip-link" data-astro-reload>{t('nav_skip', lang)}</a>
      <header
        ref={headerRef}
        className="camp-header"
        data-over-hero={overHero}
        data-scrolling={scrolling}
        data-panel-open={panel !== null}
      >
        <nav className="camp-shell" aria-label={t('nav_primary', lang)}>
          <div className="camp-nav-bar">
            <a href="/" className="camp-brand" onClick={() => setPanel(null)}>
              <span className="camp-brand-icon"><img src={logoSrc} width={31} height={31} alt="" /></span>
              <span className="camp-brand-type">Arequita<span>Camping</span></span>
            </a>

            <ul ref={linksRef} id="camp-nav-links" className="camp-nav-links" data-open={navigationOpen}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={link.href === activeLink ? (link.href === pathname ? 'page' : 'location') : undefined}
                    onClick={() => setPanel(null)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/senti-lavalleja"
                  className="camp-nav-guide"
                  aria-current={pathname === '/senti-lavalleja' ? 'page' : undefined}
                  onClick={() => setPanel(null)}
                >
                  <Compass size={16} aria-hidden="true" /> {t('nav_guide', lang)}
                </a>
              </li>
            </ul>

            <div className="camp-nav-controls">
              <button
                type="button"
                aria-label={t('nav_search', lang)}
                aria-expanded={searchOpen}
                aria-controls="camp-nav-search"
                className="camp-nav-button"
                onClick={(event) => togglePanel('search', event.currentTarget)}
              >
                <Search size={19} aria-hidden="true" />
              </button>

              <div className="camp-language">
                <button
                  type="button"
                  aria-label={t('nav_language', lang) + ': ' + lang.toUpperCase()}
                  aria-expanded={languageOpen}
                  aria-controls="camp-nav-languages"
                  className="camp-nav-button camp-nav-language"
                  onClick={(event) => togglePanel('language', event.currentTarget)}
                >
                  <Globe size={17} aria-hidden="true" />
                  <span>{lang.toUpperCase()}</span>
                  <ChevronDown size={13} aria-hidden="true" className="camp-language-chevron" />
                </button>
                <div className="camp-language-options" id="camp-nav-languages" hidden={!languageOpen}>
                  {languages.map(({ code, label, flag }) => (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={lang === code}
                      onClick={() => {
                        setLanguage(code);
                        setPanel(null);
                        triggerRef.current?.focus();
                      }}
                    >
                      <span aria-hidden="true">{flag}</span>
                      <span lang={code}>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" aria-label={themeLabel} className="camp-nav-button" onClick={toggleTheme}>
                {theme === 'emerald' ? <Moon size={18} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
              </button>

              <button
                type="button"
                aria-label={t('nav_menu', lang)}
                aria-expanded={navigationOpen}
                aria-controls="camp-nav-links"
                className="camp-nav-button camp-nav-menu"
                onClick={(event) => togglePanel('navigation', event.currentTarget)}
              >
                {navigationOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div id="camp-nav-search" className="camp-search-panel" hidden={!searchOpen}>
            <form action="/search" role="search" onSubmit={handleSearch}>
              <label htmlFor="camp-nav-query" className="sr-only">{t('nav_search', lang)}</label>
              <input
                id="camp-nav-query"
                name="q"
                ref={searchRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={t('nav_search_placeholder', lang)}
              />
              <button type="submit" aria-label={t('nav_search', lang)}>
                <Search size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
        </nav>
      </header>
    </>
  );
}
