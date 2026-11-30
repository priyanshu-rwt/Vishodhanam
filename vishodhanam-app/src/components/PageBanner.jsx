import React from 'react';

export default function PageBanner({ title, subtitle, actionText, onAction }) {
  return (
    <div
      className="breadcumb-section d-flex align-items-center"
      style={{
        backgroundImage: 'linear-gradient(rgba(15, 12, 25, 0.65), rgba(15, 12, 25, 0.88)), url(/assets/images/vishodhanam/smart_city_hero_bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        paddingTop: '200px',
        paddingBottom: '90px',
        minHeight: '440px',
        position: 'relative'
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="breadcumb-content text-center">
              <div className="section-sub-title mb-3">
                <span
                  style={{
                    background: 'rgba(194, 243, 97, 0.15)',
                    color: '#C2F361',
                    border: '1px solid rgba(194, 243, 97, 0.4)',
                    borderRadius: '30px',
                    padding: '5px 20px',
                    fontSize: '13px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '1.2px',
                    display: 'inline-block'
                  }}
                >
                  Vishodhanam Innovation
                </span>
              </div>
              <h1
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(36px, 4.5vw, 62px)',
                  fontWeight: 700,
                  margin: '0 0 16px 0',
                  lineHeight: '1.15',
                  textShadow: '0 4px 24px rgba(0, 0, 0, 0.5)'
                }}
              >
                {title}
              </h1>
              {subtitle && (
                <p
                  style={{
                    color: 'rgba(255, 255, 255, 0.88)',
                    fontSize: '17.5px',
                    lineHeight: '1.6',
                    maxWidth: '740px',
                    margin: '0 auto 30px'
                  }}
                >
                  {subtitle}
                </p>
              )}
              {actionText && (
                <a
                  href="#action"
                  className="page-banner-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onAction) onAction();
                  }}
                >
                  {actionText} <i className="fa-solid fa-arrow-right"></i>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
