import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import { saveLocalLead } from '../lib/localStore';

export default function ContactPage({ onNavigate }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handlePhoneChange = (e) => {
    // Strictly restrict to digits and optional leading +
    const val = e.target.value.replace(/[^0-9+]/g, '');
    setFormData({ ...formData, phone: val });
    if (phoneError) setPhoneError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digits = formData.phone.replace(/[^0-9]/g, '');
    if (digits.length < 10) {
      setPhoneError('Please enter a valid phone number (at least 10 digits)');
      return;
    }

    setSubmitting(true);
    const payload = {
      source: 'contact',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      organization: formData.subject,
      message: formData.message,
    };

    try {
      const resp = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
      if (data.persisted === 'local' || !resp.ok) {
        saveLocalLead(payload);
      }
    } catch {
      saveLocalLead(payload);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="contact-page-view">
      {/* 1. Serenic Breadcrumb Banner */}
      <PageBanner
        title="Contact Us"
        subtitle="Schedule an on-site physical demonstration, request municipal tenders, or connect with our engineering division."
        actionText="Get In Touch"
        onAction={() => {
          const el = document.getElementById('contact-form-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Serenic Contact 3-Box Section with Background Image */}
      <div className="contact-info-banner-area" style={{ padding: '70px 0 30px', background: '#F8FAF5' }}>
        <div className="container">
          <div
            className="row contact-info_item align-items-center"
            style={{
              backgroundImage: 'linear-gradient(rgba(15, 12, 25, 0.45), rgba(15, 12, 25, 0.7)), url(/assets/images/inner-page/contact-bg.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '24px',
              padding: '40px 20px',
              margin: '0',
              boxShadow: '0 16px 45px rgba(0, 0, 0, 0.12)'
            }}
          >
            {/* Box 1 */}
            <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
              <div className="contact-service-box" style={{ padding: '24px 15px', textAlign: 'center' }}>
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '2px solid rgba(255, 255, 255, 0.35)',
                    color: '#C2F361',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    marginBottom: '16px'
                  }}
                >
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="contact-address">
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
                    Headquarters & Hub
                  </h3>
                  <span style={{ fontSize: '14.5px', color: 'rgba(255, 255, 255, 0.9)', lineHeight: '1.6', display: 'block' }}>
                    Snehadeep Appt. Plot No. 19, Flat No. 102,<br />
                    WHC Road, Surendra Nagar, Nagpur-440 015
                  </span>
                </div>
              </div>
            </div>

            {/* Box 2 */}
            <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
              <div className="contact-service-box" style={{ padding: '24px 15px', textAlign: 'center' }}>
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '2px solid rgba(255, 255, 255, 0.35)',
                    color: '#C2F361',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    marginBottom: '16px'
                  }}
                >
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="contact-address">
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
                    Direct Telephony
                  </h3>
                  <span style={{ fontSize: '15px', color: '#FFFFFF', lineHeight: '1.6', display: 'block' }}>
                    <a href="tel:7875999777" style={{ color: '#FFFFFF', textDecoration: 'none', fontWeight: 600 }}>+91 7875999777</a><br />
                    <a href="tel:9284149958" style={{ color: '#FFFFFF', textDecoration: 'none', fontWeight: 600 }}>+91 9284149958</a>
                  </span>
                  <span style={{ fontSize: '12.5px', color: '#C2F361', marginTop: '6px', display: 'block', fontWeight: 500 }}>
                    Mon - Sat: 9:00 AM - 7:00 PM IST
                  </span>
                </div>
              </div>
            </div>

            {/* Box 3 */}
            <div className="col-lg-4 col-md-6">
              <div className="contact-service-box last" style={{ padding: '24px 15px', textAlign: 'center' }}>
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '2px solid rgba(255, 255, 255, 0.35)',
                    color: '#C2F361',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    marginBottom: '16px'
                  }}
                >
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="contact-address">
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
                    Official Support
                  </h3>
                  <span style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.95)', lineHeight: '1.6', display: 'block' }}>
                    <a href="mailto:vishodhanaminfo@gmail.com" style={{ color: '#C2F361', textDecoration: 'none', fontWeight: 600 }}>
                      vishodhanaminfo@gmail.com
                    </a>
                  </span>
                  <span style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.8)', marginTop: '6px', display: 'block' }}>
                    Prompt technical responses within 24h
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Serenic Contact & Map Section */}
      <div className="contact-section" id="contact-form-section" style={{ padding: '60px 0 110px', background: '#F8FAF5' }}>
        <div className="container">
          <div className="row align-items-center">
            {/* Left: Google Map */}
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div
                className="google-map-wrapper"
                style={{
                  position: 'relative',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 16px 45px rgba(0, 0, 0, 0.08)',
                  border: '1px solid rgba(15, 12, 25, 0.08)'
                }}
              >
                <iframe
                  title="Vishodhanam Nagpur Headquarters"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.464619477546!2d79.0628!3d21.1345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0628e811111%3A0x7c73245037d45543!2sSurendra%20Nagar%2C%20Nagpur%2C%20Maharashtra%20440015!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  height="580"
                  width="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    right: '20px',
                    background: 'rgba(15, 12, 25, 0.9)',
                    backdropFilter: 'blur(12px)',
                    padding: '14px 22px',
                    borderRadius: '16px',
                    border: '1px solid rgba(194, 243, 97, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#C2F361',
                      boxShadow: '0 0 10px #C2F361',
                      flexShrink: 0
                    }}
                  ></span>
                  <div style={{ color: '#FFFFFF', fontSize: '13.5px', fontWeight: 600 }}>
                    WasteBin Solutions India Pvt. Ltd • Surendra Nagar, Nagpur
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="col-lg-6">
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  padding: '44px 38px',
                  boxShadow: '0 16px 45px rgba(0, 0, 0, 0.05)',
                  border: '1px solid rgba(15, 12, 25, 0.08)'
                }}
              >
                <div className="section-sub-title mb-2">
                  <span
                    className="sub-title text-anime-3"
                    style={{
                      background: 'rgba(46, 125, 50, 0.1)',
                      color: '#2E7D32',
                      border: '1px solid rgba(46, 125, 50, 0.25)',
                      borderRadius: '30px',
                      padding: '4px 18px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      display: 'inline-block'
                    }}
                  >
                    Get In Touch
                  </span>
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(26px, 2.5vw, 34px)',
                    fontWeight: 700,
                    color: '#0F0C19',
                    lineHeight: '1.25',
                    marginTop: '8px',
                    marginBottom: '10px'
                  }}
                >
                  Connect with Vishodhanam
                </h2>
                <p style={{ fontSize: '15px', color: '#666666', lineHeight: '1.6', marginBottom: '28px' }}>
                  Reach out for municipality pilot partnerships, commercial DOOH queries, or tech specifications.
                </p>

                {submitted ? (
                  <div
                    style={{
                      background: 'rgba(46, 125, 50, 0.08)',
                      border: '1px solid rgba(46, 125, 50, 0.3)',
                      borderRadius: '16px',
                      padding: '36px 24px',
                      textAlign: 'center',
                    }}
                  >
                    <i className="fa-solid fa-circle-check" style={{ fontSize: '46px', color: '#2E7D32', marginBottom: '16px' }}></i>
                    <h3 style={{ color: '#0F0C19', fontSize: '22px', fontWeight: 700, marginBottom: '8px' }}>
                      Thank You for Reaching Out!
                    </h3>
                    <p style={{ color: '#555555', margin: 0, fontSize: '15px', lineHeight: '1.6' }}>
                      Our smart city engineering and operations team in Nagpur will contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-lg-6 col-md-6">
                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#444444', marginBottom: '6px', display: 'block' }}>
                          Your Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Rajesh Kumar"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          style={{
                            width: '100%',
                            height: '50px',
                            background: '#F9FAF5',
                            border: '1px solid rgba(15, 12, 25, 0.12)',
                            borderRadius: '12px',
                            padding: '0 16px',
                            fontSize: '14.5px',
                            color: '#0F0C19',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                          }}
                        />
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#444444', marginBottom: '6px', display: 'block' }}>
                          Your E-Mail *
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. rajesh@smartcity.org"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          style={{
                            width: '100%',
                            height: '50px',
                            background: '#F9FAF5',
                            border: '1px solid rgba(15, 12, 25, 0.12)',
                            borderRadius: '12px',
                            padding: '0 16px',
                            fontSize: '14.5px',
                            color: '#0F0C19',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                          }}
                        />
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#444444', marginBottom: '6px', display: 'block' }}>
                          Phone Number (Digits only) *
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          required
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          maxLength={14}
                          style={{
                            width: '100%',
                            height: '50px',
                            background: '#F9FAF5',
                            border: phoneError ? '1px solid #D32F2F' : '1px solid rgba(15, 12, 25, 0.12)',
                            borderRadius: '12px',
                            padding: '0 16px',
                            fontSize: '14.5px',
                            color: '#0F0C19',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                          }}
                        />
                        {phoneError && (
                          <span style={{ color: '#D32F2F', fontSize: '12px', marginTop: '4px', display: 'block', fontWeight: 500 }}>
                            {phoneError}
                          </span>
                        )}
                      </div>

                      <div className="col-lg-6 col-md-6">
                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#444444', marginBottom: '6px', display: 'block' }}>
                          Organization / Sector
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Municipal Corp / Retail Mall"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          style={{
                            width: '100%',
                            height: '50px',
                            background: '#F9FAF5',
                            border: '1px solid rgba(15, 12, 25, 0.12)',
                            borderRadius: '12px',
                            padding: '0 16px',
                            fontSize: '14.5px',
                            color: '#0F0C19',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                          }}
                        />
                      </div>

                      <div className="col-lg-12">
                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#444444', marginBottom: '6px', display: 'block' }}>
                          Your Message / Project Requirements *
                        </label>
                        <textarea
                          placeholder="Tell us about your city, site location, pilot timeline, or hardware questions..."
                          rows="4"
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          style={{
                            width: '100%',
                            minHeight: '120px',
                            background: '#F9FAF5',
                            border: '1px solid rgba(15, 12, 25, 0.12)',
                            borderRadius: '12px',
                            padding: '12px 16px',
                            fontSize: '14.5px',
                            color: '#0F0C19',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                          }}
                        />
                      </div>

                      <div className="col-lg-12 mt-3">
                        <button
                          type="submit"
                          disabled={submitting}
                          style={{
                            background: '#0F0C19',
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '30px',
                            padding: '14px 34px',
                            fontSize: '15px',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '12px',
                            cursor: 'pointer',
                            boxShadow: '0 6px 20px rgba(15, 12, 25, 0.2)',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          Send Message
                          <span
                            style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              background: '#C2F361',
                              color: '#0F0C19',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px'
                            }}
                          >
                            <i className="fa-solid fa-arrow-right"></i>
                          </span>
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
