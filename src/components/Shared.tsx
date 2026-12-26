export const asset = (path: string) => import.meta.env.BASE_URL + path;

export function Icon({ name }: { name: string }) {
  return (
    <svg className={`icon i-${name}`} aria-hidden="true">
      <use href={asset('icons.svg#' + name)} />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#home">
      <img width="25" height="23" src={asset('assets/mark.svg')} alt="" />
      Ricardo Leal
    </a>
  );
}

export function Social() {
  return (
    <>
      <a className="network" href="https://github.com/ricardoleal20" aria-label="GitHub">
        <Icon name="github" />
        <span>GitHub</span>
      </a>
      <a className="network" href="https://linkedin.com/in/ricardoleal20" aria-label="LinkedIn">
        <Icon name="linkedin" />
        <span>LinkedIn</span>
      </a>
    </>
  );
}
