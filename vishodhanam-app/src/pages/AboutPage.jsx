import React from 'react';
import PageBanner from '../components/PageBanner';
import CityTicker from '../components/CityTicker';
import ThreePillars from '../components/ThreePillars';
import { Eye, Target, AlertTriangle, Trash2, IndianRupee, ShieldCheck, Cpu, Tv, PlugZap } from 'lucide-react';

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

              {/* Vision & Mission Two-Column Cards */}
              <div className="row g-4 mt-4">
                <div className="col-lg-6 d-flex">
                  <div
                    className="stat-card w-100"
                    style={{
                      background: '#0F0C19',
                      borderRadius: '20px',
                      padding: '34px 30px',
                      border: '1px solid rgba(194, 243, 97, 0.3)',
                      color: '#FFFFFF',
                      boxShadow: '0 14px 36px rgba(15, 12, 25, 0.14)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          background: 'rgba(194, 243, 97, 0.16)',
                          border: '1px solid rgba(194, 243, 97, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Eye size={24} color="#C2F361" />
                      </div>
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          letterSpacing: '1.2px',
                          textTransform: 'uppercase',
                          color: '#C2F361',
                        }}
                      >
                        Our Vision
                      </span>
                    </div>
                    <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#FFFFFF', lineHeight: '1.35', marginBottom: '12px' }}>
                      &ldquo;Empower every city and citizen to manage waste with intelligence, care and pride.&rdquo;
                    </h3>
                    <p style={{ margin: 0, fontSize: '15px', color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.65' }}>
                      To make India cleaner, smarter, and sustainable using Advanced Technology — transforming communities with automated source segregation.
                    </p>
                  </div>
                </div>

                <div className="col-lg-6 d-flex">
                  <div
                    className="stat-card w-100"
                    style={{
                      background: '#FFFFFF',
                      borderRadius: '20px',
                      padding: '34px 30px',
                      border: '1px solid rgba(46, 125, 50, 0.2)',
                      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          background: 'rgba(46, 125, 50, 0.1)',
                          border: '1px solid rgba(46, 125, 50, 0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Target size={24} color="#2E7D32" />
                      </div>
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          letterSpacing: '1.2px',
                          textTransform: 'uppercase',
                          color: '#2E7D32',
                        }}
                      >
                        Our Mission
                      </span>
                    </div>
                    <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#0F0C19', lineHeight: '1.35', marginBottom: '12px' }}>
                      Accelerating India&apos;s Smart City Agenda with Measurable Sustainability Outcomes
                    </h3>
                    <p style={{ margin: 0, fontSize: '15px', color: '#555555', lineHeight: '1.65' }}>
                      Deploy proprietary AI &amp; IoT innovation for automated, efficient waste management everywhere — eliminating manual hazards and landfill burdens.
                    </p>
                  </div>
                </div>
              </div>

              {/* Current Metrics & Key Urban Challenges */}
              <div className="mt-5 pt-2">
                <div className="text-center mb-4">
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      color: '#2E7D32',
                      textTransform: 'uppercase',
                      letterSpacing: '1.2px',
                      marginBottom: '6px',
                    }}
                  >
                    Current Metrics &amp; Challenges
                  </span>
                  <h3 style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 700, color: '#0F0C19', margin: 0 }}>
                    Why Legacy Manual Collection Fails Modern Cities
                  </h3>
                </div>

                <div className="row g-4">
                  {[
                    {
                      icon: <AlertTriangle size={22} color="#2E7D32" />,
                      title: '200M+ Tons Annually by 2030; 80% Unsegregated',
                      desc: 'Driven by rapid urbanization and population growth, the absence of source segregation sends vast volumes of recyclable materials straight to landfills, squandering economic value and worsening environmental pressure.',
                    },
                    {
                      icon: <Trash2 size={22} color="#2E7D32" />,
                      title: 'Overflowing Unsorted Bins & Inefficient Collection',
                      desc: 'Inefficient pickup schedules and lack of smart monitoring cause bins to overflow across city streets, marketplaces, transit hubs, and parks — attracting pests, foul odors, and disease breeding grounds.',
                    },
                    {
                      icon: <IndianRupee size={22} color="#2E7D32" />,
                      title: 'Massive Economic, Health & Environmental Costs',
                      desc: 'Mixing recyclables with wet waste wastes recycling revenue, forces hazardous manual sorting, increases air/water/soil pollution and greenhouse emissions, and strains municipal budgets.',
                    },
                  ].map((ch, idx) => (
                    <div key={idx} className="col-lg-4 col-md-6 d-flex">
                      <div
                        className="stat-card w-100"
                        style={{
                          background: '#FFFFFF',
                          borderRadius: '18px',
                          padding: '28px 24px',
                          border: '1px solid rgba(15, 12, 25, 0.08)',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                        }}
                      >
                        <div
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'rgba(194, 243, 97, 0.28)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                          }}
                        >
                          {ch.icon}
                        </div>
                        <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#0F0C19', lineHeight: '1.35', marginBottom: '10px' }}>
                          {ch.title}
                        </h4>
                        <p style={{ margin: 0, fontSize: '14px', color: '#555555', lineHeight: '1.65' }}>
                          {ch.desc}
                        </p>
                      </div>
                    </div>
                  ))}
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
                    style={{
                      background: 'rgba(46, 125, 50, 0.1)',
                      color: '#2E7D32',
                      border: '1px solid rgba(46, 125, 50, 0.25)',
                      borderRadius: '30px',
                      padding: '5px 18px',
                      fontSize: '12.5px',
                      fontWeight: 700,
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

      {/* 5. Three Main Pillars: Environmental, Social & Economic */}
      <ThreePillars />

      {/* 6. Market Opportunity, Type of Waste Breakdown & Competitive Edge */}
      <section style={{ padding: '95px 0', background: '#0F0C19', color: '#FFFFFF' }}>
        <div className="auto-container">
          <div className="row g-5 align-items-start">
            {/* Left Column: Market Size & Type of Waste Breakdown */}
            <div className="col-lg-6">
              <div className="section-sub-title mb-2">
                <span
                  style={{
                    background: 'rgba(194, 243, 97, 0.15)',
                    color: '#C2F361',
                    border: '1px solid rgba(194, 243, 97, 0.4)',
                    borderRadius: '30px',
                    padding: '5px 18px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    display: 'inline-block',
                  }}
                >
                  Market Size &amp; Opportunity
                </span>
              </div>

              <h2 style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 700, color: '#FFFFFF', lineHeight: '1.25', margin: '12px 0 16px' }}>
                $13B+ Indian Waste Management Market Growing 6% Annually
              </h2>
              <p style={{ fontSize: '15.5px', color: 'rgba(255, 255, 255, 0.78)', lineHeight: '1.7', marginBottom: '24px' }}>
                Vishodhanam deploys seamlessly across government Smart City projects and municipal bodies, high-traffic public hubs (malls, airports, railway stations, hospitals, educational campuses), and private corporate offices, tech parks, hotels, restaurants, and industrial facilities.
              </p>

              {/* Deployment Sector Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                {[
                  'Smart Cities & Municipalities',
                  'Airports & Railway Stations',
                  'Shopping Malls & Retail',
                  'Hospitals & Campuses',
                  'Tech Parks & Corporates',
                  'Hotels & Industrial Sites',
                ].map((sec, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(194, 243, 97, 0.25)',
                      color: '#E7F8C6',
                      borderRadius: '30px',
                      padding: '6px 14px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                    }}
                  >
                    {sec}
                  </span>
                ))}
              </div>

              {/* Type of Waste Composition Card */}
              <div
                style={{
                  background: '#171522',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  padding: '28px 26px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  <h4 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#FFFFFF' }}>
                    India Urban Waste Stream Composition
                  </h4>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#C2F361', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                    Type of Waste
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    { label: 'Organic (Biodegradable)', pct: '~35 – 55%', width: '78%', color: '#9C27B0' },
                    { label: 'Plastic', pct: '~6.92%', width: '48%', color: '#E91E63' },
                    { label: 'Paper & Cardboard', pct: '~3 – 6%', width: '38%', color: '#C2F361' },
                    { label: 'Glass', pct: '~0.8%', width: '22%', color: '#FFC107' },
                    { label: 'Metal & Cans', pct: '~0.3%', width: '16%', color: '#8BC34A' },
                  ].map((w, i) => (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', marginBottom: '6px' }}>
                        <span style={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 600 }}>{w.label}</span>
                        <span style={{ color: '#C2F361', fontWeight: 700 }}>{w.pct}</span>
                      </div>
                      <div style={{ height: '7px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '6px', overflow: 'hidden' }}>
                        <div style={{ width: w.width, height: '100%', background: w.color, borderRadius: '6px' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Competitive Edge (Why Vishodhanam Wins) */}
            <div className="col-lg-6">
              <div className="section-sub-title mb-2">
                <span
                  style={{
                    background: 'rgba(194, 243, 97, 0.15)',
                    color: '#C2F361',
                    border: '1px solid rgba(194, 243, 97, 0.4)',
                    borderRadius: '30px',
                    padding: '5px 18px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    display: 'inline-block',
                  }}
                >
                  Competitive Edge
                </span>
              </div>

              <h2 style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 700, color: '#FFFFFF', lineHeight: '1.25', margin: '12px 0 16px' }}>
                Why Vishodhanam Wins
              </h2>
              <p style={{ fontSize: '15.5px', color: 'rgba(255, 255, 255, 0.78)', lineHeight: '1.7', marginBottom: '26px' }}>
                Sustainability as the driver of next-generation urban business and civic innovation — built in India for demanding public deployments.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  {
                    icon: <Cpu size={22} color="#0F0C19" />,
                    title: 'Proprietary AI & IoT Segregation System',
                    desc: 'Faster (<1.5s), cleaner (98.4% purity), and significantly more cost-effective than legacy bins or error-prone manual sorting.',
                  },
                  {
                    icon: <Tv size={22} color="#0F0C19" />,
                    title: 'Brandable DOOH Ad Revenue Channel',
                    desc: 'Transforms sanitation hardware from an operational cost center into a continuous brand engagement and digital advertising revenue hub.',
                  },
                  {
                    icon: <PlugZap size={22} color="#0F0C19" />,
                    title: 'Smart City & Municipal API Integration Ready',
                    desc: 'Built for seamless API/data integration with Smart City ICCC command platforms, corporate ESG portals, and fleet dispatch apps.',
                  },
                  {
                    icon: <ShieldCheck size={22} color="#0F0C19" />,
                    title: 'Measurable ESG & Circular Economy Compliance',
                    desc: 'Provides verifiable landfill diversion, carbon abatement metrics, and clean recyclable output that corporate partners and investors value.',
                  },
                ].map((edge, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#171522',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '18px',
                      padding: '22px 24px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: '#C2F361',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {edge.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '17.5px', fontWeight: 700, color: '#FFFFFF', margin: '0 0 6px 0' }}>
                        {edge.title}
                      </h4>
                      <p style={{ margin: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.76)', lineHeight: '1.6' }}>
                        {edge.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Team Section One (from Serenic about.html) */}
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
