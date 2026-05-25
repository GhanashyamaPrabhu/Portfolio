import './Strengths.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

const strengths = [
  { emoji: '💪', label: 'Determined' },
  { emoji: '🔥', label: 'Hardworking' },
  { emoji: '⚡', label: 'Multi-tasking' },
  { emoji: '👥', label: 'Leadership & Teamwork' },
  { emoji: '💬', label: 'Effective Communication' },
  { emoji: '📋', label: 'Organizational Skills' },
];

const achievements = [
  { emoji: '🥇', text: '36th National Games Medallist, Gujarat 2022' },
  { emoji: '🏆', text: 'Multiple times National Medallist in Speed Skating' },
  { emoji: '🎖️', text: 'Medallist in All India Inter-University Games' },
  { emoji: '⛸️', text: 'Khelo India National Winter Games 2025' },
  { emoji: '🥈', text: 'Silver Medallist in USA Ice Skating Championship 2025' },
];

export default function Strengths() {
  const titleRef = useScrollReveal();
  const gridRef  = useScrollReveal();
  return (
    <section id="strengths">
      <div className="container">
        <h2 className="section-title reveal" ref={titleRef}>Strengths &amp; Achievements</h2>
        <p className="section-subtitle">Beyond the lab — what drives me and what I&apos;ve earned.</p>

        <div className="sa-grid reveal reveal-stagger" ref={gridRef}>
          <div className="sa-card">
            <h3 className="sa-card-title">
              <span>⭐</span> Personal Strengths
            </h3>
            <div className="strengths-list">
              {strengths.map(s => (
                <div key={s.label} className="strength-item">
                  <span className="s-emoji">{s.emoji}</span>
                  <span className="s-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sa-card">
            <h3 className="sa-card-title">
              <span>🏆</span> Key Achievements
            </h3>
            <ul className="achievements-list">
              {achievements.map(a => (
                <li key={a.text} className="achievement-item">
                  <span className="a-emoji">{a.emoji}</span>
                  <span className="a-text">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
