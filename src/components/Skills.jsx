import { skills } from '../data/projects';
import './Skills.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Skills() {
  const titleRef = useScrollReveal();
  const gridRef  = useScrollReveal();
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title reveal" ref={titleRef}>Skills</h2>
        <p className="section-subtitle">Technologies and tools I work with across hardware, software, and AI.</p>

        <div className="skills-grid reveal reveal-stagger" ref={gridRef}>
          {skills.map(group => (
            <div key={group.category} className="skill-group">
              <h3 className="skill-category">{group.category}</h3>
              <ul className="skill-list">
                {group.items.map(item => (
                  <li key={item} className="skill-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
