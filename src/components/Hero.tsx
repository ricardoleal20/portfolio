import { CurrentDate } from './CurrentDate';
import { Icon, Social } from './Shared';
import { InteractiveParticleSim } from './InteractiveParticleSim';

export function Hero({ dark }: { dark: boolean }) {
  return (
    <section className="hero" aria-labelledby="role">
      <div className="copy-block">
        <CurrentDate />
        <h1 id="role">
          Software Lead <em>&amp; AI Engineer.</em>
        </h1>
        <p>
          I’m a software engineer researching applied mathematics and computer science. I build AI tools for
          literature reviews and write molecular simulations in Rust.
        </p>
        <div className="actions">
          <a className="solid primary" href="#work">
            <Icon name="grid" />
            View work
          </a>
          <span className="divider" />
          <Social />
        </div>
      </div>
      <InteractiveParticleSim dark={dark} />
    </section>
  );
}
