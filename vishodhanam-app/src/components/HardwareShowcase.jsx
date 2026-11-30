import React from 'react';

export default function HardwareShowcase({ onOpenQuote, onNavigate }) {
  return (
    <section className="project-section-two" id="hardware">
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-12">
            {/* Panel 1 */}
            <div className="row panel-item" style={{ marginBottom: '60px' }}>
              <div className="project-box-item">
                <div className="project-thumb">
                  <figure className="reveal">
                    <img
                      src="/assets/images/vishodhanam/deploy_park.jpg"
                      alt="Vishodhanam Optical AI Sorting Smartbin in Urban Park"
                      style={{ height: '480px', width: '100%', objectFit: 'cover', borderRadius: '20px' }}
                    />
                  </figure>
                  <div
                    className="project-box"
                    style={{
                      background: 'rgba(255, 255, 255, 0.88)',
                      backdropFilter: 'blur(25px)',
                      border: '1px solid rgba(255, 255, 255, 0.7)',
                      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
                      borderRadius: '24px',
                      padding: '36px 40px'
                    }}
                  >
                    <div className="project-content">
                      <h3 style={{ color: '#0F0C19', fontSize: '28px', fontWeight: 800, lineHeight: 1.25, margin: 0 }}>
                        Automated AI 4-Way
                      </h3>
                      <h3 style={{ color: '#2E7D32', fontSize: '28px', fontWeight: 800, lineHeight: 1.25, marginBottom: '14px' }}>
                        Waste Segregation
                      </h3>
                      <p style={{ color: '#222222', fontSize: '16.5px', lineHeight: '1.65', fontWeight: 500, marginBottom: '24px' }}>
                        High-resolution optical camera & neural classifiers sort Plastic, Metal, Paper, and Organic waste in &lt;1.5s with 98%+ purity.
                      </p>
                    </div>
                    <div className="project-btn">
                      <a
                        className="button"
                        href="#products"
                        style={{
                          background: '#C2F361',
                          color: '#0F0C19',
                          fontWeight: 700,
                          fontSize: '15px',
                          padding: '12px 28px',
                          borderRadius: '30px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                          textDecoration: 'none'
                        }}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigate) onNavigate('products');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        Explore Smart Hardware
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 2 */}
            <div className="row panel-item" style={{ marginBottom: '60px' }}>
              <div className="project-box-item">
                <div className="project-thumb">
                  <figure className="reveal">
                    <img
                      src="/assets/images/vishodhanam/deploy_airport.jpg"
                      alt="Commercial DOOH Digital Screen Hub at Transit Terminal"
                      style={{ height: '480px', width: '100%', objectFit: 'cover', borderRadius: '20px' }}
                    />
                  </figure>
                  <div
                    className="project-box two"
                    style={{
                      background: 'rgba(255, 255, 255, 0.88)',
                      backdropFilter: 'blur(25px)',
                      border: '1px solid rgba(255, 255, 255, 0.7)',
                      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
                      borderRadius: '24px',
                      padding: '36px 40px'
                    }}
                  >
                    <div className="project-content">
                      <h3 style={{ color: '#0F0C19', fontSize: '28px', fontWeight: 800, lineHeight: 1.25, margin: 0 }}>
                        Commercial DOOH
                      </h3>
                      <h3 style={{ color: '#2E7D32', fontSize: '28px', fontWeight: 800, lineHeight: 1.25, marginBottom: '14px' }}>
                        Digital Screen Hub
                      </h3>
                      <p style={{ color: '#222222', fontSize: '16.5px', lineHeight: '1.65', fontWeight: 500, marginBottom: '24px' }}>
                        High-brightness DOOH display turns public sanitation stations into revenue-generating smart city media networks.
                      </p>
                    </div>
                    <div className="project-btn">
                      <a
                        className="button"
                        href="#contact"
                        style={{
                          background: '#C2F361',
                          color: '#0F0C19',
                          fontWeight: 700,
                          fontSize: '15px',
                          padding: '12px 28px',
                          borderRadius: '30px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                          textDecoration: 'none'
                        }}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onOpenQuote) onOpenQuote();
                        }}
                      >
                        Request Pilot Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 3 */}
            <div className="row panel-item" style={{ marginBottom: '20px' }}>
              <div className="project-box-item">
                <div className="project-thumb">
                  <figure className="reveal">
                    <img
                      src="/assets/images/vishodhanam/deploy_mall.jpg"
                      alt="Automated Hydraulic Compactor in Commercial Mall"
                      style={{ height: '480px', width: '100%', objectFit: 'cover', borderRadius: '20px' }}
                    />
                  </figure>
                  <div
                    className="project-box"
                    style={{
                      background: 'rgba(255, 255, 255, 0.88)',
                      backdropFilter: 'blur(25px)',
                      border: '1px solid rgba(255, 255, 255, 0.7)',
                      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
                      borderRadius: '24px',
                      padding: '36px 40px'
                    }}
                  >
                    <div className="project-content">
                      <h3 style={{ color: '#0F0C19', fontSize: '28px', fontWeight: 800, lineHeight: 1.25, margin: 0 }}>
                        Automated Hydraulic
                      </h3>
                      <h3 style={{ color: '#2E7D32', fontSize: '28px', fontWeight: 800, lineHeight: 1.25, marginBottom: '14px' }}>
                        Compactor (4x Storage)
                      </h3>
                      <p style={{ color: '#222222', fontSize: '16.5px', lineHeight: '1.65', fontWeight: 500, marginBottom: '24px' }}>
                        Internal hydraulic press compresses waste by up to 80%, expanding bin holding volume 4x and cutting municipal pickup rounds.
                      </p>
                    </div>
                    <div className="project-btn">
                      <a
                        className="button"
                        href="#contact"
                        style={{
                          background: '#C2F361',
                          color: '#0F0C19',
                          fontWeight: 700,
                          fontSize: '15px',
                          padding: '12px 28px',
                          borderRadius: '30px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                          textDecoration: 'none'
                        }}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onOpenQuote) onOpenQuote();
                        }}
                      >
                        Free Site Assessment
                      </a>
                    </div>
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
