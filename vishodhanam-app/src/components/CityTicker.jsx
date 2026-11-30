import React from 'react';

export default function CityTicker() {
  const partners = [
    { name: 'Nagpur Municipal Corporation', tag: 'NMC Pilot City', icon: '🏛️' },
    { name: 'Swachh Bharat Mission (Urban)', tag: 'Clean City Mandate', icon: '🇮🇳' },
    { name: 'Smart Cities Mission India', tag: 'IoT Infrastructure', icon: '🏙️' },
    { name: 'Make In India CleanTech', tag: 'Indigenous Hardware', icon: '⚙️' },
    { name: 'MoHUA Govt of India', tag: 'Urban Sustainability', icon: '🌿' },
    { name: 'Maharashtra Pollution Board', tag: 'MPCB Compliance', icon: '♻️' },
    { name: 'Mumbai Metropolitan Region', tag: 'MMR Transit Hubs', icon: '🚆' },
    { name: 'Pune Smart City Corp', tag: 'Innovation Corridor', icon: '⚡' },
    { name: 'Circular Economy Forum', tag: 'Zero Waste Network', icon: '🔄' },
    { name: 'Indian Green Building Council', tag: 'IGBC Certified', icon: '🏢' },
  ];

  return (
    <div className="brand-area-one" style={{ padding: '45px 0' }}>
      <div className="auto-container brand-border">
        <div className="row">
          <div className="col-xl-12">
            <div className="brand-desc text-center" style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 800, color: '#0F0C19', letterSpacing: '1.2px', fontSize: '14.5px', textTransform: 'uppercase' }}>
                Aligned with National Smart City Missions & Municipal Authorities
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="brand-slider-container" style={{ overflow: 'hidden', width: '100%', padding: '12px 0' }}>
            <div
              className="brand-slider-track"
              style={{
                display: 'flex',
                gap: '24px',
                animation: 'brandMarquee 35s linear infinite',
                width: 'max-content',
              }}
            >
              {[...partners, ...partners].map((partner, idx) => (
                <div
                  key={idx}
                  className="partner-marquee-pill"
                  style={{
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 26px',
                    borderRadius: '50px',
                    background: '#FFFFFF',
                    border: '1.5px solid rgba(15, 12, 25, 0.12)',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <span style={{ fontSize: '24px', display: 'flex', alignItems: 'center' }}>{partner.icon}</span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 800, fontSize: '15.5px', color: '#0F0C19', whiteSpace: 'nowrap', letterSpacing: '0.2px' }}>
                      {partner.name}
                    </span>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#2E7D32', letterSpacing: '1px', textTransform: 'uppercase' }}>
                      {partner.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes brandMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .partner-marquee-pill:hover {
          border-color: #43A047 !important;
          box-shadow: 0 8px 25px rgba(67, 160, 71, 0.2) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}
