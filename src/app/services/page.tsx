import { FiUserCheck, FiMic, FiCamera, FiHeadphones, FiSpeaker, FiTool, FiShield, FiBriefcase, FiAperture } from "react-icons/fi";

const services = [
  {
    title: "Event Staffing Solutions",
    description: "Professional guest-facing teams to ensure your events run smoothly.",
    image: "/images/event_staff.png",
    roles: [
      { name: "Hosts & Hostesses", icon: <FiUserCheck size={20} /> },
      { name: "Promoters", icon: <FiSpeaker size={20} /> },
      { name: "Ushers", icon: <FiUserCheck size={20} /> },
      { name: "Registration Staff", icon: <FiBriefcase size={20} /> },
      { name: "Exhibition Staff", icon: <FiAperture size={20} /> },
      { name: "Greeters", icon: <FiUserCheck size={20} /> },
      { name: "Staff Managers", icon: <FiBriefcase size={20} /> },
      { name: "Health & Safety", icon: <FiShield size={20} /> },
    ]
  },
  {
    title: "Event Experts",
    description: "Behind-the-scenes professionals delivering technical support for complex events.",
    image: "/images/tech_crew.png",
    roles: [
      { name: "Creative Design", icon: <FiAperture size={20} /> },
      { name: "AV & Technical", icon: <FiMic size={20} /> },
      { name: "Operations", icon: <FiTool size={20} /> },
      { name: "Production", icon: <FiCamera size={20} /> },
      { name: "Ceremonies", icon: <FiAperture size={20} /> },
      { name: "Overlay Teams", icon: <FiTool size={20} /> },
    ]
  },
  {
    title: "Corporate & Luxury Retail",
    description: "Premium front-facing professionals to elevate customer experience.",
    image: "/images/retail_staff.png",
    roles: [
      { name: "Receptionists", icon: <FiHeadphones size={20} /> },
      { name: "Sales Assistants", icon: <FiBriefcase size={20} /> },
      { name: "Customer Service", icon: <FiHeadphones size={20} /> },
      { name: "Client Advisors", icon: <FiUserCheck size={20} /> },
      { name: "Exec Assistants", icon: <FiBriefcase size={20} /> },
      { name: "Mystery Shoppers", icon: <FiAperture size={20} /> },
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>Our <span className="text-primary-gradient">Services</span></h1>
          <p className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            Comprehensive workforce solutions tailored to the unique demands of Saudi Arabia's premier industries.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {services.map((service, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              flexDirection: index % 2 === 1 ? 'row-reverse' : 'row',
              gap: '4rem',
              alignItems: 'center',
              marginBottom: index < services.length - 1 ? '8rem' : '4rem',
              flexWrap: 'wrap'
            }}>
              
              {/* Image Section */}
              <div style={{ flex: '1 1 400px', position: 'relative' }}>
                 <div style={{ 
                    position: 'absolute', top: '-20px', left: index % 2 === 1 ? 'auto' : '-20px', right: index % 2 === 1 ? '-20px' : 'auto',
                    width: '100%', height: '100%', background: 'linear-gradient(135deg, rgba(123,63,185,0.2) 0%, rgba(18,18,18,0) 100%)', borderRadius: '24px', zIndex: 0 
                 }}></div>
                 <img src={service.image} alt={service.title} style={{ 
                    width: '100%', height: '450px', objectFit: 'cover', borderRadius: '24px',
                    position: 'relative', zIndex: 1, boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                    border: '1px solid var(--glass-border)'
                 }} />
              </div>

              {/* Content Section */}
              <div style={{ flex: '1 1 400px' }}>
                <h2 className="mb-4">{service.title}</h2>
                <p className="color-muted mb-6" style={{ fontSize: '1.1rem' }}>{service.description}</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  {service.roles.map((role, rIndex) => (
                    <div key={rIndex} className="glass-card" style={{ 
                       padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem', 
                       borderRadius: '50px', borderWidth: '1px' 
                    }}>
                      <div style={{ color: 'var(--primary)', display: 'flex' }}>
                        {role.icon}
                      </div>
                      <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{role.name}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}
