import { useRef } from 'react';
import { useCopy } from './ContactModal';
import { asset, Icon } from './Shared';

const paperTitle = 'Stochastic diffusion adaptive optimization, a novel metaheuristic approach';
const doi = '10.1007/s44257-025-00054-1';
const paperUrl = `https://doi.org/${doi}`;
const companionUrl = 'https://sdao.papers.ricardoleal20.dev/';
const citation = `@article{leal2026stochastic,
  author = {Leal Lopez, Ricardo M.},
  title = {${paperTitle}},
  journal = {Discover Analytics},
  year = {2026},
  volume = {4},
  number = {1},
  eid = {6},
  url = {${paperUrl}},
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
        <a className="paper-doi" href={paperUrl} target="_blank" rel="noopener noreferrer">
          doi.org/{doi}
        </a>
        <p>
          What happens when too many particles cluster around the same solution? I designed SDAO to
          guide them toward less explored regions and tested it on problems with up to 100 dimensions.
        </p>
        <div className="paper-links">
          <div>
            <a className="solid primary" href={paperUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="book" />
              Read paper
            </a>
            <a className="network" href={companionUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="globe" />
              Interactive demo
            </a>
          </div>
          <div>
            <a
              className="network"
              href="https://github.com/ricardoleal20/SDAO"
              target="_blank"
              rel="noopener noreferrer"
            >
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
        </div>
        <pre ref={source} id="citation" hidden>
          {citation}
        </pre>
        <div className="notice" role="status">
          {message}
        </div>
      </div>
      <figure>
        <a
          className="paper-figure"
          href={companionUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the interactive SDAO demo"
        >
          <img
            src={asset('assets/sdao.svg')}
            width="600"
            height="380"
            loading="lazy"
            alt="Wireframe plot of the Rastrigin function with multiple local minima."
          />
        </a>
        <figcaption>Rastrigin function on [−1.5, 1.5]²</figcaption>
      </figure>
    </section>
  );
}
