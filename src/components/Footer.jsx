import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span>© {new Date().getFullYear()} Natasha Harrington. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
