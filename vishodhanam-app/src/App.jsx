import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import MediaPage from './pages/MediaPage';
import ContactPage from './pages/ContactPage';
import AdminPanelPage from './pages/AdminPanelPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Sync with URL hash if present
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'panel' || hash === 'admin') {
        setActivePage('admin');
      } else if (['home', 'about', 'products', 'media', 'contact'].includes(hash)) {
        setActivePage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = () => {
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteModalOpen(false);
  };

  return (
    <div className="vishodhanam-app-root">
      {/* Serenic Preloader on initial load */}
      <Preloader />

      {/* Top Sticky Navigation with 5 Pages */}
      <Header
        activePage={activePage}
        onNavigate={navigateToPage}
        onOpenQuote={handleOpenQuote}
      />

      {/* Page Routing */}
      <main>
        {activePage === 'home' && (
          <HomePage onOpenQuote={handleOpenQuote} onNavigate={navigateToPage} />
        )}

        {activePage === 'about' && (
          <AboutPage onOpenQuote={handleOpenQuote} onNavigate={navigateToPage} />
        )}

        {activePage === 'products' && (
          <ProductsPage onOpenQuote={handleOpenQuote} onNavigate={navigateToPage} />
        )}

        {activePage === 'media' && (
          <MediaPage onOpenQuote={handleOpenQuote} onNavigate={navigateToPage} />
        )}

        {activePage === 'contact' && (
          <ContactPage onNavigate={navigateToPage} />
        )}

        {activePage === 'admin' && (
          <AdminPanelPage onNavigate={navigateToPage} />
        )}
      </main>

      {/* Footer with 5 Page Links, Technology, and Contact Info */}
      <Footer onOpenQuote={handleOpenQuote} onNavigate={navigateToPage} />

      {/* Interactive Modal for Quote & Demo Request */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={handleCloseQuote} />

      {/* Serenic Circular Scroll-To-Top Indicator */}
      <ScrollToTop />
    </div>
  );
}
