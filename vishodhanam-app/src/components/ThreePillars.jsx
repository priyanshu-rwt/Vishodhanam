import React from 'react';
import { Trees, HeartHandshake, TrendingUp, Sparkles } from 'lucide-react';

export default function ThreePillars() {
  const pillars = [
    {
      num: 'Pillar 01',
      icon: <Trees size={32} color="var(--primary-color)" />,
      title: 'Environmental Impact',
      desc: 'Enhances circular recycling rates through automated source separation, preventing plastics and recyclables from reaching landfills. Fill-level telemetry optimizes collection truck routes, slashing greenhouse emissions and diesel consumption.',
    },
    {
      num: 'Pillar 02',
      icon: <HeartHandshake size={32} color="var(--primary-color)" />,
      title: 'Social & Civic Dignity',
      desc: 'Eliminates hazardous manual waste scavenging and foul odors in public places. Promotes civic pride and responsible recycling behaviors while the interactive LED display educates citizens with real-time eco-impact scores.',
    },
    {
      num: 'Pillar 03',
      icon: <TrendingUp size={32} color="var(--primary-color)" />,
      title: 'Economic & ESG ROI',
      desc: 'Reduces municipal collection labor and logistics expenses by up to 60%. Monetizes pure segregated recyclables at higher market rates and generates substantial recurring revenue through built-in DOOH digital advertising.',
    },
  ];

  return (
    <section className="pillars-section">
      <div className="auto-container">
        <div className="sec-title text-center">
          <div className="sub-title-badge">
            <Sparkles size={14} />
            <span>Sustainable Foundation</span>
          </div>
          <h2>The Three Pillars of Vishodhanam</h2>
          <p>
            A holistic paradigm transforming public sanitation from an operational cost into an ecological
            and financial asset.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((item, idx) => (
            <div key={idx} className="pillar-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span className="pillar-num">{item.num}</span>
                <div>{item.icon}</div>
              </div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
