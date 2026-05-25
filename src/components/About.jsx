import './About.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

const education = [
  {
    degree: 'M.S. Mechatronics & Robotics Engineering',
    school: 'New York University – Tandon School of Engineering',
    year: '2024 – 2026',
  },
  {
    degree: 'B.E. Electronics & Instrumentation Engineering',
    school: 'Ramaiah Institute of Technology',
    year: '2019 – 2023',
  },
];

export default function About() {
  const titleRef = useScrollReveal();
  const gridRef  = useScrollReveal();
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title reveal" ref={titleRef}>About Me</h2>
        <p className="section-subtitle">Engineer. Builder. Problem Solver.</p>

        <div className="about-grid reveal" ref={gridRef}>
          <div className="about-photo-wrap">
            <div className="about-photo-placeholder">
              {/* Replace with: <img src="/portfolio/photo.jpg" alt="Ghanashyama Prabhu" /> */}
              <span>Your Photo</span>
            </div>
          </div>

          <div className="about-text">
            <p>
              I&apos;m <strong>Ghanashyama Prabhu</strong>, a Robotics &amp; Mechatronics engineer
              passionate about building autonomous systems that bridge the physical and digital worlds.
              My work spans embedded firmware, robotic locomotion, computer vision, and AI-powered
              perception — from writing bare-metal C on microcontrollers to deploying
              Vision-Language-Action models on edge devices.
            </p>
            <p>
              I graduated from NYU Tandon, where I deployed real systems on
              NVIDIA Jetson hardware, trained quadruped RL policies in Isaac Lab, and built
              context-aware HRI pipelines validated in 60+ real-world runs at NYU&apos;s ASAS Labs.
              I love the challenge of making hardware and AI work reliably together under
              real-world constraints.
            </p>

            <div className="about-education">
              <h3>Education</h3>
              {education.map(e => (
                <div key={e.degree} className="edu-item">
                  <span className="edu-degree">{e.degree}</span>
                  <span className="edu-school">{e.school}</span>
                  <span className="edu-year">{e.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
