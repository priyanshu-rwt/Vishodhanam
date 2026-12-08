import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { saveLocalLead } from '../lib/localStore';

export default function QuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    sector: 'Smart City & Municipal Body',
    units: '1 - 5 Units',
    message: '',
  });

  if (!isOpen) return null;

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
    try {
      const resp = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'quote' }),
      });
      const data = await resp.json();
      if (data.persisted === 'local' || !resp.ok) {
        saveLocalLead({ ...formData, source: 'quote' });
      }
    } catch {
      saveLocalLead({ ...formData, source: 'quote' });
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setPhoneError('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={resetAndClose} style={{ zIndex: 9999, padding: '20px' }}>
      <div
        className="modal-content-box"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#151320',
          border: '1px solid rgba(194, 243, 97, 0.4)',
          borderRadius: '24px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '36px 32px',
          position: 'relative',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.8)'
        }}
      >
        <button
          className="modal-close-btn"
          onClick={resetAndClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#FFFFFF',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '40px 15px' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'rgba(194, 243, 97, 0.15)',
                color: '#C2F361',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto',
              }}
            >
              <CheckCircle2 size={42} />
            </div>

            <h3 style={{ fontSize: '26px', color: '#FFFFFF', fontWeight: 700, marginBottom: '10px' }}>
              Enquiry Received!
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '15px', lineHeight: '1.6', marginBottom: '28px' }}>
              Thank you for contacting <strong>WasteBin Solutions India</strong>. Our municipal solutions
              team in Nagpur will reach out within 24 hours at <strong>{formData.phone || formData.email}</strong>.
            </p>

            <button
              onClick={resetAndClose}
              style={{
                background: '#C2F361',
                color: '#0F0C19',
                border: 'none',
                borderRadius: '30px',
                padding: '12px 34px',
                fontSize: '15px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Close Window
            </button>
          </div>
        ) : (
          <>
            <div className="section-sub-title mb-2">
              <span
                style={{
                  background: 'rgba(194, 243, 97, 0.15)',
                  color: '#C2F361',
                  border: '1px solid rgba(194, 243, 97, 0.4)',
                  borderRadius: '30px',
                  padding: '4px 16px',
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  display: 'inline-block'
                }}
              >
                Deployment Proposal
              </span>
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#FFFFFF', marginBottom: '6px' }}>
              Request Vishodhanam Quote & Demo
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '14px', lineHeight: '1.5', marginBottom: '22px' }}>
              Get customized unit specifications, DOOH screen revenue models, and trial pilots.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="quote-form-grid">
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: 'rgba(255, 255, 255, 0.07)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                    Company / Municipality *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Pune Smart City / Mall"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: 'rgba(255, 255, 255, 0.07)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div className="quote-form-grid">
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                    Phone Number (Digits only) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    maxLength={14}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: 'rgba(255, 255, 255, 0.07)',
                      border: phoneError ? '1px solid #FF5252' : '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                  {phoneError && (
                    <span style={{ color: '#FF5252', fontSize: '11.5px', marginTop: '4px', display: 'block' }}>
                      {phoneError}
                    </span>
                  )}
                </div>

                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                    Official Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: 'rgba(255, 255, 255, 0.07)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div className="quote-form-grid">
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                    Sector / Environment
                  </label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: '#201D2D',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '13.5px',
                      outline: 'none'
                    }}
                  >
                    <option>Smart City & Municipal Body</option>
                    <option>Airport & Railway Concourse</option>
                    <option>Shopping Mall & Retail Center</option>
                    <option>Tech Park & Corporate Campus</option>
                    <option>Hospital & Healthcare Facility</option>
                    <option>University & Educational Campus</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                    Estimated Units
                  </label>
                  <select
                    value={formData.units}
                    onChange={(e) => setFormData({ ...formData, units: e.target.value })}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: '#201D2D',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '13.5px',
                      outline: 'none'
                    }}
                  >
                    <option>1 - 5 Units (Pilot)</option>
                    <option>6 - 20 Units</option>
                    <option>21 - 50 Units</option>
                    <option>50+ Units (City Fleet)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                  Specific Requirements / Location
                </label>
                <textarea
                  rows="3"
                  placeholder="Tell us about the site location, footfall, or specific waste streams..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    minHeight: '85px',
                    background: 'rgba(255, 255, 255, 0.07)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    outline: 'none'
                  }}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  background: '#C2F361',
                  color: '#0F0C19',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '14px 28px',
                  fontSize: '15px',
                  fontWeight: 700,
                  width: '100%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(194, 243, 97, 0.35)',
                  marginTop: '10px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#C2F361';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Submit Proposal Request
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0F0C19',
                    color: '#C2F361',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px'
                  }}
                >
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
