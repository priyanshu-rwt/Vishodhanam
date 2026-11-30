import React from 'react';

export default function DashboardSection({ onOpenQuote, onNavigate }) {
  return (
    <section className="work-history-section" id="dashboard">
      <div className="auto-container">
        <div className="row">
          <div className="sec-title text-center">
            <div className="section-sub-title">
              <span className="sub-title-2 text-anime-3">OUR WORK HISTORY</span>
            </div>
            <div className="section-title">
              <h2 className="title-anim">See How We’re Powering Clean</h2>
              <h2 className="title-anim">Cities Across India</h2>
            </div>
          </div>
        </div>

        {/* Panel 1 */}
        <div className="row work-panel">
          <div className="col-xl-7 col-lg-7">
            <div className="project-work-info">
              <h2 className="work-info-title">Nagpur Smart City Pilot Deployment</h2>
              <p className="work-info-desc">
                We designed and deployed our autonomous 4-way segregation SmartBins across key urban corridors, providing continuous real-time telemetry and clean public hygiene.
              </p>
              <div className="work-info-meta">
                <ul>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon1.png" alt="work-icon" />Location</p>
                    <span>Nagpur, Maharashtra</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon2.png" alt="work-icon" />Waste Handled</p>
                    <span>Plastic, Metal, Paper, Organic</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon3.png" alt="work-icon" />Chamber Capacity</p>
                    <span>4x Compaction (120L x 4)</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon4.png" alt="work-icon" />Sorting Purity</p>
                    <span>98.4% Source Accuracy</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon5.png" alt="work-icon" />DOOH Ad Reach</p>
                    <span>120k Views/Day</span>
                  </li>
                </ul>
              </div>
              <div className="work-info-btn">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenQuote) onOpenQuote();
                  }}
                >
                  View Details<i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-5">
            <div className="work-info-thumb image-anime">
              <figure className="reveal">
                <img src="/assets/images/vishodhanam/dashboard_ui.jpg" alt="work-thumb" />
              </figure>
            </div>
          </div>
          
        </div>

        {/* Panel 2 */}
        <div className="row work-panel">
          <div className="col-xl-5 col-lg-5">
            <div className="work-info-thumb image-anime">
              <figure className="reveal">
                <img src="/assets/images/vishodhanam/deploy_airport.jpg" alt="work-thumb" />
              </figure>
            </div>
          </div>
          <div className="col-xl-7 col-lg-7">
            <div className="project-work-info gap">
              <h2 className="work-info-title">Commercial Retail Mall & Airport Transit</h2>
              <p className="work-info-desc">
                High-density commercial installation delivering immaculate waste hygiene while commercializing the public space through commercial 4K digital advertising displays.
              </p>
              <div className="work-info-meta">
                <ul>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon1.png" alt="work-icon" />Location</p>
                    <span>Mumbai & Pune Transit</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon2.png" alt="work-icon" />Daily Footfall</p>
                    <span>45,000+ Citizens</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon3.png" alt="work-icon" />Compaction Ratio</p>
                    <span>4:1 Volume Reduction</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon4.png" alt="work-icon" />Pickup Efficiency</p>
                    <span>-62% Truck Rounds</span>
                  </li>
                  <li>
                    <p><img src="/assets/images/demo-image/work-icon5.png" alt="work-icon" />Telemetry Relay</p>
                    <span>Real-Time Cloud IoT</span>
                  </li>
                </ul>
              </div>
              <div className="work-info-btn">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenQuote) onOpenQuote();
                  }}
                >
                  View Details<i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
