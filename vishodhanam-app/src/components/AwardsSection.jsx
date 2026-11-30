import React from 'react';

export default function AwardsSection() {
  return (
    <div className="awards-section-one" id="awards">
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-xl-5 col-lg-5">
            <div className="sec-title">
              <div className="section-sub-title">
                <span className="sub-title-2 text-anime-3">Awards</span>
              </div>
              <div className="section-title">
                <h1 className="title-anim" style={{ fontSize: '43px', lineHeight: '1.2' }}>Recognized Outstanding</h1>
                <h1 className="title-anim" style={{ fontSize: '43px', lineHeight: '1.2' }}>for Performance</h1>
              </div>
            </div>
            <div className="award-thumb image-anime">
              <figure className="reveal">
                <img
                  src="/assets/images/vishodhanam/smartbin_park_large.jpg"
                  alt="Vishodhanam Award-Winning Field Installation"
                  style={{ borderRadius: '16px', objectFit: 'cover', width: '100%', maxHeight: '420px' }}
                />
              </figure>
            </div>
          </div>
          <div className="col-xl-7 col-lg-7">
            <div className="awards-wrapper">
              <div className="award-item">
                <span className="year">2024</span>
                <h2 style={{ fontSize: '22px', lineHeight: '32px' }}>GreenTech Smart City Innovation Award 2024</h2>
                <div className="icon">
                  <img src="/assets/images/demo-image/award-icon1.png" alt="award-icon" />
                </div>
              </div>
              <div className="award-item">
                <span className="year">2023</span>
                <h2 style={{ fontSize: '22px', lineHeight: '32px' }}>Swachh Bharat Clean Tech Impact Prize</h2>
                <div className="icon">
                  <img src="/assets/images/demo-image/award-icon2.png" alt="award-icon" />
                </div>
              </div>
              <div className="award-item">
                <span className="year">2022</span>
                <h2 style={{ fontSize: '22px', lineHeight: '32px' }}>Make in India Urban IoT Accelerator Honor</h2>
                <div className="icon">
                  <img src="/assets/images/demo-image/award-icon3.png" alt="award-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
