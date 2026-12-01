import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function Header({ activePage, onNavigate, onOpenQuote }) {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Our Products' },
    { id: 'media', label: 'Media' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNav = (id, e) => {
    e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHeaderSolid = isSticky;

  return (
    <>
      <div
        className={`serinic-header-area style-two ${isHeaderSolid ? 'sticky-active' : ''}`}
        id="sticky-header"
      >
        <div className="auto-container">
          <div className="row align-items-center">
            {/* Logo Column */}
            <div className="col-xl-4 col-lg-3 col-8">
              <div className="header-logo">
                <a
                  className="active_logo brand-logo-lockup"
                  href="#home"
                  style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
                  onClick={(e) => handleNav('home', e)}
                >
                  <img
                    src="/assets/images/vishodhanam/logo-dark-nav.png"
                    alt="Vishodhanam Logo"
                    className="logo-icon-img"
                    style={{
                      height: '58px',
                      maxHeight: '62px',
                      width: 'auto',
                      objectFit: 'contain',
                      display: 'block',
                      filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.5))'
                    }}
                  />
                </a>
              </div>
            </div>

            {/* Desktop Navigation Menu */}
            <div className="col-xl-5 col-lg-6 d-none d-lg-block">
              <div className="header-menu">
                <ul className="nav_scroll">
                  {navLinks.map((link) => (
                    <li
                      key={link.id}
                      className={activePage === link.id ? 'current' : ''}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleNav(link.id, e)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quote Button & Mobile Hamburger */}
            <div className="col-xl-3 col-lg-3 col-4 text-end">
              <div className="d-flex align-items-center justify-content-end gap-3">
                <div className="header-btn d-none d-lg-block">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenQuote();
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

                <button
                  className="mobile-menu-btn d-lg-none"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open mobile menu"
                >
                  <span className="serenic-hamburger" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <button
          className="drawer-close-btn"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X size={26} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/assets/images/vishodhanam/logo-dark-nav.png"
            alt="Vishodhanam Logo"
            style={{ height: '44px', width: 'auto', objectFit: 'contain' }}
          />
        </div>

        <nav className="mobile-nav-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activePage === link.id ? 'active' : ''}
              onClick={(e) => handleNav(link.id, e)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-btn mt-4">
          <a
            href="#contact"
            style={{ width: '100%', textAlign: 'center', display: 'block' }}
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
          >
            Get A Quote
          </a>
        </div>
      </div>
    </>
  );
}
