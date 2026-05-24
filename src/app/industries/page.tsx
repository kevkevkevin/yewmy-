import { FiMapPin, FiCalendar, FiBriefcase, FiShoppingBag, FiMusic } from "react-icons/fi";

const industries = [
  {
    name: "Events & Festivals",
    icon: <FiCalendar size={32} />,
    image: "/images/event_staff.png",
    desc: "From mega-festivals to intimate VIP gatherings, our staff are trained to handle crowds, ensure safety, and elevate the attendee experience."
  },
  {
    name: "Exhibitions & Trade Shows",
    icon: <FiMapPin size={32} />,
    image: "/images/tech_crew.png",
    desc: "Registration experts, information desk staff, and booth hosts that ensure your exhibition runs perfectly from load-in to load-out."
  },
  {
    name: "Corporate",
    icon: <FiBriefcase size={32} />,
    image: "/images/why_us.png",
    desc: "Front-of-house excellence. We provide polished receptionists, seamless administrative support, and executive assistants for corporate HQs."
  },
  {
    name: "Luxury Retail",
    icon: <FiShoppingBag size={32} />,
    image: "/images/retail_staff.png",
    desc: "Elite sales associates, mystery shoppers, and brand ambassadors trained to up-sell and represent ultra-luxury brands."
  },
  {
    name: "Entertainment Venues",
    icon: <FiMusic size={32} />,
    image: "/images/cta_banner.png",
    desc: "Ushers, ticket scanners, and crowd management professionals specifically trained for arenas, theaters, and fan zones."
  }
];

export default function IndustriesPage() {
  return (
    <>
      <section className="inner-page-hero">
        <div className="container text-center">
          <h1>Industries We <span className="text-primary-gradient">Serve</span></h1>
          <p className="color-muted mt-4" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
            Targeted expertise. We bring specialized knowledge and trained professionals to diverse high-end sectors.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid" style={{ gap: '3rem' }}>
            {industries.map((industry, index) => (
              <div key={index} className="glass-card" style={{ padding: 0, overflow: 'hidden' }} data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}>
                <div className="grid grid-2" style={{ gap: 0, minHeight: '350px' }}>
                  <div style={{ order: index % 2 === 0 ? 1 : 2, position: 'relative', minHeight: '300px' }}>
                    <img src={industry.image} alt={industry.name} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ order: index % 2 === 0 ? 2 : 1, padding: '3rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(123, 63, 185, 0.1)', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                      {industry.icon}
                    </div>
                    <h3 className="mb-3" style={{ fontSize: '2rem' }}>{industry.name}</h3>
                    <p className="color-muted" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>{industry.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
