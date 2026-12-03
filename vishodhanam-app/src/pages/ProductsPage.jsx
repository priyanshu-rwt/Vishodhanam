import React from 'react';
import PageBanner from '../components/PageBanner';
import ServicesGrid from '../components/ServicesGrid';
import HardwareShowcase from '../components/HardwareShowcase';
import WorkingProcess from '../components/WorkingProcess';
import DeploymentsCaseStudies from '../components/DeploymentsCaseStudies';

export default function ProductsPage({ onOpenQuote, onNavigate }) {
  const specs = [
    { title: 'Product Model', val: 'Vishodhanam Smartbin™ Gen-4' },
    { title: 'Manufacturing Origin', val: 'Make in India · Nagpur, Maharashtra 🇮🇳' },
    { title: 'Segregation Chambers', val: '4-Way Autonomous (Plastic, Metal, Paper, Organic)' },
    { title: 'AI Classification Speed', val: '< 1.5 Seconds per deposit item' },
    { title: 'Optical Vision Engine', val: 'Edge Neural Vision Classifier with Multi-Class Material Model' },
    { title: 'Mechanical Sorter', val: 'Precision High-Torque Stepper Motor with Reinforced Pulley Chute' },
    { title: 'Compaction System', val: 'Integrated Heavy-Duty Hydraulic Press (4:1 Volume Reduction)' },
    { title: 'Depth Telemetry Sensors', val: 'Millimeter Ultrasonic Fill Sensors across each chamber' },
    { title: 'Automated Alerts', val: 'Real-Time Cellular Dispatch at 80% - 90% Fill Threshold' },
    { title: 'Commercial DOOH Screen', val: '32" - 43" High-Brightness Weatherproof 4K Digital Display' },
    { title: 'Power Options', val: '220V/110V AC or Rooftop Solar PV with Lithium Battery Backup' },
    { title: 'Mobility & Security', val: 'Anti-Vandal Steel Casing with Industrial Locking Castors' },
  ];

  return (
    <div className="products-page-view">
      {/* 1. Serenic Breadcrumb Banner */}
      <PageBanner
        title="Products & Technology"
        subtitle="Explore the engineering, AI edge computing, and hydraulic mechanics behind India's premier smartbin."
        actionText="Request Technical Specs"
        onAction={onOpenQuote}
      />

      {/* 2. Core Capabilities (Serenic service-section-one) */}
      <ServicesGrid onOpenQuote={onOpenQuote} onNavigate={onNavigate} />

      {/* 3. SmartBin Hardware Architecture: Front View & Back View Breakdown */}
      <section style={{ padding: '85px 0', background: '#FFFFFF' }}>
        <div className="auto-container">
          <div className="sec-title text-center mb-5">
            <div className="section-sub-title mb-2">
              <span className="sub-title-2 text-anime-3">Hardware Architecture</span>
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
                Inside Vishodhanam: Front &amp; Rear Assembly
              </h2>
            </div>
            <p style={{ fontSize: '16.5px', color: '#555555', maxWidth: '720px', margin: '0 auto', lineHeight: '1.65' }}>
              Four-way automated segregation (Plastic, Metal, Paper, Organic/Others) engineered with dual citizen display interfaces and internal precision sorting mechanics.
            </p>
          </div>

          <div className="row g-4">
            {/* Front View Card */}
            <div className="col-lg-6 d-flex">
              <div
                className="stat-card w-100"
                style={{
                  background: '#0F0C19',
                  borderRadius: '24px',
                  padding: '32px 28px',
                  color: '#FFFFFF',
                  border: '1px solid rgba(194, 243, 97, 0.3)',
                  boxShadow: '0 16px 40px rgba(15, 12, 25, 0.14)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span
                    style={{
                      background: '#C2F361',
                      color: '#0F0C19',
                      borderRadius: '30px',
                      padding: '5px 16px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                    }}
                  >
                    Front View
                  </span>
                  <span style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>
                    Citizen Interface &amp; DOOH Hub
                  </span>
                </div>

                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    marginBottom: '24px',
                    background: '#171522',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <img
                    src="/assets/images/vishodhanam/smartbin_hardware_front.jpg"
                    alt="Vishodhanam SmartBin Front View"
                    style={{ width: '100%', height: '270px', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { num: '01', title: 'Opening Window', desc: 'Dedicated top intake slot for placing trash seamlessly into the sorting chamber.' },
                    { num: '02', title: 'LED Information & Metrics Display', desc: 'Interactive screen showcasing live eco-metrics, sorting feedback, and unit telemetry.' },
                    { num: '03', title: 'Commercial LED Advertisement Screen', desc: 'High-brightness DOOH display for brand sponsorships, marketing, and public announcements.' },
                  ].map((pt, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '12px 16px',
                        borderRadius: '12px',
                      }}
                    >
                      <span
                        style={{
                          minWidth: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: '#C2F361',
                          color: '#0F0C19',
                          fontWeight: 800,
                          fontSize: '12px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {pt.num}
                      </span>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>{pt.title}</div>
                        <div style={{ fontSize: '13.5px', color: 'rgba(255, 255, 255, 0.75)', lineHeight: '1.5' }}>{pt.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Back View Card */}
            <div className="col-lg-6 d-flex">
              <div
                className="stat-card w-100"
                style={{
                  background: '#F8FAF5',
                  borderRadius: '24px',
                  padding: '32px 28px',
                  color: '#0F0C19',
                  border: '1px solid rgba(15, 12, 25, 0.1)',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.05)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span
                    style={{
                      background: '#2E7D32',
                      color: '#FFFFFF',
                      borderRadius: '30px',
                      padding: '5px 16px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                    }}
                  >
                    Back View
                  </span>
                  <span style={{ fontSize: '13px', color: '#555555', fontWeight: 600 }}>
                    Internal AI Sorting &amp; Mobility
                  </span>
                </div>

                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    marginBottom: '24px',
                    background: '#FFFFFF',
                    border: '1px solid rgba(15, 12, 25, 0.08)',
                  }}
                >
                  <img
                    src="/assets/images/vishodhanam/smartbin_hardware_back.jpg"
                    alt="Vishodhanam SmartBin Rear Mechanism View"
                    style={{ width: '100%', height: '270px', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { num: '01', title: 'AI-Enabled Optical Camera', desc: 'High-resolution vision sensor detects plastic, metal, paper, or organic trash in <1.5s.' },
                    { num: '02', title: 'Trash Collection Tray Section', desc: 'Dedicated receiving chamber stabilizing items immediately upon deposit.' },
                    { num: '03', title: 'Motor & Pulley Drive Assembly', desc: 'Precision stepper motor and pulley rail moves the tray smoothly to the target bin position.' },
                    { num: '04', title: '4 Segregated Bins + Mobility Wheels', desc: 'Color-coded chambers with integrated hydraulic presses and heavy-duty locking wheels for easy relocation.' },
                  ].map((pt, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        background: '#FFFFFF',
                        border: '1px solid rgba(15, 12, 25, 0.06)',
                        padding: '10px 14px',
                        borderRadius: '12px',
                      }}
                    >
                      <span
                        style={{
                          minWidth: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: 'rgba(46, 125, 50, 0.14)',
                          color: '#2E7D32',
                          fontWeight: 800,
                          fontSize: '12px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {pt.num}
                      </span>
                      <div>
                        <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F0C19' }}>{pt.title}</div>
                        <div style={{ fontSize: '13px', color: '#555555', lineHeight: '1.45' }}>{pt.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Electro-Mechanical Hardware Showcase (Serenic project-section-two) */}
      <HardwareShowcase onOpenQuote={onOpenQuote} onNavigate={onNavigate} />

      {/* 5. 4-Stage Working Process (Serenic process-section-two) */}
      <WorkingProcess />

      {/* 6. Cross-Sector Deployments */}
      <DeploymentsCaseStudies onOpenQuote={onOpenQuote} />

      {/* 7. Technical Specifications Data Sheet */}
      <section className="py-5" style={{ background: '#0F0C19' }}>
        <div className="auto-container py-4">
          <div className="sec-title text-center mb-5">
            <div className="section-sub-title mb-2">
              <span
                style={{
                  background: 'rgba(194, 243, 97, 0.15)',
                  color: '#C2F361',
                  border: '1px solid rgba(194, 243, 97, 0.4)',
                  borderRadius: '30px',
                  padding: '5px 22px',
                  fontSize: '13px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  display: 'inline-block'
                }}
              >
                ENGINEERING SHEET
              </span>
            </div>
            <div className="section-title">
              <h1
                className="title-anim"
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(30px, 3.5vw, 46px)',
                  fontWeight: 700,
                  lineHeight: '1.25',
                  marginTop: '12px'
                }}
              >
                Hardware & Technical Specifications
              </h1>
            </div>
          </div>

          <div className="specs-table-wrapper">
            <table className="specs-table">
              <thead>
                <tr>
                  <th>Component / Specification</th>
                  <th>Vishodhanam SmartBin Standard</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((s, idx) => (
                  <tr key={idx}>
                    <td className="spec-title">{s.title}</td>
                    <td>{s.val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="pilot-demo-cta-card"
            style={{
              marginTop: '60px',
              padding: '48px 32px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(194, 243, 97, 0.08) 100%)',
              border: '1px solid rgba(194, 243, 97, 0.25)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)'
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(194, 243, 97, 0.12)',
                border: '1px solid rgba(194, 243, 97, 0.3)',
                borderRadius: '30px',
                padding: '6px 20px',
                color: '#C2F361',
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '16px'
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#C2F361', display: 'inline-block' }}></span>
              Municipal & Corporate Field Trials
            </div>
            <h3
              style={{
                color: '#FFFFFF',
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 700,
                marginBottom: '12px',
                lineHeight: '1.25'
              }}
            >
              Ready to Experience the AI SmartBin in Action?
            </h3>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '16px',
                maxWidth: '680px',
                margin: '0 auto 32px',
                lineHeight: '1.6'
              }}
            >
              Book an on-ground physical demonstration at your municipal ward, transit terminal, or commercial campus in India.
            </p>
            <button
              type="button"
              className="pilot-demo-cta-btn"
              onClick={() => {
                if (onOpenQuote) onOpenQuote();
              }}
              style={{
                background: '#C2F361',
                color: '#0F0C19',
                border: 'none',
                borderRadius: '35px',
                padding: '16px 42px',
                fontSize: '16px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '14px',
                cursor: 'pointer',
                boxShadow: '0 8px 30px rgba(194, 243, 97, 0.4)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(194, 243, 97, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#C2F361';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(194, 243, 97, 0.4)';
              }}
            >
              Schedule Hardware Pilot Demo
              <span
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#0F0C19',
                  color: '#C2F361',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
