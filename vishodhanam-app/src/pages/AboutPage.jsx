import React from 'react';
import PageBanner from '../components/PageBanner';
import CityTicker from '../components/CityTicker';

export default function AboutPage({ onOpenQuote, onNavigate }) {
  const teamMembers = [
    { name: 'Dr. Rahul Sharma', role: 'Chief Executive Officer', img: '/assets/images/inner-page/team-thumb1.png' },
    { name: 'Pooja Deshmukh', role: 'Head of AI & Computer Vision', img: '/assets/images/inner-page/team-thumb2.png' },
    { name: 'Vikram Patel', role: 'Chief Mechanical Engineer', img: '/assets/images/inner-page/team-thumb3.png' },
    { name: 'Aditya Kulkarni', role: 'IoT & Telemetry Lead', img: '/assets/images/inner-page/team-thumb4.png' },
    { name: 'Neha Singhal', role: 'Urban Environmental Analyst', img: '/assets/images/inner-page/team-thumb5.png' },
    { name: 'Sanjay Verma', role: 'Smart City Deployment Specialist', img: '/assets/images/inner-page/team-thumb6.png' },
  ];

  return (
    <div className="about-page-view">
      {/* 1. Serenic Breadcrumb Banner */}
      <PageBanner
        title="About Vishodhanam"
        subtitle="Turn waste challenge into opportunity with automated AI segregation systems that empower cleaner, smarter Indian cities."
        actionText="Our Story"
        onAction={() => {
          const el = document.getElementById('mission-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. About Section Inner: The Urban Challenge & Mission */}
      <div className="about-section-inner" id="mission-section" style={{ padding: '90px 0 80px', background: '#F8FAF5' }}>
        <div className="auto-container">
          <div className="row">
            <div className="col-xl-12">
              <div className="sec-title text-center mb-5">
                <div className="section-sub-title mb-2">
                  <span className="sub-title-2 text-anime-3">The Urban Challenge & Our Mission</span>
                </div>
                <div className="section-title">
                  <h2
                    style={{
                      fontSize: 'clamp(28px, 3.2vw, 42px)',
                      fontWeight: 700,
                      color: '#0F0C19',
                      lineHeight: '1.3',
                      maxWidth: '960px',
                      margin: '0 auto 18px'
                    }}
                  >
                    Over 200M tons of waste generated annually in India — 80% remains unsegregated at the source.
                  </h2>
                  <p
                    style={{
                      fontSize: '17px',
                      color: '#555555',
                      lineHeight: '1.75',
                      maxWidth: '860px',
                      margin: '0 auto'
                    }}
                  >
                    Vishodhanam (WasteBin Solutions India Pvt. Ltd, Nagpur) provides automated optical AI segregation,
                    IoT telemetry, and hydraulic compaction systems to eliminate landfill burdens, protect civic health,
                    and power true circular smart cities.
                  </p>
                </div>
              </div>

              {/* 5 High-Impact Metric Cards */}
              <div
                className="counter-wrapper"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '20px',
                  marginTop: '40px',
                  marginBottom: '20px'
                }}
              >
                <div
                  className="stat-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '32px 20px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '44px', fontWeight: 800, color: '#0F0C19', lineHeight: '1.1' }}>
                    80<span style={{ color: '#2E7D32', fontSize: '26px', marginLeft: '2px' }}>%</span>
                  </div>
                  <div style={{ width: '32px', height: '3px', background: '#C2F361', margin: '14px auto 12px', borderRadius: '2px' }}></div>
                  <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.6px', lineHeight: '1.4' }}>
                    Unsegregated at Source
                  </p>
                </div>

                <div
                  className="stat-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '32px 20px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '44px', fontWeight: 800, color: '#0F0C19', lineHeight: '1.1' }}>
                    200<span style={{ color: '#2E7D32', fontSize: '26px', marginLeft: '2px' }}>M+</span>
                  </div>
                  <div style={{ width: '32px', height: '3px', background: '#C2F361', margin: '14px auto 12px', borderRadius: '2px' }}></div>
                  <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.6px', lineHeight: '1.4' }}>
                    Tons Annual Waste
                  </p>
                </div>

                <div
                  className="stat-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '32px 20px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '44px', fontWeight: 800, color: '#0F0C19', lineHeight: '1.1' }}>
                    98.4<span style={{ color: '#2E7D32', fontSize: '26px', marginLeft: '2px' }}>%</span>
                  </div>
                  <div style={{ width: '32px', height: '3px', background: '#C2F361', margin: '14px auto 12px', borderRadius: '2px' }}></div>
                  <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.6px', lineHeight: '1.4' }}>
                    AI Sorting Purity
                  </p>
                </div>

                <div
                  className="stat-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '32px 20px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '44px', fontWeight: 800, color: '#0F0C19', lineHeight: '1.1' }}>
                    4:1<span style={{ color: '#2E7D32', fontSize: '22px', marginLeft: '2px' }}> Ratio</span>
                  </div>
                  <div style={{ width: '32px', height: '3px', background: '#C2F361', margin: '14px auto 12px', borderRadius: '2px' }}></div>
                  <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.6px', lineHeight: '1.4' }}>
                    Hydraulic Compactor
                  </p>
                </div>

                <div
                  className="stat-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '32px 20px',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '44px', fontWeight: 800, color: '#0F0C19', lineHeight: '1.1' }}>
                    100<span style={{ color: '#2E7D32', fontSize: '26px', marginLeft: '2px' }}>%</span>
                  </div>
                  <div style={{ width: '32px', height: '3px', background: '#C2F361', margin: '14px auto 12px', borderRadius: '2px' }}></div>
                  <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: '#666666', textTransform: 'uppercase', letterSpacing: '0.6px', lineHeight: '1.4' }}>
                    Make In India Tech
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Brand Partner Logos Ticker */}
      <CityTicker />

      {/* 4. Our Impact Section: Authentic Vishodhanam Field Deployment */}
      <div className="our-impact-section" style={{ padding: '100px 0 90px', background: '#FFFFFF' }}>
        <div className="auto-container">
          <div className="row align-items-center">
            {/* Visual Column: Real Vishodhanam SmartBin Field Photo */}
            <div className="col-xl-6 col-lg-6 mb-4 mb-lg-0">
              <div
                className="impact-thumb"
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.12)'
                }}
              >
                <img
                  src="/assets/images/vishodhanam/smartbin_park_large.jpg"
                  alt="Vishodhanam Field Deployment"
                  style={{
                    width: '100%',
                    height: '460px',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    right: '20px',
                    background: 'rgba(15, 12, 25, 0.88)',
                    backdropFilter: 'blur(12px)',
                    padding: '14px 20px',
                    borderRadius: '14px',
                    border: '1px solid rgba(194, 243, 97, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#C2F361',
                      boxShadow: '0 0 10px #C2F361',
                      flexShrink: 0
                    }}
                  ></span>
                  <div style={{ color: '#FFFFFF', fontSize: '13.5px', fontWeight: 600 }}>
                    Active Field Installation • Nagpur Smart City Public Hub
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="col-xl-6 col-lg-6">
              <div className="impact-content" style={{ paddingLeft: '15px' }}>
                <div className="section-sub-title mb-2">
                  <span
                    className="sub-title-2 text-anime-3"
                    style={{
                      background: 'rgba(46, 125, 50, 0.1)',
                      color: '#2E7D32',
                      border: '1px solid rgba(46, 125, 50, 0.25)',
                      borderRadius: '30px',
                      padding: '4px 18px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      display: 'inline-block'
                    }}
                  >
                    Measurable Urban Impact
                  </span>
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(26px, 2.8vw, 38px)',
                    fontWeight: 700,
                    color: '#0F0C19',
                    lineHeight: '1.3',
                    marginBottom: '16px'
                  }}
                >
                  Real Change Starts with Measurable Civic Progress at the Source
                </h2>
                <p
                  style={{
                    fontSize: '15.5px',
                    color: '#555555',
                    lineHeight: '1.7',
                    marginBottom: '26px'
                  }}
                >
                  Discover the power of artificial intelligence waste management with our end-to-end SmartBin ecosystem.
                  From reducing municipal collection expenses to monetizing high-footfall spaces via commercial DOOH displays,
                  Vishodhanam delivers effortless urban intelligence.
                </p>

                {/* 3 Impact Highlights */}
                <div className="impact-feature-list" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: '#F9FAF5',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 12, 25, 0.06)'
                    }}
                  >
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: 'rgba(46, 125, 50, 0.12)',
                        color: '#2E7D32',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      <i className="fa-solid fa-check"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0F0C19', margin: '0 0 3px 0' }}>
                        60% Municipal Truck Trip Reduction
                      </h4>
                      <p style={{ fontSize: '13.5px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                        High-torque hydraulic compaction compresses general waste 4:1, dramatically lowering collection fuel burn and civic road congestion.
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: '#F9FAF5',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 12, 25, 0.06)'
                    }}
                  >
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: 'rgba(46, 125, 50, 0.12)',
                        color: '#2E7D32',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      <i className="fa-solid fa-check"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0F0C19', margin: '0 0 3px 0' }}>
                        98.4% Pure Recyclable Separation
                      </h4>
                      <p style={{ fontSize: '13.5px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                        Multi-spectrum computer vision and neural classifiers separate plastic, metal, paper, and organic waste in under 1.5 seconds.
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: '#F9FAF5',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(15, 12, 25, 0.06)'
                    }}
                  >
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: 'rgba(46, 125, 50, 0.12)',
                        color: '#2E7D32',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      <i className="fa-solid fa-check"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0F0C19', margin: '0 0 3px 0' }}>
                        Sustained DOOH Commercial Advertising ROI
                      </h4>
                      <p style={{ fontSize: '13.5px', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                        Integrated high-brightness digital display screens monetize high-footfall spaces, making public sanitation infrastructure self-funding.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Team Section One (from Serenic about.html) */}
      <div className="team-section-one">
        <div className="auto-container">
          <div className="row">
            <div className="col-xl-12">
              <div className="sec-title text-center">
                <div className="section-title">
                  <h1 className="text-anime-3">People Behind the Innovation</h1>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="col-xl-4 col-lg-6 col-md-6 mb-4">
                <div className="single-team-box">
                  <div className="team-thumb">
                    <figure className="reveal image-anime">
                      <img src={member.img} alt={member.name} />
                    </figure>
                    <div className="team-content">
                      <h1><a href="#about">{member.name}</a></h1>
                      <p>{member.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
