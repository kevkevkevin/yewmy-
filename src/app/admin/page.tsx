"use client";

import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FiUsers, FiClock, FiCheckCircle, FiX, FiDownload, FiImage, FiBriefcase } from "react-icons/fi";

export default function AdminDashboard() {
  const [applicants, setApplicants] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'applicants' | 'requests'>('applicants');
  
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [selectedReq, setSelectedReq] = useState<any>(null);
  
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const qApp = query(collection(db, "applicants"), orderBy("appliedAt", "desc"));
    const unsubApp = onSnapshot(qApp, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setApplicants(data);
    }, (error) => console.error("Firestore app error:", error));

    const qReq = query(collection(db, "client_requests"), orderBy("createdAt", "desc"));
    const unsubReq = onSnapshot(qReq, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRequests(data);
      setLoading(false);
    }, (error) => console.error("Firestore req error:", error));

    return () => { unsubApp(); unsubReq(); };
  }, []);

  const handleApprove = async (id: string) => {
    setIsUpdating(true);
    try {
      await updateDoc(doc(db, "applicants", id), { status: "Approved" });
      setSelectedApp((prev: any) => ({ ...prev, status: "Approved" }));
    } catch (err) {
      console.error(err);
      alert("Failed to approve");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdateReqStatus = async (id: string, status: string) => {
    setIsUpdating(true);
    try {
      await updateDoc(doc(db, "client_requests", id), { status });
      setSelectedReq((prev: any) => ({ ...prev, status }));
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>Admin <span className="text-primary-gradient">Dashboard</span></h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
             <button className={`btn ${activeTab === 'applicants' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('applicants')}>
                Talent Pool Applications
             </button>
             <button className={`btn ${activeTab === 'requests' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('requests')}>
                Client Staffing Requests
             </button>
          </div>
          
          {activeTab === 'applicants' && (
            <div className="grid grid-3 mb-8">
              <div className="glass-card text-center">
                <FiUsers size={32} className="color-primary mb-2" style={{ margin: '0 auto' }} />
                <h3>{applicants.length}</h3>
                <p className="color-muted">Total Applicants</p>
              </div>
              <div className="glass-card text-center">
                <FiClock size={32} className="color-secondary mb-2" style={{ margin: '0 auto' }} />
                <h3>{applicants.filter(a => a.status === 'Pending').length}</h3>
                <p className="color-muted">Pending Review</p>
              </div>
              <div className="glass-card text-center">
                <FiCheckCircle size={32} style={{ color: '#4caf50', margin: '0 auto' }} className="mb-2" />
                <h3>{applicants.filter(a => a.status === 'Approved').length}</h3>
                <p className="color-muted">Approved</p>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="grid grid-3 mb-8">
              <div className="glass-card text-center">
                <FiBriefcase size={32} className="color-primary mb-2" style={{ margin: '0 auto' }} />
                <h3>{requests.length}</h3>
                <p className="color-muted">Total Client Requests</p>
              </div>
              <div className="glass-card text-center">
                <FiClock size={32} className="color-secondary mb-2" style={{ margin: '0 auto' }} />
                <h3>{requests.filter(a => a.status === 'New').length}</h3>
                <p className="color-muted">New Requests</p>
              </div>
              <div className="glass-card text-center">
                <FiCheckCircle size={32} style={{ color: '#4caf50', margin: '0 auto' }} className="mb-2" />
                <h3>{requests.filter(a => a.status === 'Closed').length}</h3>
                <p className="color-muted">Closed / Won</p>
              </div>
            </div>
          )}

          <div className="glass-card" style={{ padding: 0, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--surface-hover)', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{activeTab === 'applicants' ? 'Name' : 'Company / Contact'}</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Email</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Phone</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{activeTab === 'applicants' ? 'Role' : 'Requirement'}</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Status</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                   <tr>
                      <td colSpan={6} className="text-center color-muted" style={{ padding: '3rem' }}>
                        Loading data...
                      </td>
                   </tr>
                )}
                
                {!loading && activeTab === 'applicants' && applicants.map(app => (
                  <tr key={app.id} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }} onClick={() => setSelectedApp(app)}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{app.firstName} {app.lastName}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>{app.email}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>{app.phone}</td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--primary)' }}>{app.skill}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        background: app.status === 'Approved' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 201, 0, 0.1)', 
                        color: app.status === 'Approved' ? '#4caf50' : 'var(--secondary)', 
                        padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600
                      }}>
                        {app.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }} onClick={(e) => { e.stopPropagation(); setSelectedApp(app); }}>Review</button>
                    </td>
                  </tr>
                ))}

                {!loading && activeTab === 'requests' && requests.map(req => (
                  <tr key={req.id} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }} onClick={() => setSelectedReq(req)}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{req.company} <span className="color-muted" style={{fontSize: '0.8rem', display: 'block'}}>{req.name}</span></td>
                    <td style={{ padding: '1rem 1.5rem' }}>{req.email}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>{req.phone}</td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--primary)' }}>{req.staffType} ({req.headcount})</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        background: req.status === 'Closed' ? 'rgba(76, 175, 80, 0.1)' : req.status === 'Contacted' ? 'rgba(123, 63, 185, 0.1)' : 'rgba(255, 201, 0, 0.1)', 
                        color: req.status === 'Closed' ? '#4caf50' : req.status === 'Contacted' ? 'var(--primary)' : 'var(--secondary)', 
                        padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600
                      }}>
                        {req.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }} onClick={(e) => { e.stopPropagation(); setSelectedReq(req); }}>Review</button>
                    </td>
                  </tr>
                ))}

                {!loading && ((activeTab === 'applicants' && applicants.length === 0) || (activeTab === 'requests' && requests.length === 0)) && (
                  <tr>
                    <td colSpan={6} className="text-center color-muted" style={{ padding: '3rem' }}>
                      No data found for this category.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* App Review Modal */}
      {selectedApp && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setSelectedApp(null)}>
           <div className="glass-card" style={{ width: '90%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }} onClick={e => e.stopPropagation()}>
              <button 
                 onClick={() => setSelectedApp(null)}
                 style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                 <FiX size={24} />
              </button>
              
              <h2 className="mb-4 text-gradient">{selectedApp.firstName} {selectedApp.lastName}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                 <div>
                    <span className="color-muted" style={{ fontSize: '0.9rem', display: 'block' }}>Email</span>
                    <strong>{selectedApp.email}</strong>
                 </div>
                 <div>
                    <span className="color-muted" style={{ fontSize: '0.9rem', display: 'block' }}>Phone</span>
                    <strong>{selectedApp.phone}</strong>
                 </div>
                 <div>
                    <span className="color-muted" style={{ fontSize: '0.9rem', display: 'block' }}>Primary Role</span>
                    <strong className="color-primary">{selectedApp.skill}</strong>
                 </div>
                 <div>
                    <span className="color-muted" style={{ fontSize: '0.9rem', display: 'block' }}>Date Applied</span>
                    <strong>{new Date(selectedApp.appliedAt).toLocaleString()}</strong>
                 </div>
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                 <h4 className="mb-4">Attachments</h4>
                 <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {selectedApp.cvUrl ? (
                      <a href={selectedApp.cvUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem' }}>
                        <FiDownload /> Review CV
                      </a>
                    ) : <span className="color-muted">No CV attached.</span>}
                    
                    {selectedApp.profilePicUrl ? (
                      <a href={selectedApp.profilePicUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem' }}>
                        <FiImage /> Review Profile Picture
                      </a>
                    ) : <span className="color-muted">No Picture attached.</span>}
                 </div>
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                 <button className="btn btn-outline" onClick={() => setSelectedApp(null)}>Close</button>
                 {selectedApp.status !== "Approved" && (
                   <button className="btn btn-primary" onClick={() => handleApprove(selectedApp.id)} disabled={isUpdating}>
                     {isUpdating ? "Approving..." : "Approve Talent"}
                   </button>
                 )}
              </div>
           </div>
        </div>
      )}

      {/* Req Review Modal */}
      {selectedReq && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setSelectedReq(null)}>
           <div className="glass-card" style={{ width: '90%', maxWidth: '700px', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }} onClick={e => e.stopPropagation()}>
              <button 
                 onClick={() => setSelectedReq(null)}
                 style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                 <FiX size={24} />
              </button>
              
              <h2 className="mb-4 text-gradient">{selectedReq.company}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) 1fr', gap: '2rem', marginBottom: '2rem' }}>
                 <div>
                    <h4 className="mb-2">Client Details</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.95rem' }}>
                      <li><span className="color-muted">Contact:</span> <strong>{selectedReq.name}</strong></li>
                      <li><span className="color-muted">Email:</span> <strong><a href={`mailto:${selectedReq.email}`} className="color-primary">{selectedReq.email}</a></strong></li>
                      <li><span className="color-muted">Phone:</span> <strong><a href={`tel:${selectedReq.phone}`} className="color-primary">{selectedReq.phone}</a></strong></li>
                      <li><span className="color-muted">Submitted:</span> <strong>{new Date(selectedReq.createdAt).toLocaleString()}</strong></li>
                    </ul>
                 </div>
                 
                 <div>
                    <h4 className="mb-2">Staffing Requirement</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.95rem' }}>
                      <li><span className="color-muted">Type:</span> <strong style={{ textTransform: 'capitalize' }}>{selectedReq.staffType}</strong></li>
                      <li><span className="color-muted">Headcount:</span> <strong className="color-primary">{selectedReq.headcount} Personnel</strong></li>
                      <li><span className="color-muted">Dates:</span> <strong>{selectedReq.dates || `${selectedReq.startDate} to ${selectedReq.endDate}`}</strong></li>
                    </ul>
                 </div>
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                 <h4 className="mb-2">Assignment Brief</h4>
                 <div className="form-textarea" style={{ whiteSpace: 'pre-line', cursor: 'default' }}>
                   {selectedReq.details}
                 </div>
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
                 <button className="btn btn-outline" onClick={() => setSelectedReq(null)}>Close</button>
                 
                 {selectedReq.status === "New" && (
                   <button className="btn btn-secondary" onClick={() => handleUpdateReqStatus(selectedReq.id, 'Contacted')} disabled={isUpdating}>
                     {isUpdating ? "Updating..." : "Mark as Contacted"}
                   </button>
                 )}
                 {selectedReq.status !== "Closed" && (
                   <button className="btn btn-primary" onClick={() => handleUpdateReqStatus(selectedReq.id, 'Closed')} disabled={isUpdating}>
                     {isUpdating ? "Updating..." : "Mark Won/Closed"}
                   </button>
                 )}
              </div>
           </div>
        </div>
      )}
    </>
  );
}
