import { useEffect, useRef, useState, type MouseEvent, type Ref, type RefObject } from 'react';
import { asset, Icon, Social } from './Shared';

const email = 'ricardo.lealpz@gmail.com';

export function useCopy(source: RefObject<HTMLElement | null>, confirmation: string) {
  const [message, setMessage] = useState('');
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    const element = source.current;
    if (!element) return;
    try {
      await navigator.clipboard.writeText(element.textContent ?? '');
      setMessage(confirmation);
    } catch {
      // On an insecure origin, expose the citation and let the user copy manually.
      element.hidden = false;
      const range = document.createRange();
      range.selectNodeContents(element);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setMessage('Text selected. Use Copy to save it.');
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setMessage(''), 2400);
  }

  return { copy, message, copied: message === confirmation };
}

export function EmailRow({ inDialog = false }: { inDialog?: boolean }) {
  const source = useRef<HTMLAnchorElement>(null);
  const { copied, copy, message } = useCopy(source, 'Email copied');

  return (
    <>
      <div className="email-row">
        <a ref={source} className="contact-email" href={`mailto:${email}`}>
          {email}
        </a>
        <button
          type="button"
          className={`icon-btn copy${copied ? ' copied' : ''}`}
          data-copy="email"
          aria-label="Copy email address"
          title="Copy email address"
          onClick={copy}
        >
          <Icon name="copy" />
          <Icon name="check" />
        </button>
      </div>
      <div className={inDialog ? 'status' : 'notice'} role="status">
        {message}
      </div>
    </>
  );
}

export function dismissOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    dialog.close();
  }
}

export function CloseDialog() {
  return (
    <button
      className="close icon-btn"
      type="button"
      aria-label="Close"
      onClick={(event) => event.currentTarget.closest('dialog')?.close()}
    >
      <Icon name="close" />
    </button>
  );
}

export function ContactModal({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog ref={ref} id="contact-dialog" aria-labelledby="contact-title" onClick={dismissOnBackdrop}>
      <CloseDialog />
      <img className="contact-mark" src={asset('assets/mark.svg')} alt="" width="48" height="44" />
      <h2 id="contact-title">Get in touch</h2>
      <EmailRow inDialog />
      <div className="socials">
        <Social />
      </div>
    </dialog>
  );
}
