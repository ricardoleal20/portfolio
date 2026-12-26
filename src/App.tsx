import { useRef, useState } from 'react';
import { Brand } from './components/Shared';
import { Hero } from './components/Hero';
import { PortfolioSections } from './components/Portfolio';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('rl-theme', theme);
    } catch {
      /* Private browsing */
    }
  }

  function openContact() {
    dialog.current?.showModal();
  }

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="signature wrap">
        <Brand />
      </div>
      <main className="wrap" id="content">
        <Hero dark={dark} />
        <PortfolioSections onContact={openContact} />
      </main>
      <Footer dark={dark} onTheme={toggleTheme} />
      <ContactModal ref={dialog} />
    </>
  );
}
