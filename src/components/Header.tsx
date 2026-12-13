import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import pages from '../data/site-pages.json';
import { business } from '../data/business';
import { pathFor } from '../lib/paths';

type HeaderProps = { activeSlug: string };

export function Header({ activeSlug }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <div className="concept-bar">
        <div className="concept-bar-inner page-container">
          <span><i aria-hidden="true" />Independent concept · source checked {business.sourceChecked}</span>
          <a href={business.phoneHref}><Phone size={13} aria-hidden="true" /> Call {business.phoneDisplay}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="header-inner page-container">
          <a className="brand-lockup" href={pathFor('')} aria-label="Planet Hollywood Las Vegas proposed visitor guide, home">
            <span className="brand-mark" aria-hidden="true"><b>P</b><i>H</i></span>
            <span className="brand-type"><strong>PLANET<br />HOLLYWOOD</strong><small>LAS VEGAS</small></span>
          </a>
          <nav className={`primary-nav ${menuOpen ? 'is-open' : ''}`} id="primary-navigation" aria-label="Primary navigation" data-open={menuOpen}>
            {pages.map((page) => (
              <a
                key={page.slug || 'overview'}
                href={pathFor(page.slug)}
                aria-current={page.slug === activeSlug ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {page.label}
              </a>
            ))}
            <a className="mobile-menu-contact" href={business.phoneHref} onClick={() => setMenuOpen(false)}>
              <Phone size={16} aria-hidden="true" /> Call {business.phoneDisplay}
            </a>
          </nav>
          <a className="header-official" href={business.officialWebsite} target="_blank" rel="noreferrer noopener">
            <span>Official site</span><ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </header>
    </>
  );
}
