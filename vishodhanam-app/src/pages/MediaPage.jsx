import React, { useState, useEffect } from 'react';
import PageBanner from '../components/PageBanner';
import { X, Video } from 'lucide-react';
import { getLocalVideos } from '../lib/localStore';
import { parseVideoSource } from '../lib/videoHelper';

export default function MediaPage({ onOpenQuote, onNavigate }) {
  const [filter, setFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [recordedVideos, setRecordedVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function loadPublicVideos() {
      try {
        const resp = await fetch('/api/videos');
        const data = await resp.json();
        if (!mounted) return;
        const list = data.configured ? data.videos : getLocalVideos(true);
        setRecordedVideos(list || []);
      } catch {
        if (mounted) setRecordedVideos(getLocalVideos(true));
      }
    }
    loadPublicVideos();
    return () => {
      mounted = false;
    };
  }, []);

  const galleryItems = [
    {
      id: 1,
      category: 'deployments',
      badge: 'Shopping Mall',
      title: 'Commercial Retail Atrium Deployment',
      desc: 'Vishodhanam smartbin placed in high-density shopping center corridor with real-time DOOH branding.',
      image: '/assets/images/vishodhanam/deploy_mall.jpg',
    },
    {
      id: 2,
      category: 'deployments',
      badge: 'Airport Transit',
      title: 'International Airport Gate Concourse',
      desc: '24/7 continuous automatic segregation in terminal concourse maintaining international sanitation standards.',
      image: '/assets/images/vishodhanam/deploy_airport.jpg',
    },
    {
      id: 3,
      category: 'deployments',
      badge: 'Public Park',
      title: 'Municipal Civic Park & Walkway',
      desc: 'Weather-resistant outdoor deployment equipped with heavy-duty mobility casters and zero overflow alerts.',
      image: '/assets/images/vishodhanam/deploy_park.jpg',
    },
    {
      id: 4,
      category: 'hardware',
      badge: 'Front View',
      title: 'Front Interface & Commercial Screen',
      desc: 'Dual waste drop windows, LED touch diagnostic screen, and commercial advertisement display.',
      image: '/assets/images/vishodhanam/smartbin_hardware_front.jpg',
    },
    {
      id: 5,
      category: 'hardware',
      badge: 'Rear Mechanism',
      title: 'Internal Pulley Motor & AI Camera',
      desc: 'High-speed stepper motor and pulley track routing items into 4 segregated chambers in under 1.5s.',
      image: '/assets/images/vishodhanam/smartbin_hardware_back.jpg',
    },
    {
      id: 6,
      category: 'dashboard',
      badge: 'Cloud Telemetry',
      title: 'Granular Waste Analytics Console',
      desc: 'Real-time telemetry showing 85.2k KG plastic, 96.1k KG metal, and 65.1k KG CO2 reduction metrics.',
      image: '/assets/images/vishodhanam/dashboard_ui.jpg',
    },
    {
      id: 7,
      category: 'deployments',
      badge: 'Smart Campus',
      title: 'Educational Campus Walkway',
      desc: 'Solar-ready outdoor installation educating students on responsible source segregation.',
      image: '/assets/images/vishodhanam/smartbin_park_large.jpg',
    },
    {
      id: 8,
      category: 'hardware',
      badge: 'Isometric Model',
      title: 'Full Exterior Assembly',
      desc: 'Ergonomic exterior build featuring Swachh Bharat and Make In India certified components.',
      image: '/assets/images/vishodhanam/smartbin_hero.jpg',
    },
  ];

  const articles = [
    {
      date: '24 NOV',
      title: 'Tackling India’s 200 Million Ton Waste Wave with Optical AI',
      desc: 'How automated image recognition eliminates human sorting error and increases recycling yields by 400%.',
      author: 'WasteBin Solutions India Research Team',
    },
    {
      date: '18 NOV',
      title: 'Turning Waste Infrastructure into DOOH Revenue Channels',
      desc: 'How high-definition advertising screens allow municipalities and mall operators to recover equipment costs within 12 months.',
      author: 'Smart City Commercial Insights',
    },
    {
      date: '05 NOV',
      title: 'Real-Time Ultrasonic IoT Telemetry in Public Spaces',
      desc: 'A case study on dynamic sanitation route dispatching in Nagpur and tier-2 smart city clusters.',
      author: 'IoT Engineering Group',
    },
  ];

  const filteredItems =
    filter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <div className="media-page-view">
      <PageBanner
        title="Media, Gallery & Press"
        subtitle="Explore authentic photo documentation, real field deployments, technical assemblies, and thought leadership."
        currentPage="Media"
        onNavigate={onNavigate}
      />

      {/* Gallery Section */}
      <section className="py-5" style={{ background: '#0D0C14', padding: '80px 0' }}>
        <div className="auto-container py-4">
          <div className="sec-title text-center mb-5">
            <div className="section-sub-title mb-2">
              <span
                className="sub-title-2 text-anime-3"
                style={{
                  background: 'rgba(194, 243, 97, 0.15)',
                  color: '#C2F361',
                  border: '1px solid rgba(194, 243, 97, 0.4)',
                  borderRadius: '30px',
                  padding: '5px 22px',
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  display: 'inline-block'
                }}
              >
                Authentic Documentation
              </span>
            </div>
            <div className="section-title">
              <h1
                className="title-anim"
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(30px, 3.5vw, 46px)',
                  fontWeight: 700,
                  lineHeight: '1.25',
                  marginTop: '12px'
                }}
              >
                Real Deployments & Hardware Gallery
              </h1>
            </div>
            <p
              className="mt-3"
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: '16.5px',
                maxWidth: '720px',
                margin: '0 auto',
                lineHeight: '1.6'
              }}
            >
              Genuine high-resolution photography captured from our operational installations and manufacturing facility.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="hardware-tabs mb-5">
            <button
              className={`hardware-tab-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Assets ({galleryItems.length})
            </button>
            <button
              className={`hardware-tab-btn ${filter === 'deployments' ? 'active' : ''}`}
              onClick={() => setFilter('deployments')}
            >
              Field Deployments (4)
            </button>
            <button
              className={`hardware-tab-btn ${filter === 'hardware' ? 'active' : ''}`}
              onClick={() => setFilter('hardware')}
            >
              Hardware & Mechanisms (3)
            </button>
            <button
              className={`hardware-tab-btn ${filter === 'dashboard' ? 'active' : ''}`}
              onClick={() => setFilter('dashboard')}
            >
              Cloud Dashboard (1)
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="row">
            {filteredItems.map((item) => (
              <div key={item.id} className="col-lg-4 col-md-6 mb-4">
                <div
                  className="media-gallery-card h-100"
                  onClick={() => setLightboxImg(item)}
                >
                  <div className="media-card-thumb">
                    <img src={item.image} alt={item.title} />
                    <span className="media-card-badge">{item.badge}</span>
                  </div>

                  <div className="media-card-content">
                    <h4>{item.title}</h4>
                    <p style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '13.5px', lineHeight: '1.6' }}>{item.desc}</p>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--primary-color)',
                        fontSize: '12px',
                        fontWeight: 700,
                        marginTop: '12px',
                      }}
                    >
                      Click to Enlarge <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recorded Videos & Field Demos Section (Synced with Operations Panel) */}
      <section className="py-5" style={{ background: '#14121E', padding: '75px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="auto-container py-3">
          <div className="sec-title text-center mb-5">
            <div className="section-sub-title mb-2">
              <span
                style={{
                  background: 'rgba(194, 243, 97, 0.15)',
                  color: '#C2F361',
                  border: '1px solid rgba(194, 243, 97, 0.4)',
                  borderRadius: '30px',
                  padding: '5px 22px',
                  fontSize: '13px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  display: 'inline-block'
                }}
              >
                Recorded Video Library
              </span>
            </div>
            <div className="section-title">
              <h1
                className="title-anim"
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(28px, 3.3vw, 44px)',
                  fontWeight: 700,
                  lineHeight: '1.25',
                  marginTop: '12px'
                }}
              >
                Recorded Demos &amp; Sorting Clips
              </h1>
            </div>
            <p
              className="mt-3"
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '16px',
                maxWidth: '700px',
                margin: '0 auto',
                lineHeight: '1.6'
              }}
            >
              Watch real Vishodhanam AI sorting demonstrations, hydraulic compaction cycles, and field deployment clips.
            </p>
          </div>

          {recordedVideos.length === 0 ? (
            <div
              style={{
                background: '#171522',
                border: '1px dashed rgba(194, 243, 97, 0.35)',
                borderRadius: '20px',
                padding: '44px 24px',
                textAlign: 'center',
                maxWidth: '720px',
                margin: '0 auto',
              }}
            >
              <Video size={38} color="#C2F361" style={{ marginBottom: '12px' }} />
              <h4 style={{ color: '#FFFFFF', fontSize: '19px', fontWeight: 700, marginBottom: '8px' }}>
                Recorded Video Showcase Ready
              </h4>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '14px', marginBottom: '18px' }}>
                Upload MP4 recordings or attach demo URLs from the Operations Panel to publish them live here.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) onNavigate('admin');
                }}
                style={{
                  background: '#C2F361',
                  color: '#0F0C19',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '10px 24px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Manage Videos in Operations Panel
              </button>
            </div>
          ) : (
            <div className="row">
              {recordedVideos.map((vid) => (
                <div key={vid.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="media-gallery-card h-100" onClick={() => setActiveVideo(vid)}>
                    <div
                      className="media-card-thumb"
                      style={{
                        background: 'linear-gradient(135deg, #1E1B2E, #0D0C14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '50%',
                          background: 'rgba(194, 243, 97, 0.94)',
                          color: '#0F0C19',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 25px rgba(194, 243, 97, 0.45)',
                        }}
                      >
                        <i className="fa-solid fa-play" style={{ marginLeft: '3px', fontSize: '18px' }}></i>
                      </div>
                      <span className="media-card-badge">{vid.category}</span>
                      {vid.duration && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: '12px',
                            right: '12px',
                            background: 'rgba(0, 0, 0, 0.75)',
                            color: '#FFFFFF',
                            padding: '3px 9px',
                            borderRadius: '6px',
                            fontSize: '11.5px',
                            fontWeight: 700,
                          }}
                        >
                          {vid.duration}
                        </span>
                      )}
                    </div>

                    <div className="media-card-content">
                      <div style={{ fontSize: '11.5px', color: '#C2F361', fontWeight: 700, marginBottom: '4px' }}>
                        {vid.bin_name}
                      </div>
                      <h4>{vid.title}</h4>
                      <p style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '13.5px', lineHeight: '1.6' }}>
                        {vid.description || 'Recorded hardware sorting & deployment footage.'}
                      </p>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--primary-color)',
                          fontSize: '12px',
                          fontWeight: 700,
                          marginTop: '12px',
                        }}
                      >
                        Watch Video <i className="fa-solid fa-play"></i>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Press Articles (Serenic Blog Style) */}
      <section className="py-5" style={{ background: '#121019', padding: '80px 0' }}>
        <div className="auto-container py-4">
          <div className="sec-title text-center mb-5">
            <div className="section-sub-title mb-2">
              <span
                className="sub-title-2 text-anime-3"
                style={{
                  background: 'rgba(194, 243, 97, 0.15)',
                  color: '#C2F361',
                  border: '1px solid rgba(194, 243, 97, 0.4)',
                  borderRadius: '30px',
                  padding: '5px 22px',
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  display: 'inline-block'
                }}
              >
                Press & Insights
              </span>
            </div>
            <div className="section-title">
              <h1
                className="title-anim"
                style={{
                  color: '#FFFFFF',
                  fontSize: 'clamp(30px, 3.5vw, 46px)',
                  fontWeight: 700,
                  lineHeight: '1.25',
                  marginTop: '12px'
                }}
              >
                Industry Updates & Innovation
              </h1>
            </div>
            <p
              className="mt-3"
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: '16.5px',
                maxWidth: '720px',
                margin: '0 auto',
                lineHeight: '1.6'
              }}
            >
              Insights into smart city sanitation, environmental policy, and circular economies.
            </p>
          </div>

          <div className="row">
            {articles.map((art, idx) => (
              <div key={idx} className="col-lg-4 col-md-6 mb-4">
                <div
                  style={{
                    background: '#1A1826',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '20px',
                    padding: '30px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        background: 'rgba(194,243,97,0.12)',
                        color: 'var(--primary-color)',
                        padding: '4px 14px',
                        borderRadius: '100px',
                        fontSize: '12px',
                        fontWeight: 700,
                        marginBottom: '16px',
                      }}
                    >
                      {art.date}
                    </span>

                    <h3 style={{ fontSize: '20px', color: '#fff', lineHeight: 1.35, marginBottom: '12px', fontWeight: 600 }}>
                      {art.title}
                    </h3>

                    <p style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '14px', lineHeight: '1.65' }}>
                      {art.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                      paddingTop: '16px',
                      marginTop: '20px',
                      fontSize: '12.5px',
                      color: 'rgba(255, 255, 255, 0.6)',
                    }}
                  >
                    By {art.author}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Video Modal */}
      {activeVideo && (() => {
        const srcInfo = parseVideoSource(activeVideo.video_url);
        return (
          <div className="lightbox-modal" onClick={() => setActiveVideo(null)}>
            <div className="lightbox-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '880px' }}>
              <button
                className="modal-close-btn"
                onClick={() => setActiveVideo(null)}
                style={{ zIndex: 10 }}
              >
                <X size={20} />
              </button>

              <div style={{ background: '#000000' }}>
                {srcInfo.type === 'iframe' ? (
                  <iframe
                    title={activeVideo.title}
                    src={srcInfo.src}
                    style={{ width: '100%', height: '480px', border: 'none', display: 'block' }}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={srcInfo.src}
                    controls
                    autoPlay
                    playsInline
                    style={{ width: '100%', maxHeight: '500px', display: 'block', background: '#000000' }}
                  />
                )}
              </div>

              <div className="lightbox-info">
                <span className="media-card-badge" style={{ position: 'static', display: 'inline-block', marginBottom: '8px' }}>
                  {activeVideo.bin_name} · {activeVideo.category}
                </span>
                <h3 style={{ fontSize: '22px', color: '#fff', marginBottom: '6px' }}>
                  {activeVideo.title}
                </h3>
                {activeVideo.description && (
                  <p style={{ color: 'var(--text-color)', fontSize: '14px', margin: 0 }}>
                    {activeVideo.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Lightbox Image Modal */}
      {lightboxImg && (
        <div className="lightbox-modal" onClick={() => setLightboxImg(null)}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setLightboxImg(null)}
              style={{ zIndex: 10 }}
            >
              <X size={20} />
            </button>

            <img src={lightboxImg.image} alt={lightboxImg.title} />

            <div className="lightbox-info">
              <span className="sub-title-badge mb-2">
                {lightboxImg.badge}
              </span>
              <h3 style={{ fontSize: '22px', color: '#fff', marginBottom: '6px' }}>
                {lightboxImg.title}
              </h3>
              <p style={{ color: 'var(--text-color)', fontSize: '14px', margin: 0 }}>
                {lightboxImg.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
