import React from 'react';

export default function AboutVision({ onNavigate }) {
  return (
    <div className="about-section-one" id="about">
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-xl-7 col-lg-6">
            <div className="about-title">
              <h2 className="about-lead-title">
                We're helping Indian cities turn the national waste crisis into sustainable circular opportunities with AI segregation systems that protect urban health.
              </h2>
            </div>
            <div className="about-btn" style={{ marginBottom: '32px' }}>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                See all solutions<i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
            <div className="row">
              <div className="col-xl-6 col-md-6 mb-4 mb-md-0">
                <div className="about-thumb image-anime">
                  <figure className="reveal">
                    <img
                      src="/assets/images/vishodhanam/deploy_mall.jpg"
                      alt="Vishodhanam Commercial Mall Deployment"
                      style={{ borderRadius: '16px', objectFit: 'cover', height: '260px', width: '100%' }}
                    />
                  </figure>
                </div>
              </div>
              <div className="col-xl-6 col-md-6">
                <div className="about-thumb image-anime">
                  <figure className="reveal">
                    <img
                      src="/assets/images/vishodhanam/deploy_park.jpg"
                      alt="Vishodhanam Urban Park Deployment"
                      style={{ borderRadius: '16px', objectFit: 'cover', height: '260px', width: '100%' }}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6">
            <div className="about-wrapper">
              <div className="sec-title">
                <div className="section-sub-title mb-2">
                  <span className="sub-title-2 text-anime-3">About Vishodhanam</span>
                </div>
                <div className="section-title">
                  <h2
                    className="title-anim"
                    style={{
                      fontSize: 'clamp(28px, 3.2vw, 42px)',
                      fontWeight: 700,
                      color: '#0F0C19',
                      lineHeight: '1.25',
                      marginTop: '8px',
                      marginBottom: '16px'
                    }}
                  >
                    Powering Cities with <br />Circular Technology
                  </h2>
                </div>
              </div>
              <div className="about-tag-list" style={{ marginTop: '16px' }}>
                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', padding: 0, listStyle: 'none' }}>
                  {[
                    { label: 'Sustainable', icon: 'fa-leaf' },
                    { label: 'AI-Powered', icon: 'fa-brain' },
                    { label: 'Innovative', icon: 'fa-lightbulb' },
                    { label: 'Reliable', icon: 'fa-shield-halved' },
                    { label: 'Impactful', icon: 'fa-chart-line' },
                    { label: 'Clean Tech', icon: 'fa-recycle' }
                  ].map((tag, i) => (
                    <li
                      key={i}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(15, 12, 25, 0.12)',
                        borderRadius: '50px',
                        padding: '7px 18px',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#0F0C19',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <i className={`fa-solid ${tag.icon}`} style={{ color: '#2E7D32', fontSize: '11px' }}></i>
                      {tag.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="about-metrics-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '20px',
                  marginTop: '36px',
                  paddingTop: '28px',
                  borderTop: '1px solid rgba(15, 12, 25, 0.1)',
                }}
              >
                <div
                  className="metric-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '24px 22px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '46px', fontWeight: 800, color: '#0F0C19', lineHeight: 1, fontFamily: 'var(--title-font)' }}>
                      80
                    </span>
                    <span style={{ fontSize: '26px', fontWeight: 800, color: '#43A047', lineHeight: 1, fontFamily: 'var(--title-font)' }}>
                      %
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'rgba(15, 12, 25, 0.75)', lineHeight: '1.45' }}>
                    Unsegregated Waste at Source in India
                  </p>
                </div>

                <div
                  className="metric-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '24px 22px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '46px', fontWeight: 800, color: '#0F0C19', lineHeight: 1, fontFamily: 'var(--title-font)' }}>
                      200
                    </span>
                    <span style={{ fontSize: '26px', fontWeight: 800, color: '#43A047', lineHeight: 1, fontFamily: 'var(--title-font)' }}>
                      M+
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'rgba(15, 12, 25, 0.75)', lineHeight: '1.45' }}>
                    Tons Projected Annual Waste by 2030
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
