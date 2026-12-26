import { EmailRow } from './ContactModal';
import { Brand, Icon, Social } from './Shared';

export function Footer({ dark, onTheme }: { dark: boolean; onTheme: () => void }) {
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
            <button
              type="button"
              className="icon-btn theme"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={onTheme}
            >
              <Icon name="moon" />
              <Icon name="sun" />
            </button>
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
