'use client';

import { useState, useEffect } from 'react';
import styles from './Header.module.css';

const navLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume',   href: '#resume' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Contact',  href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState('home');
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'projects', 'resume', 'skills', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <div className={styles.inner}>
        {/* Logo */}
        <a
          href="#home"
          className={styles.logo}
          onClick={(e) => { e.preventDefault(); handleNav('#home'); }}
          aria-label="Hemant Agrawal - Home"
        >
          <span className={styles.logoPrompt}>~/</span>
          <span className={styles.logoName}>hemant</span>
          <span className={styles.logoCursor} aria-hidden="true" />
        </a>

        {/* Desktop Nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList} role="list">
            {navLinks.map(({ label, href }) => {
              const id = href.replace('#', '');
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={`${styles.navLink} ${active === id ? styles.navLinkActive : ''}`}
                    onClick={(e) => { e.preventDefault(); handleNav(href); }}
                    aria-current={active === id ? 'page' : undefined}
                  >
                    <span className={styles.bracket} aria-hidden="true">{'<'}</span>
                    {label}
                    <span className={styles.bracket} aria-hidden="true">{'/>'}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Status Indicator */}
        <div className={styles.statusBadge} aria-label="Available for work">
          <span className={styles.statusDot} aria-hidden="true" />
          <span className={styles.statusText}>Available to hire</span>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navLinks.map(({ label, href }) => {
          const id = href.replace('#', '');
          return (
            <a
              key={href}
              href={href}
              className={`${styles.mobileLink} ${active === id ? styles.mobileLinkActive : ''}`}
              onClick={(e) => { e.preventDefault(); handleNav(href); }}
            >
              <span className={styles.mobileLinkPrompt}>$</span>
              {label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
