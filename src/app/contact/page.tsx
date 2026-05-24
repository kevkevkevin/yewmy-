"use client";

import { FiMapPin, FiMail, FiPhone, FiMessageCircle, FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>{t('contact.title')} <span className="text-primary-gradient">{t('contact.titleSpan')}</span></h1>
          <p className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '4rem' }}>
            
            {/* Contact Details */}
            <div>
              <h2 className="mb-6">{t('contact.globalHQ')}</h2>
              
              <div className="glass-card mb-6" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '1rem', background: 'var(--surface-hover)', borderRadius: '12px', color: 'var(--primary)' }}>
                  <FiMapPin size={24} />
                </div>
                <div>
                  <h4 className="mb-2">{t('contact.riyadhOffice')}</h4>
                  <p className="color-muted">{t('contact.riyadhAddress1')}<br />{t('contact.riyadhAddress2')}<br />{t('contact.riyadhAddress3')}</p>
                </div>
              </div>

              <div className="glass-card mb-6" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '1rem', background: 'var(--surface-hover)', borderRadius: '12px', color: 'var(--secondary)' }}>
                  <FiPhone size={24} />
                </div>
                <div>
                  <h4 className="mb-2">{t('contact.phoneTitle')}</h4>
                  <p className="color-muted">{t('contact.phoneNum')}</p>
                  <p className="color-muted" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>{t('contact.phoneHours')}</p>
                </div>
              </div>

              <div className="glass-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '1rem', background: 'var(--surface-hover)', borderRadius: '12px', color: 'var(--primary)' }}>
                  <FiMail size={24} />
                </div>
                <div>
                  <h4 className="mb-2">{t('contact.emailTitle')}</h4>
                  <p className="color-muted">{t('contact.emailGen')}</p>
                  <p className="color-muted">{t('contact.emailRec')}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder & Direct Contact */}
            <div>
               <div style={{ width: '100%', height: '300px', background: 'linear-gradient(45deg, #1a1a1a 0%, #2a2a2a 100%)', borderRadius: '16px', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden', marginBottom: '2rem' }}>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', opacity: 0.5 }}>
                     <FiMapPin size={48} className="color-primary mb-4" style={{ margin: '0 auto' }} />
                     <p className="color-muted">{t('contact.mapPlaceholder')}<br />{t('contact.mapSaudi')}</p>
                  </div>
               </div>

               <div className="glass-card text-center" style={{ background: 'linear-gradient(135deg, rgba(123, 63, 185, 0.1) 0%, rgba(18, 18, 18, 0) 100%)' }}>
                  <h3 className="mb-4">{t('contact.immediate')}</h3>
                  <a href="https://wa.me/966500000000" target="_blank" rel="noreferrer" className="btn btn-primary mt-2">
                     <FiMessageCircle /> {t('contact.whatsapp')}
                  </a>
                  
                  <div style={{ margin: '2rem 0', height: '1px', background: 'var(--border)' }}></div>
                  
                  <h4 className="mb-4" style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{t('contact.follow')}</h4>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                     <a href="#" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text)' }}><FiInstagram /></a>
                     <a href="#" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text)' }}><FiLinkedin /></a>
                     <a href="#" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text)' }}><FiTwitter /></a>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
