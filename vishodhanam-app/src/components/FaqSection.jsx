import React, { useState } from 'react';

export default function FaqSection({ onOpenQuote }) {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'How accurately does Vishodhanam detect and sort waste at source?',
      a: 'Vishodhanam incorporates a high-resolution optical camera and on-device neural vision classifier trained on 250,000+ waste items. It identifies plastic, metal, paper, and organic waste in under 1.5 seconds with over 98% sorting accuracy.',
    },
    {
      q: 'What are the power requirements, and is solar backup supported?',
      a: 'The unit operates on standard 220V/110V single-phase electrical supply with peak power under 450W during hydraulic compaction. For outdoor parks and city walkways, integrated solar photovoltaic panels and Lithium battery backups allow 24-hour autonomous operation.',
    },
    {
      q: 'How does automated hydraulic compaction expand bin volume?',
      a: 'When an internal bin reaches a specific volume threshold, automated hydraulic rams exert controlled downward pressure to flatten plastic containers, tins, and paper products. This increases effective chamber capacity by 3x–5x and cuts municipal collection trips by over 60%.',
    },
    {
      q: 'Can the commercial advertising screen be managed remotely?',
      a: 'Yes. The front high-brightness DOOH display is controlled via our cloud CMS. Facility administrators and advertising partners can schedule promotional videos, brand ads, and civic announcements remotely across individual bins or city-wide fleets.',
    },
  ];

  return (
    <div className="faq-area-one" id="faq">
      <div className="auto-container">
        <div className="row">
          <div className="col-xl-6 col-lg-6">
            <div className="row">
              <div className="sec-title">
                <div className="section-sub-title">
                  <span className="sub-title-2 text-anime-3">FAQ</span>
                </div>
                <div className="section-title">
                  <h1 className="title-anim">Your Questions Answered</h1>
                </div>
              </div>
              <div className="tab_container">
                <div id="tab1" className="tab_content">
                  <ul className="accordion" style={{ padding: 0, listStyle: 'none' }}>
                    {faqs.map((item, idx) => {
                      const isOpen = openIdx === idx;
                      return (
                        <li
                          key={idx}
                          className={`faq-accordion-item ${isOpen ? 'is-active' : ''}`}
                        >
                          <button
                            type="button"
                            className={`faq-accordion-btn ${isOpen ? 'is-active' : ''}`}
                            onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                            aria-expanded={isOpen}
                          >
                            <span className="faq-question-title">{item.q}</span>
                            <span className="faq-badge-icon">
                              {isOpen ? (
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                  <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                              ) : (
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                                  <line x1="12" y1="5" x2="12" y2="19" />
                                  <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                              )}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="faq-body-text">
                              {item.a}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-lg-6">
            <div className="map-area">
              <div className="google-map">
                <iframe
                  title="Vishodhanam Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.464619477546!2d79.0628!3d21.1345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0628e811111%3A0x7c73245037d45543!2sSurendra%20Nagar%2C%20Nagpur%2C%20Maharashtra%20440015!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
