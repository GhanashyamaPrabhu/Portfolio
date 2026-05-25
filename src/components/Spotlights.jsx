import { useState } from 'react';
import './Spotlights.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

const spotlights = [
  {
    id: 'skating',
    emoji: '⛸️',
    title: 'Speed Skating',
    subtitle: 'Competitive Speed Skating',
    description:
      'Pursuing excellence in competitive speed skating at national and international levels — representing India across state, national, and international competitions.',
    images: [
      { src: null, alt: 'Speed Skating Competition', label: 'Competition' },
      { src: null, alt: 'Speed Skating Training', label: 'Training' },
    ],
  },
  {
    id: 'award',
    emoji: '🏆',
    title: 'Best Achiever Award – 2023',
    subtitle: 'Ramaiah Institute of Technology',
    description:
      'Awarded for outstanding academic performance, project excellence, and extracurricular contribution to the institute. Selected as one of the top achievers among graduating students in the Department of Electronics and Instrumentation Engineering.',
    images: [
      { src: null, alt: 'Best Achiever Award Certificate', label: 'Certificate' },
    ],
  },
  {
    id: 'ring',
    emoji: '💍',
    title: 'Engineering Ring Ceremony',
    subtitle: 'New York University – 2024',
    description:
      'Inducted into the engineering profession through a ceremonial pledge to uphold ethics and excellence in practice. A symbolic milestone representing commitment to responsibility and service as an engineer.',
    images: [
      { src: '/portfolio/ring_ceremony_1.jpg', alt: 'Engineering Ring Ceremony', label: 'Ceremony' },
      { src: '/portfolio/ring_ceremony_cert.jpg', alt: 'Obligation of an Engineer', label: 'Certificate' },
    ],
  },
];

export default function Spotlights() {
  const titleRef = useScrollReveal();
  return (
    <section id="spotlights">
      <div className="container">
        <h2 className="section-title reveal" ref={titleRef}>✨ Spotlights</h2>
        <p className="section-subtitle">Milestones beyond engineering — sport, recognition, and profession.</p>

        <div className="spotlights-list">
          {spotlights.map((s, i) => (
            <SpotlightCard key={s.id} spotlight={s} reverse={i % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpotlightCard({ spotlight, reverse }) {
  const cardRef = useScrollReveal({ threshold: 0.1 });
  const [active, setActive] = useState(0);
  const { emoji, title, subtitle, description, images } = spotlight;

  return (
    <div className={`spotlight-card reveal ${reverse ? 'reverse' : ''}`} ref={cardRef}>
      <div className="spotlight-media">
        <div className="spotlight-img-wrap">
          {images[active].src ? (
            <img src={images[active].src} alt={images[active].alt} loading="lazy" />
          ) : (
            <div className="spotlight-placeholder">
              <span className="sp-emoji">{emoji}</span>
              <span>{images[active].alt}</span>
              <small>Add image via file path or URL</small>
            </div>
          )}
        </div>
        {images.length > 1 && (
          <div className="spotlight-thumbs">
            {images.map((img, idx) => (
              <button
                key={idx}
                className={`thumb-btn ${active === idx ? 'active' : ''}`}
                onClick={() => setActive(idx)}
              >
                {img.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="spotlight-info">
        <div className="spotlight-header">
          <span className="spotlight-emoji">{emoji}</span>
          <div>
            <h3 className="spotlight-title">{title}</h3>
            <p className="spotlight-subtitle">{subtitle}</p>
          </div>
        </div>
        <p className="spotlight-desc">{description}</p>
      </div>
    </div>
  );
}
