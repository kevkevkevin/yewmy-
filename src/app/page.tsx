"use client";

import Link from "next/link";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./page.module.css";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className={styles.pageWrapper}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroGrid}>

            {/* Left Large Image */}
            <div className={styles.heroLeft} data-aos="fade-up">
              <img src="https://blogbaladi.com/wp-content/uploads/2024/03/riad.png" alt="Premium Staffing" className={styles.heroImgMain} />
              <Link href="/services" className={`btn btn-primary ${styles.heroBtnFloating}`}>
                View Services <FiArrowUpRight />
              </Link>
            </div>

            {/* Right Side Stack */}
            <div className={styles.heroRight}>

              <div className={styles.heroCardLight} data-aos="fade-left" data-aos-delay="100">
                <div className={styles.cardLightContent}>
                  <p className={styles.cardLabel}>{t('home.exclusive')}</p>
                  <h2>{t('home.heroTitle1')}<br />{t('home.heroTitle2')}<br />{t('home.heroTitle3')}</h2>
                </div>
                <img src="/images/event_staff.png" alt="Staffing" className={styles.cardLightImg} />
                <Link href="/about" className={styles.iconBtnFloating}>
                  <FiArrowUpRight />
                </Link>
              </div>

              <div className={styles.heroCardDark} data-aos="fade-left" data-aos-delay="200">
                <h2>{t('home.heroDarkTitle')}</h2>
                <p>{t('home.heroDarkText')}</p>
                <Link href="/hire-staff" className="btn btn-primary" style={{ background: '#fff', color: '#000', marginTop: 'auto', alignSelf: 'flex-start' }}>
                  {t('home.hireStaff')} <FiArrowUpRight />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className={styles.quoteSection}>
        <div className="container">
          <div className={styles.quoteContent} data-aos="fade-up">
            <h2 className={styles.quoteText}>
              &ldquo;{t('home.quote1')} <span className={styles.inlineImage} style={{ backgroundImage: 'url(/images/tech_crew.png)' }}></span> {t('home.quote2')} <span className={styles.inlineImage} style={{ backgroundImage: 'url(/images/retail_staff.png)' }}></span> {t('home.quote3')}&rdquo;
            </h2>
            <div className={styles.quoteSubtext}>
              <p>{t('home.quoteText')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className={styles.bentoSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>{t('home.bentoTitle')}</h2>
            <p>{t('home.bentoDesc')}</p>
          </div>

          <div className={styles.bentoGrid}>
            <div className={styles.bentoCardLight} data-aos="fade-up" data-aos-delay="0">
              <img src="/images/event_staff.png" alt="Event Staffing" />
              <div className={styles.bentoContent}>
                <h3>{t('home.service1Title')}</h3>
                <p>{t('home.service1Text')}</p>
              </div>
              <Link href="/services" className={styles.iconBtnAbsolute}>
                <FiArrowUpRight />
              </Link>
            </div>

            <div className={styles.bentoCardLight} data-aos="fade-up" data-aos-delay="100">
              <img src="/images/tech_crew.png" alt="Corporate" />
              <div className={styles.bentoContent}>
                <h3>{t('home.service2Title')}</h3>
                <p>{t('home.service2Text')}</p>
              </div>
              <Link href="/services" className={styles.iconBtnAbsolute}>
                <FiArrowUpRight />
              </Link>
            </div>

            <div className={styles.bentoCardDark} data-aos="fade-left" data-aos-delay="200">
              <h3>{t('home.service3Title')}</h3>
              <p>{t('home.service3Text')}</p>
              <Link href="/talent-pool" className="btn" style={{ background: '#fff', color: '#000', marginTop: 'auto', alignSelf: 'flex-start', borderRadius: '50px', padding: '0.6rem 1.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                {t('home.exploreTalent')} <FiArrowUpRight />
              </Link>
            </div>

            <div className={styles.bentoCardLarge} data-aos="fade-up" data-aos-delay="300">
              <img src="/images/retail_staff.png" alt="Luxury Retail" />
              <div className={styles.bentoContentLarge}>
                <h2>{t('home.service4Title')}</h2>
                <p>{t('home.service4Text')}</p>
                <Link href="/services" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
                  {t('home.viewDetails')} <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Full Image Section / CTA */}
      <section className={styles.bottomSection}>
        <div className="container">
          <div className={styles.bottomImageWrapper} data-aos="zoom-in">
            <img src="https://www.arabnews.com/sites/default/files/styles/n_670_395/public/2022/12/30/3608086-1388731297.jpg?itok=U6DdiIIf" alt="Jybli Staffing" className={styles.bottomImg} />
            <div className={styles.bottomOverlay}>
              <div className={styles.bottomOverlayContent}>
                <h2 className={styles.bottomTitle}>{t('home.ctaTitle')}</h2>
                <p className={styles.bottomText}>{t('home.ctaText')}</p>
                <Link href="/hire-staff" className="btn btn-primary" style={{ background: '#fff', color: '#000', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                  {t('home.submitQuote')} <FiArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
