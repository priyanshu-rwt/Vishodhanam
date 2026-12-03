import React from 'react';

export default function DeploymentsCaseStudies({ onOpenQuote }) {
  const deployments = [
    {
      title: 'Premium Shopping Malls & Retail Atriums',
      desc: 'High-footfall commercial deployments where aesthetic presentation is paramount. Vishodhanam keeps retail corridors pristine while streaming dynamic retailer promotions on its high-def digital screen.',
      image: '/assets/images/vishodhanam/deploy_mall.jpg',
      meta: [
        { label: 'Environment', val: 'Indoor Retail Atrium' },
        { label: 'Daily Footfall', val: '45,000+ Visitors' },
        { label: 'Compaction Ratio', val: '4.2 : 1 Volume' },
        { label: 'Sorting Accuracy', val: '99.1% AI Precision' },
        { label: 'DOOH Impressions', val: '120k Views/Day' },
        { label: 'Payback Period', val: '11 Months (Ad ROI)' },
      ],
    },
    {
      title: 'International Airports & Railway Transit Hubs',
      desc: 'Continuous 24/7 autonomous segregation eliminating trash bin overflows in bustling transit lounges. Real-time fill alerts dispatch custodial staff only when units reach 80–90% capacity.',
      image: '/assets/images/vishodhanam/deploy_airport.jpg',
      meta: [
        { label: 'Environment', val: 'Terminal Gate Concourse' },
        { label: 'Daily Footfall', val: '80,000+ Travelers' },
        { label: 'Compaction Ratio', val: '4.8 : 1 Volume' },
        { label: 'Manual Labor Cut', val: '65% Staff Efficiency' },
        { label: 'Plastic Recycling', val: '2.4 Tons / Month' },
        { label: 'Uptime', val: '99.9% 24/7 Operation' },
      ],
    },
    {
      title: 'Municipal Smart Cities, Public Parks & IT Campuses',
      desc: 'Weatherproof heavy-duty outdoor deployments integrated with municipal ICCC command platforms, hospitals, educational campuses, corporate offices, and hotels. Equipped with locking mobility castors and solar-ready hybrid power.',
      image: '/assets/images/vishodhanam/deploy_park.jpg',
      meta: [
        { label: 'Environment', val: 'Public Civic Walkway' },
        { label: 'Daily Footfall', val: '25,000+ Citizens' },
        { label: 'Compaction Ratio', val: '3.8 : 1 Volume' },
        { label: 'Carbon Abatement', val: '1.2 Tons CO2/yr' },
        { label: 'Smart City Sync', val: 'Direct ICCC API' },
        { label: 'Civic Rating', val: '4.9 ★ Cleanliness' },
      ],
    },
  ];

  return (
    <section id="deployments" className="deployments-section" style={{ padding: '90px 0', background: '#FFFFFF' }}>
      <div className="auto-container">
        <div className="sec-title text-center mb-5">
          <div className="section-sub-title mb-2">
            <span className="sub-title-2 text-anime-3">Proven In The Field</span>
          </div>
          <div className="section-title">
            <h2
              style={{
                fontSize: 'clamp(28px, 3.2vw, 42px)',
                fontWeight: 700,
                color: '#0F0C19',
                lineHeight: '1.25',
                marginBottom: '12px',
              }}
            >
              Deployment Across Public &amp; Private Sectors
            </h2>
          </div>
          <p style={{ fontSize: '16.5px', color: '#555555', maxWidth: '740px', margin: '0 auto', lineHeight: '1.65' }}>
            Built for government Smart City initiatives, airports, railway concourses, malls, hospitals, educational campuses, tech parks, hotels, and industrial facilities.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          {deployments.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={idx}
                className="stat-card"
                style={{
                  background: '#F8FAF5',
                  borderRadius: '24px',
                  border: '1px solid rgba(15, 12, 25, 0.08)',
                  overflow: 'hidden',
                  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.04)',
                }}
              >
                <div className="row g-0 align-items-center">
                  <div className={`col-lg-5 ${isReversed ? 'order-lg-2' : ''}`}>
                    <div style={{ height: '100%', minHeight: '320px', overflow: 'hidden' }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          minHeight: '320px',
                          maxHeight: '400px',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    </div>
                  </div>

                  <div className={`col-lg-7 ${isReversed ? 'order-lg-1' : ''}`}>
                    <div style={{ padding: '36px 34px' }}>
                      <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#0F0C19', marginBottom: '12px', lineHeight: '1.3' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '15px', color: '#555555', lineHeight: '1.65', marginBottom: '22px' }}>
                        {item.desc}
                      </p>

                      <div className="row g-2 mb-4">
                        {item.meta.map((m, mIdx) => (
                          <div key={mIdx} className="col-sm-4 col-6">
                            <div
                              style={{
                                background: '#FFFFFF',
                                borderRadius: '12px',
                                padding: '12px 14px',
                                border: '1px solid rgba(15, 12, 25, 0.06)',
                                height: '100%',
                              }}
                            >
                              <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                                {m.label}
                              </div>
                              <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F0C19', marginTop: '3px' }}>
                                {m.val}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={onOpenQuote}
                        style={{
                          background: '#0F0C19',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '30px',
                          padding: '12px 26px',
                          fontSize: '14px',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          cursor: 'pointer',
                        }}
                      >
                        Schedule Site Survey
                        <span
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            background: '#C2F361',
                            color: '#0F0C19',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                          }}
                        >
                          <i className="fa-solid fa-arrow-right"></i>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
