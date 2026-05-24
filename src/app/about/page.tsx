import { FiTarget, FiEye, FiAward } from "react-icons/fi";

export default function AboutPage() {
  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>About <span className="text-primary-gradient">Jybli</span></h1>
          <p className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            A next-generation staffing agency dedicated to redefining workforce solutions in Saudi Arabia and beyond.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div>
              <h2>Our <span className="text-primary-gradient">Story</span></h2>
              <p className="color-muted mt-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                Born from the vision to elevate the standard of hospitality and corporate experiences in Saudi Arabia, Jybli emerged as a response to the growing demand for highly skilled, reliable, and premium front-line personnel.
              </p>
              <p className="color-muted mt-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                We noticed a gap in the market for a tech-enabled agency that doesn't just provide bodies, but rather delivers curated professionals who embody the brands they represent. Today, we are proud to power some of the Kingdom's most prestigious events and corporate environments.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ padding: '3rem', background: 'linear-gradient(135deg, rgba(123, 63, 185, 0.2) 0%, rgba(255, 201, 0, 0.05) 100%)' }}>
                 <div className="grid grid-2 grid-gap-2">
                    <div className="text-center">
                      <h2 className="color-primary mb-2">2020</h2>
                      <p className="color-muted">Founded</p>
                    </div>
                    <div className="text-center">
                      <h2 className="color-primary mb-2">10k+</h2>
                      <p className="color-muted">Talent Network</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="grid grid-2">
            <div className="glass-card" style={{ borderColor: 'rgba(123, 63, 185, 0.3)' }}>
              <FiTarget size={40} className="color-primary mb-4" />
              <h3>Our Mission</h3>
              <p className="color-muted">
                To seamlessly connect world-class talent with elite opportunities, utilizing technological innovation and rigorous standards to ensure every interaction is executed phenomenally.
              </p>
            </div>
            <div className="glass-card" style={{ borderColor: 'rgba(255, 201, 0, 0.3)' }}>
              <FiEye size={40} className="color-secondary mb-4" />
              <h3>Our Vision</h3>
              <p className="color-muted">
                To be the undisputed leader in premium workforce solutions across the MENA region, synonymous with excellence, reliability, and unparalleled luxury service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2 className="mb-6">Leadership <span className="text-primary-gradient">Team</span></h2>
          <div className="grid grid-3 mt-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="glass-card" style={{ padding: '2rem' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--surface) 0%, var(--primary) 100%)', margin: '0 auto 1.5rem', border: '2px solid var(--border)' }}></div>
                <h4>Executive Name</h4>
                <p className="color-primary mb-4">Co-Founder & Director</p>
                <p className="color-muted" style={{ fontSize: '0.9rem' }}>Driving innovation and excellence within Jybli's strategic operations.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
