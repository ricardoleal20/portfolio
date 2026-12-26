import { EmailRow } from './ContactModal';
import { Brand, Social } from './Shared';

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-contact">
          <div>
            <h2>Get in touch</h2>
            <EmailRow />
          </div>
          <div className="socials">
            <Social />
          </div>
        </div>
        <div className="footer-base">
          <Brand />
          <span>© {new Date().getUTCFullYear()} Ricardo M. Leal Lopez</span>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
