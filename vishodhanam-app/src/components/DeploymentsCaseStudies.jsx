import React from 'react';
import { MapPin, Users, Scale, Clock, Sparkles } from 'lucide-react';
import mallImg from '../assets/images/deploy_mall.jpg';
import airportImg from '../assets/images/deploy_airport.jpg';
import parkImg from '../assets/images/deploy_park.jpg';

export default function DeploymentsCaseStudies({ onOpenQuote }) {
  const deployments = [
    {
      title: 'Premium Shopping Malls & Retail Atriums',
      desc: 'High-footfall commercial deployments where aesthetic presentation is paramount. Vishodhanam keeps retail corridors pristine while streaming dynamic retailer promotions on its high-def digital screen.',
      image: mallImg,
      meta: [
        { label: 'Environment', val: 'Indoor Retail Atrium' },
        { label: 'Daily Footfall', val: '45,000+ Visitors' },
        { label: 'Compaction Ratio', val: '4.2 : 1 Volume' },
        { label: 'Sorting Accuracy', val: '99.1% AI Precision' },
        { label: 'DOOH Impressions', val: '120k Views/Day' },
        { label: 'Payback Period', val: '11 Months (Ad ROI)' },
      ],
      reversed: false,
    },
    {
      title: 'International Airports & Railway Transit Hubs',
      desc: 'Continuous 24/7 autonomous segregation eliminating trash bin overflows in bustling transit lounges. Real-time fill alerts dispatch custodial staff only when units reach 85% capacity.',
      image: airportImg,
      meta: [
        { label: 'Environment', val: 'Terminal Gate Concourse' },
        { label: 'Daily Footfall', val: '80,000+ Travelers' },
        { label: 'Compaction Ratio', val: '4.8 : 1 Volume' },
        { label: 'Manual Labor Cut', val: '65% Staff Efficiency' },
        { label: 'Plastic Recycling', val: '2.4 Tons / Month' },
        { label: 'Uptime', val: '99.9% 24/7 Operation' },
      ],
      reversed: true,
    },
    {
      title: 'Municipal Smart Cities, Public Parks & IT Campuses',
      desc: 'Weatherproof heavy-duty outdoor deployments integrated with municipal command platforms. Equipped with mobility casters and solar-ready hybrid power systems.',
      image: parkImg,
      meta: [
        { label: 'Environment', val: 'Public Civic Walkway' },
        { label: 'Daily Footfall', val: '25,000+ Citizens' },
        { label: 'Compaction Ratio', val: '3.8 : 1 Volume' },
        { label: 'Carbon Abatement', val: '1.2 Tons CO2/yr' },
        { label: 'Smart City Sync', val: 'Direct ICCC API' },
        { label: 'Civic Rating', val: '4.9 ★ Cleanliness' },
      ],
      reversed: false,
    },
  ];

  return (
    <section id="deployments" className="deployments-section">
      <div className="auto-container">
        <div className="sec-title text-center">
          <div className="sub-title-badge">
            <Sparkles size={14} />
            <span>Proven In The Field</span>
          </div>
          <h2>Cross-Sector Deployments</h2>
          <p>
            From high-density transit concourses to expansive municipal smart cities,
            Vishodhanam adapts seamlessly to any urban setting.
          </p>
        </div>

        <div>
          {deployments.map((item, idx) => (
            <div 
              key={idx} 
              className={`deployment-card-row ${item.reversed ? 'reversed' : ''}`}
            >
              {item.reversed ? (
                <>
                  <div className="deploy-info">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>

                    <div className="deploy-meta-grid">
                      {item.meta.map((m, mIdx) => (
                        <div key={mIdx} className="deploy-meta-item">
                          <div className="meta-lbl">{m.label}</div>
                          <div className="meta-val">{m.val}</div>
                        </div>
                      ))}
                    </div>

                    <button onClick={onOpenQuote} className="serenic-btn">
                      <span>Schedule Site Survey</span>
                      <div className="btn-arrow">↗</div>
                    </button>
                  </div>

                  <div className="deploy-thumb">
                    <img src={item.image} alt={item.title} />
                  </div>
                </>
              ) : (
                <>
                  <div className="deploy-thumb">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="deploy-info">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>

                    <div className="deploy-meta-grid">
                      {item.meta.map((m, mIdx) => (
                        <div key={mIdx} className="deploy-meta-item">
                          <div className="meta-lbl">{m.label}</div>
                          <div className="meta-val">{m.val}</div>
                        </div>
                      ))}
                    </div>

                    <button onClick={onOpenQuote} className="serenic-btn">
                      <span>Schedule Site Survey</span>
                      <div className="btn-arrow">↗</div>
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
