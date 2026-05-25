import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-name">Ghanashyama Prabhu</span>
        <span className="footer-copy">Built with React · {new Date().getFullYear()}</span>
        <div className="footer-links">
          <a href="https://github.com/GhanashyamaPrabhu" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:ghan2103@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}
