"use client";

import { useState } from "react";
import { FiMessageCircle, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function HireStaffPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    staffType: "",
    headcount: "",
    startDate: "",
    endDate: "",
    details: ""
  });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "client_requests"), {
        ...formData,
        status: "New",
        createdAt: Date.now()
      });
      setStep(4); // Success step
    } catch (err) {
      console.error(err);
      alert("Failed to submit request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>Hire <span className="text-primary-gradient">Staff</span></h1>
          <p className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            Request a personalized quote or get in touch directly via WhatsApp for urgent requirements.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="grid" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '3rem' }}>

            {/* Quick Contact Sidebar */}
            <div>
              <div className="glass-card mb-6" style={{ background: 'linear-gradient(180deg, rgba(123, 63, 185, 0.1) 0%, rgba(18, 18, 18, 0) 100%)' }}>
                <h3 className="mb-4">Fast Quote</h3>
                <p className="color-muted mb-6">Need numbers fast? Skip the form and drop us a direct message.</p>
                <a href="https://wa.me/966500000000" target="_blank" rel="noreferrer" className="btn btn-secondary w-full" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                  <FiMessageCircle size={20} /> WhatsApp Us
                </a>
              </div>
              <div className="glass-card">
                <h4 className="mb-2">Need Help?</h4>
                <p className="color-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Our team is available 24/7 to assist with your operational needs.</p>
                <a href="tel:+966500000000" className="color-primary" style={{ fontWeight: '600' }}>+966 50 000 0000</a>
              </div>
            </div>

            {/* Multi-step Form */}
            <div className="glass-card">
              {step < 4 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                  {[1, 2, 3].map((num) => (
                    <div key={num} style={{
                      width: '30%', height: '4px',
                      background: num <= step ? 'var(--primary)' : 'var(--glass-border)',
                      borderRadius: '2px', transition: 'background 0.3s ease'
                    }}></div>
                  ))}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="animate-fade-in">
                    <h3 className="mb-6">Step 1: Contact Details</h3>
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input type="text" className="form-input" required placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company</label>
                      <input type="text" className="form-input" required placeholder="Company Ltd" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
                    </div>
                    <div className="grid grid-2" style={{ gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-input" required placeholder="john@company.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input type="tel" className="form-input" required placeholder="+966 5x xxx xxxx" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <button type="button" onClick={handleNext} className="btn btn-primary">Next <FiArrowRight /></button>

                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-fade-in">
                    <h3 className="mb-6">Step 2: Requirement Profile</h3>
                    <div className="form-group">
                      <label className="form-label">Type of Staff Needed</label>
                      <select className="form-input" style={{ appearance: 'none' }} required value={formData.staffType} onChange={e => setFormData({...formData, staffType: e.target.value})}>
                        <option value="">Select Category...</option>
                        <option value="event">Event Hosts & Promoters</option>
                        <option value="technical">Technical & Production Crew</option>
                        <option value="corporate">Corporate & Retail Staff</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Estimated Headcount</label>
                      <input type="number" className="form-input" required placeholder="e.g. 10" value={formData.headcount} onChange={e => setFormData({...formData, headcount: e.target.value})} />
                    </div>
                    <div className="grid grid-2" style={{ gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Start Date</label>
                        <input type="date" className="form-input" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">End Date</label>
                        <input type="date" className="form-input" required value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="button" onClick={handlePrev} className="btn btn-outline">Back</button>
                      <button type="button" onClick={handleNext} className="btn btn-primary">Next <FiArrowRight /></button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-fade-in">
                    <h3 className="mb-6">Step 3: Additional Details</h3>
                    <div className="form-group">
                      <label className="form-label">Brief Description of Needs</label>
                      <textarea className="form-textarea" rows={5} placeholder="Tell us more about the roles, uniform requirements, language skills..." required value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})}></textarea>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="button" onClick={handlePrev} className="btn btn-outline" disabled={isSubmitting}>Back</button>
                      <button type="submit" className="btn btn-primary text-gradient" style={{ background: 'var(--primary)', color: '#fff' }} disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Request"}
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="animate-fade-in text-center" style={{ padding: '3rem 0' }}>
                    <FiCheckCircle size={64} className="color-primary mb-6" style={{ margin: '0 auto' }} />
                    <h3 className="mb-4">Request Received</h3>
                    <p className="color-muted">Thank you for choosing Jybli. Our team will review your requirements and get back to you with a personalized quote within 24 hours.</p>
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
