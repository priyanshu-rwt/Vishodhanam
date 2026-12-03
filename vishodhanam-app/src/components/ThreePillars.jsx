import React from 'react';
import { Trees, HeartHandshake, TrendingUp } from 'lucide-react';

export default function ThreePillars() {
  const pillars = [
    {
      num: '01',
      tag: 'Environmental',
      icon: <Trees size={28} color="#2E7D32" />,
      title: 'Environmental Impact',
      points: [
        'Enhances recycling rates through precise, automated source segregation, preventing recyclables from ending up in landfills.',
        'Smart routing and fill-level alerts minimize carbon emissions from collection vehicles and cut pickup frequency, sharply lowering overall ecological footprint.',
      ],
    },
    {
      num: '02',
      tag: 'Social',
      icon: <HeartHandshake size={28} color="#2E7D32" />,
      title: 'Social & Civic Dignity',
      points: [
        'Cleaner surroundings in public and commercial spaces promote civic pride, encourage responsible recycling participation, and elevate urban quality of life.',
        'Dashboard and mobile app integration boosts transparency and public engagement — empowering communities, local governments, and businesses.',
      ],
    },
    {
      num: '03',
      tag: 'Economic',
      icon: <TrendingUp size={28} color="#2E7D32" />,
      title: 'Economic & ESG ROI',
      points: [
        'Automated sorting and smarter collection scheduling cut labor, logistics, and fuel costs for municipalities and facility managers.',
        'Clean source segregation unlocks new revenue streams from recycled material sales and strengthens ESG compliance for corporate clients and investors.',
      ],
    },
  ];

  return (
    <section
      className="pillars-section"
      style={{
        padding: '90px 0',
        background: '#F8FAF5',
        borderTop: '1px solid rgba(15, 12, 25, 0.06)',
        borderBottom: '1px solid rgba(15, 12, 25, 0.06)',
      }}
    >
      <div className="auto-container">
        <div className="sec-title text-center mb-5">
          <div className="section-sub-title mb-2">
            <span className="sub-title-2 text-anime-3">Deployment Impact</span>
          </div>
          <div className="section-title">
            <h2
              style={{
                fontSize: 'clamp(28px, 3.2vw, 42px)',
                fontWeight: 700,
                color: '#0F0C19',
                lineHeight: '1.25',
                marginBottom: '14px',
              }}
            >
              Three Main Pillars of Vishodhanam
            </h2>
          </div>
          <p
            style={{
              fontSize: '16.5px',
              color: '#555555',
              maxWidth: '720px',
              margin: '0 auto',
              lineHeight: '1.65',
            }}
          >
            Transforming public sanitation from a municipal expense into a measurable environmental, social, and economic asset across Indian cities.
          </p>
        </div>

        <div className="row g-4">
          {pillars.map((item, idx) => (
            <div key={idx} className="col-lg-4 col-md-6 d-flex">
              <div
                className="stat-card w-100"
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '34px 28px',
                  border: '1px solid rgba(15, 12, 25, 0.08)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '22px',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '14px',
                        background: 'rgba(194, 243, 97, 0.25)',
                        border: '1px solid rgba(46, 125, 50, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {item.icon}
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--title-font)',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#2E7D32',
                        background: 'rgba(46, 125, 50, 0.09)',
                        padding: '5px 14px',
                        borderRadius: '30px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px',
                      }}
                    >
                      Pillar {item.num} · {item.tag}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#0F0C19',
                      marginBottom: '16px',
                      lineHeight: '1.3',
                    }}
                  >
                    {item.title}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {item.points.map((pt, pIdx) => (
                      <div
                        key={pIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '14.5px',
                          color: '#555555',
                          lineHeight: '1.65',
                        }}
                      >
                        <span
                          style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            background: '#2E7D32',
                            marginTop: '8px',
                            flexShrink: 0,
                          }}
                        ></span>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: '24px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(15, 12, 25, 0.07)',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    color: '#2E7D32',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                  }}
                >
                  Swachh Bharat & Smart City Aligned
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
