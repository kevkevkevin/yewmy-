"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiGlobe } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { useLanguage } from '@/components/LanguageProvider';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t, locale, setLocale } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const links = [
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.industries'), path: '/industries' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.talentPool'), path: '/talent-pool' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const isInnerPage = pathname !== '/';
  const isTransparentInner = isInnerPage && !scrolled;

  return (
    <>
      {/* Announcement Bar 
      <div className="announcement-bar">
        <span>Up to 40% Off Selected Services • Free Consultation on Orders Over $50k • New Talent Just Dropped — Explore Now</span>
      </div>*/}

      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''} ${isTransparentInner ? 'navbar-inner-transparent' : ''}`}>
        <div className="nav-container">
          <Link href="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
            Jybli
          </Link>

          {/* Desktop Menu */}
          <nav className="desktop-nav">
            <ul className="nav-links">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`nav-link ${pathname === link.path ? 'active' : ''}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
                className="lang-toggle"
                style={{ background: 'transparent', border: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', fontWeight: 600 }}
              >
                <FiGlobe /> {locale === 'en' ? 'عربي' : 'EN'}
              </button>
              <Link href="/hire-staff" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: '30px' }}>
                {t('nav.hireStaff')}
              </Link>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {mobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="mobile-nav">
            <ul className="mobile-nav-links">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`mobile-nav-link ${pathname === link.path ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                <Link
                  href="/hire-staff"
                  className="btn btn-primary"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ padding: '1rem 3rem', fontSize: '1.2rem', borderRadius: '50px', width: '100%', textAlign: 'center' }}
                >
                  {t('nav.hireStaff')}
                </Link>
                <button 
                  onClick={() => { setLocale(locale === 'en' ? 'ar' : 'en'); setMobileMenuOpen(false); }}
                  className="lang-toggle"
                  style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: '50px', padding: '0.8rem 2rem', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '1.1rem', marginTop: '1rem' }}
                >
                  <FiGlobe /> {locale === 'en' ? 'عربي' : 'English'}
                </button>
              </li>
              {/* <li style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
                <ThemeToggle />
              </li> */}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
