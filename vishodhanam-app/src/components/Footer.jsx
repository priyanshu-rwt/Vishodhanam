import React, { useState } from 'react';
import { saveLocalSubscriber } from '../lib/localStore';

export default function Footer({ onOpenQuote, onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      const resp = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await resp.json();
      if (data.persisted === 'local' || !resp.ok) {
        saveLocalSubscriber(email);
      }
    } catch {
      saveLocalSubscriber(email);
    } finally {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleNav = (pageId, e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="main-footer-one two"
      style={{ backgroundImage: 'url(/assets/images/demo-image/footer-bg2.png)' }}
      id="contact"
    >
      <div className="main-footer-section">
        <div className="auto-container">
          {/* Top Banner Row */}
          <div className="row footer-upp align-items-center">
            <div className="col-xl-8 col-lg-8">
              <div className="footer-section-title">
                <h1 className="title-anim">
                  Ready to Transform Your City <br />with Vishodhanam?
                </h1>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4">
              <div className="footer-btn">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenQuote) onOpenQuote();
                  }}
                >
                  Get A Quote{' '}
                  <span>
                    <svg width="12" height="13" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.0275 10.3323L0.600154 19.9402C0.417448 20.0549 0.176392 19.9997 0.0617609 19.8169C0.0259209 19.7598 0.00548308 19.6944 0.00243734 19.627C-0.000608401 19.5596 0.0138417 19.4926 0.0443808 19.4325L4.76123 10.0007L0.042428 0.567436C-0.0552523 0.375122 0.0214545 0.140041 0.213769 0.0423222C0.273893 0.011776 0.340904 -0.00267982 0.408275 0.000366211C0.475645 0.00341225 0.541079 0.0238552 0.598202 0.0597019L16.0255 9.6676C16.2088 9.78121 16.2654 10.022 16.1517 10.2053C16.12 10.2566 16.0768 10.2998 16.0255 10.3316L16.0275 10.3323Z" fill="#C2F361" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* 4 Columns */}
          <div className="row">
            {/* Column 1: Logo & Newsletter */}
            <div className="col-xl-4 col-lg-4 col-md-6 mb-4 mb-lg-0">
              <div className="footer-widget-content social">
                <div className="logo mb-3">
                  <a href="#home" onClick={(e) => handleNav('home', e)}>
                    <img src="/assets/images/vishodhanam/logo-dark-nav.png" alt="Vishodhanam Logo" style={{ height: '48px', width: 'auto', objectFit: 'contain' }} />
                  </a>
                </div>
                <div className="footer-desc">
                  <span>SUBSCRIBE</span> FOR LATEST UPDATES & <br />SMART CITY ANNOUNCEMENTS
                </div>
                <form onSubmit={handleSubscribe}>
                  <div className="subscribe-box">
                    <input
                      type="email"
                      placeholder={subscribed ? 'Thank You!' : 'Enter your email address'}
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button type="submit">
                      <span><i className="fa-solid fa-location-arrow fa-fw"></i></span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Column 2: 5 Core Pages */}
            <div className="col-xl-2 col-lg-2 col-md-6 col-sm-12 mb-4 mb-lg-0">
              <div className="footer-widget-content" style={{ paddingLeft: '10px' }}>
                <h2 className="footer-title">Main Pages</h2>
                <ul className="footer-menu">
                  <li><a href="#home" onClick={(e) => handleNav('home', e)}>Home Page</a></li>
                  <li><a href="#about" onClick={(e) => handleNav('about', e)}>About Us</a></li>
                  <li><a href="#products" onClick={(e) => handleNav('products', e)}>Our Products</a></li>
                  <li><a href="#media" onClick={(e) => handleNav('media', e)}>Media & Gallery</a></li>
                  <li><a href="#contact" onClick={(e) => handleNav('contact', e)}>Contact Us</a></li>
                </ul>
              </div>
            </div>

            {/* Column 3: Technologies */}
            <div className="col-xl-2 col-lg-2 col-md-6 col-sm-12 mb-4 mb-lg-0">
              <div className="footer-widget-content" style={{ paddingLeft: '10px' }}>
                <h2 className="footer-title">Technology</h2>
                <ul className="footer-menu">
                  <li><a href="#products" onClick={(e) => handleNav('products', e)}>4-Way Segregation</a></li>
                  <li><a href="#products" onClick={(e) => handleNav('products', e)}>AI Optical Recognition</a></li>
                  <li><a href="#products" onClick={(e) => handleNav('products', e)}>Hydraulic Compression</a></li>
                  <li><a href="#products" onClick={(e) => handleNav('products', e)}>Cloud Telemetry Hub</a></li>
                  <li><a href="#products" onClick={(e) => handleNav('products', e)}>Commercial DOOH Display</a></li>
                </ul>
              </div>
            </div>

            {/* Column 4: Contact HQ */}
            <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12">
              <div className="footer-widget-content" style={{ paddingLeft: '15px' }}>
                <h2 className="footer-title">Contact Us</h2>
                <div className="footer-content">
                  <div className="location" style={{ fontSize: '15px', lineHeight: '24px', paddingBottom: '20px' }}>
                    <span style={{ fontSize: '17px', paddingBottom: '8px', color: '#FFFFFF' }}>Our Address</span>
                    Snehadeep Appt. Plot No. 19, Flat No. 102, WHC Road, Surendra Nagar, Nagpur-440 015
                  </div>
                  <ul className="contact-info mt-2" style={{ paddingLeft: 0, listStyle: 'none' }}>
                    <li className="email-text" style={{ padding: '0 0 10px 0' }}>
                      <a href="tel:7875999777" style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.75)', textDecoration: 'none' }}>
                        <i className="fa-solid fa-phone" style={{ marginRight: '8px', color: '#C2F361' }}></i>
                        Call: +91 7875999777 / 9284149958
                      </a>
                    </li>
                    <li className="email-address mt-2" style={{ padding: '0 0 15px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                      <a
                        href="mailto:vishodhanaminfo@gmail.com"
                        style={{
                          padding: 0,
                          fontSize: '15.5px',
                          color: '#C2F361',
                          fontWeight: 500,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          textDecoration: 'none',
                          wordBreak: 'break-all'
                        }}
                      >
                        <i className="fa-solid fa-envelope" style={{ color: '#C2F361' }}></i>
                        vishodhanaminfo@gmail.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="copyright-text text-center">
                <a href="#home">&copy; Vishodhanam 2026</a> . WasteBin Solutions India Pvt. Ltd. All rights reserved. ·{' '}
                <a
                  href="#admin"
                  onClick={(e) => handleNav('admin', e)}
                  style={{ color: '#C2F361', textDecoration: 'none', fontWeight: 600 }}
                >
                  Operations Panel
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
