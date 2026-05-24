"use client";

import Link from 'next/link';
import { FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { useLanguage } from '@/components/LanguageProvider';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-top-section">
        <div className="footer-newsletter">
          <h2>{t('footer.newsletterTitle')}</h2>
          <p className="color-muted mt-2 mb-4">{t('footer.newsletterText')}</p>
          <form className="newsletter-form">
            <input type="email" placeholder={t('footer.newsletterPlaceholder')} className="newsletter-input" />
            <button type="submit" className="btn btn-primary newsletter-btn">{t('footer.subscribe')}</button>
          </form>
        </div>

        <div className="footer-links-wrapper">
          <div className="footer-links">
            <h3>{t('footer.company')}</h3>
            <ul>
              <li><Link href="/about">{t('footer.aboutUs')}</Link></li>
              <li><Link href="#">{t('footer.careers')}</Link></li>
              <li><Link href="#">{t('footer.press')}</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>{t('footer.navigation')}</h3>
            <ul>
              <li><Link href="/services">{t('footer.services')}</Link></li>
              <li><Link href="/industries">{t('footer.industries')}</Link></li>
              <li><Link href="/talent-pool">{t('footer.talent')}</Link></li>
              <li><Link href="/contact">{t('footer.contact')}</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>{t('footer.support')}</h3>
            <ul>
              <li><Link href="#">{t('footer.helpCenter')}</Link></li>
              <li><Link href="#">{t('footer.returns')}</Link></li>
              <li><Link href="#">{t('footer.privacyPolicy')}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer-middle-section">
        <p className="copyright">{t('footer.copyright')}</p>
        <div className="legal-links">
          <Link href="#">{t('footer.privacyPolicy')}</Link>
          <Link href="#">{t('footer.termsOfService')}</Link>
          <Link href="#">{t('footer.cookiePolicy')}</Link>
        </div>
      </div>

      <div className="footer-giant-text">
        Jybli
      </div>
    </footer>
  );
}
