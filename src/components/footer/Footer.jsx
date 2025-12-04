import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__links">
        <a className="footer__link" href="#">Contact</a>
        <a className="footer__link" href="#">Privacy Policy</a>
        <a className="footer__link" href="#">Terms of Service</a>
      </div>

      <div className="footer__socials">
        <a className="footer__social-link" href="#">Facebook</a>
        <a className="footer__social-link" href="#">Instagram</a>
        <a className="footer__social-link" href="#">Twitter</a>
      </div>
    </footer>
  );
}

export default Footer;



