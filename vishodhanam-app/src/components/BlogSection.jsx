import React from 'react';

export default function BlogSection({ onNavigate }) {
  return (
    <div className="blog-section-one" id="media">
      <div className="auto-container">
        <div className="row">
          <div className="sec-title text-center">
            <div className="section-sub-title">
              <span className="sub-title-2 text-anime-3">Our Blog</span>
            </div>
            <div className="section-title">
              <h1 className="title-anim">Industry Insights & Updates</h1>
            </div>
          </div>
        </div>
        <div className="row">
          {/* Blog 1 */}
          <div className="col-xl-4 col-lg-4 col-md-6 mb-4 d-flex">
            <div
              className="single-blog-box"
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '20px'
              }}
            >
              <div className="blog-thumb reveal image-anime">
                <img
                  src="/assets/images/vishodhanam/smartbin_hero.jpg"
                  alt="thumb"
                  style={{ width: '100%', height: '230px', objectFit: 'cover', borderRadius: '15px' }}
                />
              </div>
              <div className="blog-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="blog-date">
                    <h2>27 <span>Nov</span></h2>
                  </div>
                  <h2 className="blog-title" style={{ minHeight: '68px', display: 'flex', alignItems: 'flex-start' }}>
                    <a
                      href="#media"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate('media');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Why 80% Unsegregated Waste in India Demands AI
                    </a>
                  </h2>
                </div>
                <div className="blog-bottom" style={{ marginTop: 'auto' }}>
                  <div className="blog-user">
                    <img src="/assets/images/demo-image/autor1.png" alt="autor" />
                    <a href="#media">By - Vishodhanam Research</a>
                  </div>
                  <div className="blog-comment">
                    <span> (0) Comments </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Blog 2 */}
          <div className="col-xl-4 col-lg-4 col-md-6 mb-4 d-flex">
            <div
              className="single-blog-box"
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '20px'
              }}
            >
              <div className="blog-thumb reveal image-anime">
                <img
                  src="/assets/images/vishodhanam/smartbin_hardware_front.jpg"
                  alt="thumb"
                  style={{ width: '100%', height: '230px', objectFit: 'cover', borderRadius: '15px' }}
                />
              </div>
              <div className="blog-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="blog-date">
                    <h2>29 <span>Nov</span></h2>
                  </div>
                  <h2 className="blog-title" style={{ minHeight: '68px', display: 'flex', alignItems: 'flex-start' }}>
                    <a
                      href="#media"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate('media');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Hydraulic Compaction Cuts Collection Trips 60%
                    </a>
                  </h2>
                </div>
                <div className="blog-bottom" style={{ marginTop: 'auto' }}>
                  <div className="blog-user">
                    <img src="/assets/images/demo-image/autor2.png" alt="autor" />
                    <a href="#media">By - Smart City Tech</a>
                  </div>
                  <div className="blog-comment">
                    <span> (0) Comments </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Blog 3 */}
          <div className="col-xl-4 col-lg-4 col-md-6 mb-4 d-flex">
            <div
              className="single-blog-box"
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '20px'
              }}
            >
              <div className="blog-thumb reveal image-anime">
                <img
                  src="/assets/images/vishodhanam/deploy_mall.jpg"
                  alt="thumb"
                  style={{ width: '100%', height: '230px', objectFit: 'cover', borderRadius: '15px' }}
                />
              </div>
              <div className="blog-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="blog-date">
                    <h2>30 <span>Nov</span></h2>
                  </div>
                  <h2 className="blog-title" style={{ minHeight: '68px', display: 'flex', alignItems: 'flex-start' }}>
                    <a
                      href="#media"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate('media');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      The Economics of DOOH Smart Bins & Recurring ROI
                    </a>
                  </h2>
                </div>
                <div className="blog-bottom" style={{ marginTop: 'auto' }}>
                  <div className="blog-user">
                    <img src="/assets/images/demo-image/autor8.png" alt="autor" />
                    <a href="#media">By - Municipal ESG</a>
                  </div>
                  <div className="blog-comment">
                    <span> (0) Comments </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
