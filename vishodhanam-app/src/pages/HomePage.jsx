import React from 'react';
import HeroSection from '../components/HeroSection';
import CityTicker from '../components/CityTicker';
import AboutVision from '../components/AboutVision';
import HardwareShowcase from '../components/HardwareShowcase';
import ServicesGrid from '../components/ServicesGrid';
import AwardsSection from '../components/AwardsSection';
import WorkingProcess from '../components/WorkingProcess';
import DashboardSection from '../components/DashboardSection';
import FaqSection from '../components/FaqSection';
import BlogSection from '../components/BlogSection';

export default function HomePage({ onOpenQuote, onNavigate }) {
  return (
    <div className="home-page-view">
      <HeroSection onOpenQuote={onOpenQuote} onNavigate={onNavigate} />
      <CityTicker />
      <AboutVision onNavigate={onNavigate} />
      <HardwareShowcase onOpenQuote={onOpenQuote} onNavigate={onNavigate} />
      <ServicesGrid onOpenQuote={onOpenQuote} onNavigate={onNavigate} />
      <AwardsSection />
      <WorkingProcess />
      <DashboardSection onOpenQuote={onOpenQuote} onNavigate={onNavigate} />
      <FaqSection onOpenQuote={onOpenQuote} />
      <BlogSection onNavigate={onNavigate} />
    </div>
  );
}
