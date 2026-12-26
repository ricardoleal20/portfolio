import { TimeZone } from './TimeZone';
import { Icon, Social } from './Shared';
import { InteractiveParticleSim } from './InteractiveParticleSim';

export function Hero({ dark }: { dark: boolean }) {
  return (
    <section className="hero" aria-labelledby="role">
      <div className="copy-block">
        <TimeZone />
        <h1 id="role">
          Software Lead <em>&amp; AI Engineer.</em>
        </h1>
        <p>
          I’m a software engineer specializing in Python and Rust. I’ve led development teams, and I’m
          fascinated by how applied mathematics can make algorithms and simulations run faster.
        </p>
        <div className="actions">
          <a className="solid primary" href="#work">
            <Icon name="grid" />
            View projects
          </a>
          <span className="divider" />
          <Social />
        </div>
      </div>
      <InteractiveParticleSim dark={dark} />
    </section>
  );
}
