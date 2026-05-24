"use client";

import { useState } from "react";
import { FiAward, FiArrowLeft, FiPaperclip, FiCamera } from "react-icons/fi";
import Link from 'next/link';
import { db, storage } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function JoinTalentPool() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target as HTMLFormElement;
    
    const cvFile = (form.elements.namedItem('cv') as HTMLInputElement).files?.[0];
    const picFile = (form.elements.namedItem('picture') as HTMLInputElement).files?.[0];
    
    let cvUrl = "";
    let profilePicUrl = "";

    try {
      if (cvFile) {
        const cvRef = ref(storage, `cvs/${Date.now()}_${cvFile.name}`);
        const cvSnap = await uploadBytes(cvRef, cvFile);
        cvUrl = await getDownloadURL(cvSnap.ref);
      }

      if (picFile) {
        const picRef = ref(storage, `pictures/${Date.now()}_${picFile.name}`);
        const picSnap = await uploadBytes(picRef, picFile);
        profilePicUrl = await getDownloadURL(picSnap.ref);
      }

      await addDoc(collection(db, "applicants"), {
        firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value,
        lastName: (form.elements.namedItem('lastName') as HTMLInputElement).value,
        email: (form.elements.namedItem('email') as HTMLInputElement).value,
        phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
        skill: (form.elements.namedItem('skill') as HTMLSelectElement).value,
        status: "Pending",
        appliedAt: new Date().toISOString(),
        cvUrl,
        profilePicUrl
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting application: ", error);
      alert("Failed to submit form. Please ensure Firebase configuration and Storage are fully enabled.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>Join Our <span className="text-primary-gradient">Network</span></h1>
          <p className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            Elevate your career by representing the world's leading brands at Saudi Arabia's most prestigious events.
          </p>
          <Link href="/talent-pool" className="btn btn-outline" style={{ display: 'inline-flex', marginTop: '2rem' }}>
             <FiArrowLeft /> Back to Showcase
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="glass-card">
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <h3 className="mb-6">Freelancer Registration</h3>
                
                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input type="text" name="firstName" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input type="text" name="lastName" className="form-input" required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" name="email" className="form-input" required />
                </div>

                <div className="form-group">
                  <label className="form-label">Mobile Number</label>
                  <input type="tel" name="phone" className="form-input" required placeholder="+966" />
                </div>

                <div className="form-group">
                  <label className="form-label">Primary Skill / Role</label>
                  <select name="skill" className="form-input" style={{ appearance: 'none' }} required>
                    <option value="">Select...</option>
                    <option value="Hospitality & Event Hosts">Host / Hostess</option>
                    <option value="Event Promoter">Event Promoter</option>
                    <option value="Audio Engineer">Audio Engineer</option>
                    <option value="Luxury Sales Advisor">Luxury Sales Advisor</option>
                    <option value="Executive Assistant">Executive Assistant</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Upload Profile Picture</label>
                  <div style={{ position: 'relative' }}>
                    <input type="file" name="picture" accept="image/png, image/jpeg" className="form-input" style={{ paddingLeft: '3rem' }} />
                    <FiCamera size={20} className="color-muted" style={{ position: 'absolute', top: '15px', left: '15px' }} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Upload CV (PDF/Word)</label>
                  <div style={{ position: 'relative' }}>
                    <input type="file" name="cv" accept=".pdf,.doc,.docx" className="form-input" style={{ paddingLeft: '3rem' }} />
                    <FiPaperclip size={20} className="color-muted" style={{ position: 'absolute', top: '15px', left: '15px' }} />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn btn-primary w-full" style={{ width: '100%', display: 'block', marginTop: '2rem' }}>
                  {loading ? "Uploading Files & Submitting..." : "Submit Application"}
                </button>
              </form>
            ) : (
              <div className="text-center animate-fade-in" style={{ padding: '3rem 0' }}>
                <FiAward size={64} className="color-secondary mb-6" style={{ margin: '0 auto' }} />
                <h3 className="mb-4">Application Submitted!</h3>
                <p className="color-muted">Welcome to the Jybli orbit. Our onboarding team will review your profile and reach out within 48 hours to schedule a quick virtual interview.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
