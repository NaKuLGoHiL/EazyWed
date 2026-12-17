/** Sidebar link back to the public site. */
export default function ViewWebsite() {
  return (
    <a className="ew-view-site" href="/" target="_blank" rel="noopener noreferrer">
      View website
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
        <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </a>
  );
}
