export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-links">
          <a href="/projects" className="no-line">Projects</a>
          <a href="/experience" className="no-line">Experience</a>
          <a href="/about" className="no-line">About</a>
          <a href="https://github.com/Vatsa10" target="_blank" rel="noopener" className="no-line">
            GitHub
          </a>
          <a href="https://linkedin.com/in/vatsa-joshi" target="_blank" rel="noopener" className="no-line">
            LinkedIn
          </a>
        </div>
        <div className="footer-copy">
          VATSA JOSHI — {year} — BENGALURU, IN
        </div>
      </div>
    </footer>
  );
}
