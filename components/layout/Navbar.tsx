'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, Menu, X, Zap } from 'lucide-react';
import { personalInfo } from '@/data/resume';
import Logo from '../ui/Logo';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('yellow');
    else setTheme('dark');
  };

  const themeIcon =
    theme === 'dark' ? <Sun size={18} /> :
      theme === 'yellow' ? <Moon size={18} /> :
        <Zap size={18} />;

  const themeLabel =
    theme === 'dark' ? 'Switch to light mode' :
      theme === 'yellow' ? 'Switch to dark mode' :
        'Switch to yellow mode';

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3 backdrop-blur-xl border-b' : 'py-5'
        }`}
      style={{
        backgroundColor: scrolled ? 'var(--bg-primary)' : 'transparent',
        borderColor: scrolled ? 'var(--border)' : 'transparent',
      }}
    >
      <nav className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between'>
        {/* Logo */}
        <a
          href='#'
          aria-label='Go to top'
          className='transition-opacity hover:opacity-80 flex items-center'
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <Logo />
        </a>

        {/* Desktop nav */}
        <ul className='hidden md:flex items-center gap-8'>
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className='text-sm font-medium transition-colors hover:text-[var(--accent)] cursor-pointer'
                style={{ color: 'var(--text-secondary)' }}
                aria-label={`Navigate to ${link.label}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className='flex items-center gap-3'>
          {mounted && (
            <button
              onClick={cycleTheme}
              className='p-2 rounded-lg transition-all hover:bg-[var(--bg-secondary)] focus-visible:outline-2'
              style={{ color: 'var(--text-secondary)' }}
              aria-label={themeLabel}
              id='theme-toggle'
            >
              {themeIcon}
            </button>
          )}

          <a
            href={`mailto:${personalInfo.email}`}
            className='hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90 active:scale-95'
            style={{
              background: 'var(--accent)',
              color: '#fff',
            }}
            id='nav-hire-me'
          >
            Hire Me
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className='md:hidden p-2 rounded-lg transition-colors hover:bg-[var(--bg-secondary)]'
            style={{ color: 'var(--text-secondary)' }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            id='mobile-menu-toggle'
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className='md:hidden absolute top-full left-0 right-0 border-b shadow-xl'
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: 'var(--border)',
          }}
        >
          <ul className='max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1'>
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className='w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)]'
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className='mt-2 pt-2 border-t border-[var(--border)]'>
              <a
                href={`mailto:${personalInfo.email}`}
                className='block text-center px-4 py-3 rounded-lg text-sm font-semibold'
                style={{ background: 'var(--accent)', color: '#fff' }}
                onClick={() => setMenuOpen(false)}
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
