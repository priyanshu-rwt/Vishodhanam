import React from 'react';

export default function HeroSection({ onOpenQuote, onNavigate }) {
  return (
    <section
      className="hero-section-two"
      style={{
        backgroundImage: 'linear-gradient(rgba(15, 12, 25, 0.7), rgba(15, 12, 25, 0.88)), url(/assets/images/vishodhanam/smart_city_hero_bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '290px 0px 120px'
      }}
    >
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-lg-8 col-xl-8">
            {/* hero content */}
            <div className="hero_content">
              <h4 className="hero-sub text-anime-3">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'rgba(194, 243, 97, 0.2)',
                    marginRight: '10px',
                    verticalAlign: 'middle',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2F361" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <line x1="9" y1="1" x2="9" y2="4" />
                    <line x1="15" y1="1" x2="15" y2="4" />
                    <line x1="9" y1="20" x2="9" y2="23" />
                    <line x1="15" y1="20" x2="15" y2="23" />
                    <line x1="20" y1="9" x2="23" y2="9" />
                    <line x1="20" y1="14" x2="23" y2="14" />
                    <line x1="1" y1="9" x2="4" y2="9" />
                    <line x1="1" y1="14" x2="4" y2="14" />
                  </svg>
                </span>
                AI & IoT Automated Waste Segregation
              </h4>
              <h2 className="hero-title">
                Transforming Waste, <span>Empowering</span>
              </h2>
              <h2 className="hero-title">
                Clean Smart Cities
              </h2>
              <div
                className="hero-bottom-content"
                style={{
                  display: 'flex',
                  alignItems: 'stretch',
                  gap: '24px',
                  marginTop: '32px'
                }}
              >
                <div
                  className="hero-item"
                  style={{
                    width: '230px',
                    minWidth: '210px',
                    alignSelf: 'stretch',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(194, 243, 97, 0.35)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
                    flexShrink: 0,
                    display: 'flex'
                  }}
                >
                  <img
                    src="/assets/images/vishodhanam/smartbin_hardware_front.jpg"
                    alt="Vishodhanam AI Sorting Mechanism"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div
                  className="bottom-content"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1
                  }}
                >
                  <p
                    className="hero-desc"
                    style={{
                      margin: '0 0 22px 0',
                      color: 'rgba(255, 255, 255, 0.95)',
                      fontSize: '17.5px',
                      lineHeight: '1.7',
                      fontWeight: 400
                    }}
                  >
                    Over 200M tons of annual waste with 80% unsegregated at source in India. Vishodhanam by WasteBin Solutions delivers automated optical AI sorting, 4-way segregation, hydraulic compaction, and commercial DOOH media.
                  </p>
                  <div className="hero-btn wow fadeInUp">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onOpenQuote) onOpenQuote();
                      }}
                    >
                      Get A Quote{' '}
                      <span>
                        <svg width="12" height="13" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M16.0275 10.3323L0.600154 19.9402C0.417448 20.0549 0.176392 19.9997 0.0617609 19.8169C0.0259209 19.7598 0.00548308 19.6944 0.00243734 19.627C-0.000608401 19.5596 0.0138417 19.4926 0.0443808 19.4325L4.76123 10.0007L0.042428 0.567436C-0.0552523 0.375122 0.0214545 0.140041 0.213769 0.0423222C0.273893 0.011776 0.340904 -0.00267982 0.408275 0.000366211C0.475645 0.00341225 0.541079 0.0238552 0.598202 0.0597019L16.0255 9.6676C16.2088 9.78121 16.2654 10.022 16.1517 10.2053C16.12 10.2566 16.0768 10.2998 16.0255 10.3316L16.0275 10.3323Z" fill="#C2F361" />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-xl-4">
            <div
              className="hero-card-wrapper"
              style={{
                maxWidth: '340px',
                marginLeft: 'auto',
                marginRight: '15px'
              }}
            >
              <div
                className="hero-card"
                style={{
                  marginBottom: '24px',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(194, 243, 97, 0.4)',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
                  background: 'transparent'
                }}
              >
                <img
                  src="/assets/images/vishodhanam/smartbin_hero.jpg"
                  alt="Vishodhanam Flagship Smartbin"
                  style={{ width: '100%', height: '340px', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div
                className="autor-box"
                style={{
                  background: 'rgba(15, 12, 25, 0.85)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(194, 243, 97, 0.3)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35)',
                }}
              >
                <div className="hero-autor-box" style={{ marginBottom: '14px', marginTop: 0 }}>
                  <div className="autor-img-box" style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="author-image"><img src="/assets/images/demo-image/autor1.png" alt="citizen" /></div>
                    <div className="author-image"><img src="/assets/images/demo-image/autor2.png" alt="citizen" /></div>
                    <div className="author-image"><img src="/assets/images/demo-image/autor8.png" alt="citizen" /></div>
                    <div
                      className="autor-number"
                      style={{
                        width: '46px',
                        height: '46px',
                        lineHeight: '46px',
                        borderRadius: '50%',
                        background: '#C2F361',
                        color: '#0F0C19',
                        fontWeight: 800,
                        fontSize: '18px',
                        textAlign: 'center',
                        marginLeft: '-15px',
                        border: '2px solid #0F0C19',
                        display: 'inline-block'
                      }}
                    >
                      +
                    </div>
                  </div>
                </div>
                <div className="hero-counter">
                  <div className="counter-text" style={{ color: '#FFFFFF' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '18px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.9)' }}>More than</span>
                      <span style={{ fontSize: '30px', fontWeight: 800, color: '#C2F361', fontFamily: 'var(--title-font)', lineHeight: 1 }}>18k</span>
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF', marginTop: '4px' }}>
                      citizens served
                    </div>
                    <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'rgba(255, 255, 255, 0.7)' }}>
                      across smart cities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
