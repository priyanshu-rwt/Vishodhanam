import React from 'react';

export default function WorkingProcess() {
  return (
    <section className="process-section-two" id="process">
      <div className="auto-container">
        <div className="row">
          <div className="sec-title text-center">
            <div className="section-sub-title">
              <span className="sub-title-2 text-anime-3">HOW ITS DONE</span>
            </div>
            <div className="section-title">
              <h2 className="title-anim">4-Stage Autonomous Segregation & Processing</h2>
            </div>
          </div>
        </div>
        <div className="row">
          {/* Step 01 */}
          <div className="col-xl-4 col-lg-4">
            <div className="process-item-box mt">
              <div className="process-content">
                <div className="process-icon">
                  <img src="/assets/images/demo-image/process-icon1.png" alt="process-icon" />
                </div>
                <h2 className="process-title">
                  Optical AI Camera & <br />Waste Classification
                </h2>
                <p className="process-desc">
                  Deposit window optical sensor identifies material type in &lt;1.5 seconds, categorizing plastics, tins, paper, and food waste.
                </p>
              </div>
              <div className="process-number">01</div>
            </div>
          </div>

          {/* Step 02 */}
          <div className="col-xl-4 col-lg-4">
            <div className="process-item-box">
              <div className="process-content">
                <div className="process-icon">
                  <img src="/assets/images/demo-image/process-icon2.png" alt="process-icon" />
                </div>
                <h2 className="process-title">
                  Motorized Pulley & <br />4-Chamber Sorting
                </h2>
                <p className="process-desc">
                  High-torque stepper motor guides the multi-directional tray to cleanly deposit materials into 4 dedicated bins with 98%+ purity.
                </p>
              </div>
              <div className="process-number">02</div>
            </div>
          </div>

          {/* Step 03 */}
          <div className="col-xl-4 col-lg-4">
            <div className="process-item-box mt">
              <div className="process-content">
                <div className="process-icon">
                  <img src="/assets/images/demo-image/process-icon3.png" alt="process-icon" />
                </div>
                <h2 className="process-title">
                  Hydraulic Compaction & <br />Cloud IoT Telemetry
                </h2>
                <p className="process-desc">
                  Automated hydraulic press crushes waste by up to 80% to multiply chamber storage 4x, while ultrasonic sensors dispatch route alerts.
                </p>
              </div>
              <div className="process-number">03</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
