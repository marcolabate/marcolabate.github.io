'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import styles from './Layout.module.css';

const navItems: ReadonlyArray<{ href: string; homeAnchor?: string; label: string }> = [
  { href: '/#journey', homeAnchor: '#journey', label: 'Journey' },
  { href: '/selected-work/', homeAnchor: '#work', label: 'Selected work' },
  { href: '/qa-evidence/', homeAnchor: '#method', label: 'How I test' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const overHero = isHome && !scrolled && !open;

  const headerClass = [
    styles.header,
    overHero ? styles.headerOnHero : styles.headerScrolled,
  ].join(' ');

  return (
    <header className={headerClass}>
      <div className={`shell ${styles.headerInner}`}>
        <a
          href="/"
          className={`focus-ring ${styles.brand}`}
          aria-label="Marco Labate home"
          onClick={() => setOpen(false)}
        >
          <span>Marco Labate</span>
          <span className={styles.brandDot} aria-hidden="true" />
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          {navItems.map(({ href, homeAnchor, label }) => {
            const target = isHome && homeAnchor ? homeAnchor : href;
            const isCurrent = isHome && homeAnchor ? hash === homeAnchor : normalizedPath === href;
            return (
              <a
                key={href}
                href={target}
                className={`focus-ring ${styles.navLink}`}
                aria-current={isCurrent ? (isHome && homeAnchor ? 'location' : 'page') : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className={styles.controls}>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className={`focus-ring ${styles.iconButton} ${styles.menuButton}`}
            aria-controls="mobile-primary-nav"
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-primary-nav"
        className={styles.mobileNav}
        aria-label="Mobile primary"
        hidden={!open}
      >
        <div className={`shell ${styles.mobileNavList}`}>
          {navItems.map(({ href, homeAnchor, label }) => {
            const target = isHome && homeAnchor ? homeAnchor : href;
            const isCurrent = normalizedPath === href;
            return (
              <a
                key={href}
                href={target}
                className="focus-ring"
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
