"use client";

import Link from 'next/link';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function TalentShowcase() {
  const [talents, setTalents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper function to map detailed roles to high-level categories
  const getCategory = (skill: string) => {
    if (skill.includes("Host") || skill.includes("Promoter")) return "Hospitality";
    if (skill.includes("Audio") || skill.includes("Technical")) return "Technical";
    if (skill.includes("Retail")) return "Retail";
    return "Corporate";
  };

  useEffect(() => {
    const q = query(collection(db, "applicants"), where("status", "==", "Approved"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTalents(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1 data-aos="fade-up">Jybli <span className="text-primary-gradient">Talent Pool</span></h1>
          <p data-aos="fade-up" data-aos-delay="100" className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            Discover our curated network of Saudi Arabia’s most exceptional high-end professionals.
          </p>
          <div data-aos="fade-up" data-aos-delay="200" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <Link href="/hire-staff" className="btn btn-primary">Hire Top Talent <FiArrowRight /></Link>
            <Link href="/talent-pool/join" className="btn btn-outline">Join the Pool</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
           {loading ? (
              <div className="text-center py-8">
                 <p className="color-muted">Loading live talent roster...</p>
              </div>
           ) : talents.length === 0 ? (
              <div className="text-center py-8">
                 <p className="color-muted">No approved talent available at the moment. Hit "Join the Pool" to be the first!</p>
              </div>
           ) : (
             <div className="grid grid-4 text-left">
                {talents.map((talent, i) => (
                  <div key={talent.id} className="glass-card" style={{ padding: 0 }} data-aos="fade-up" data-aos-delay={i * 100}>
                     <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 1rem', border: '2px solid var(--primary)' }}>
                            <img src={talent.profilePicUrl || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"} alt={talent.firstName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <h3 className="text-center" style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{talent.firstName} {talent.lastName[0]}.</h3>
                        <p className="text-center color-primary" style={{ fontSize: '0.9rem', fontWeight: 600 }}>{talent.skill}</p>
                     </div>
                     <div style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="color-muted" style={{ fontSize: '0.8rem', background: 'var(--surface-hover)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                           {getCategory(talent.skill)}
                        </span>
                        <span style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><FiStar className="color-secondary" /> 5.0</span>
                     </div>
                  </div>
                ))}
             </div>
           )}
        </div>
      </section>
    </>
  );
}
