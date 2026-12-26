import { useRef } from 'react';
import { useCopy } from './ContactModal';
import { asset, Icon } from './Shared';

const paperTitle = 'Stochastic Diffusion Adaptive Optimization, a novel metaheuristic approach';
const doi = '10.1007/s44257-025-00054-1';
const citation = `@article{leal2026stochastic,
  author = {Leal Lopez, Ricardo M.},
  title = {${paperTitle}},
  journal = {Discover Analytics},
  year = {2026},
  volume = {3},
  doi = {${doi}},
  publisher = {Springer Nature}
}`;

export function ResearchPapers() {
  const source = useRef<HTMLPreElement>(null);
  const { copied, copy, message } = useCopy(source, 'BibTeX copied');

  return (
    <section className="section research" id="research" aria-labelledby="res-title">
      <div>
        <h2 id="res-title">Research</h2>
        <div className="project-meta">
          Discover Analytics<span> / </span>2026
        </div>
        <h3>{paperTitle}</h3>
        <p>
          How far should an optimizer wander before it settles on a promising solution? I used diffusion to
          control the search and compared the results with other algorithms across benchmark problems.
        </p>
        <div className="paper-links">
          <a className="solid primary" href={`https://doi.org/${doi}`}>
            <Icon name="book" />
            Read paper
          </a>
          <a className="network" href="https://github.com/ricardoleal20/SDAO">
            <Icon name="github" />
            Code
          </a>
          <button
            type="button"
            className={`network copy${copied ? ' copied' : ''}`}
            data-copy="citation"
            onClick={copy}
          >
            <Icon name="copy" />
            <Icon name="check" />
            Copy BibTeX
          </button>
        </div>
        <pre ref={source} id="citation" hidden>
          {citation}
        </pre>
        <div className="notice" role="status">
          {message}
        </div>
      </div>
      <figure>
        <img
          src={asset('assets/sdao.svg')}
          width="600"
          height="380"
          loading="lazy"
          alt="Wireframe plot of the Rastrigin function with multiple local minima."
        />
        <figcaption>Rastrigin function on [−1.5, 1.5]²</figcaption>
      </figure>
    </section>
  );
}
