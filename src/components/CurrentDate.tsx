import { useEffect, useState } from 'react';

function localDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function CurrentDate() {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = new Date();
      setToday(now);
      // The next local midnight may be less or more than 24 hours away.
      const midnight = new Date(now).setHours(24, 0, 0, 0);
      timer = window.setTimeout(refresh, midnight - now.getTime());
    }
    refresh();
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  return (
    <time className="current-date" dateTime={localDateKey(today)}>
      <svg className="hourglass" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          d="M4.5 2h15M4.5 22h15M5.8 2v3c0 3.4 5 5.1 5 7s-5 3.6-5 7v3M18.2 2v3c0 3.4-5 5.1-5 7s5 3.6 5 7v3"
        />
        <g fill="currentColor">
          <path className="sand-upper" d="M7.6 5h8.8c0 2.2-3.6 3.6-4.4 5.3C11.2 8.6 7.6 7.2 7.6 5Z" />
          <path className="sand-lower" d="M7.6 19h8.8c0-2.2-3.6-3.6-4.4-5.3C11.2 15.4 7.6 16.8 7.6 19Z" />
        </g>
        <path
          className="sand-stream"
          d="M12 10.3v8.2"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="1.4 1.6"
        />
      </svg>
      {today.toLocaleDateString('en-US', { dateStyle: 'long' })}
    </time>
  );
}
