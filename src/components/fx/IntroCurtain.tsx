import { CurtainSeen } from "./CurtainSeen";

/**
 * Home page opening: a wine curtain with gold rings that parts to reveal the
 * site. Pure CSS so it runs before hydration; shown once per browser session
 * (the inline script marks <html> before the curtain is parsed) and never for
 * reduced motion. It never blocks clicks.
 */
export function IntroCurtain() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{var d=document.documentElement;if(sessionStorage.getItem('ew-intro'))d.classList.add('ew-seen');else sessionStorage.setItem('ew-intro','1')}catch(e){}",
        }}
      />
      <div aria-hidden className="intro-curtain">
        <div className="intro-curtain__panel intro-curtain__panel--l" />
        <div className="intro-curtain__panel intro-curtain__panel--r" />
        <div className="intro-curtain__mark">
          <svg viewBox="0 0 160 100" fill="none">
            <circle cx="60" cy="58" r="32" />
            <circle cx="100" cy="58" r="32" />
          </svg>
          <p>
            Eazy<span>Wed</span>
          </p>
        </div>
      </div>
      <CurtainSeen />
    </>
  );
}
