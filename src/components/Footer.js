export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <p>
          © {new Date().getFullYear()} RAMBHA SWAMY NAIDU | All Rights Reserved
        </p>

        <div className="footer-links">
          <a
            href="https://linkedin.com/in/swamy-naidu-rambha-548a92386"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/chinna0506"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
