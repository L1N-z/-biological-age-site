import { useState, useEffect } from "react";
import { NAV, CONTACT } from "../constants";

export default function Topbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let cur = "";
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 130) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`topbar ${scrolled ? "topbar--up" : ""}`}
      onClick={() => contactOpen && setContactOpen(false)}
    >
      <a href="#top" className="topbar-logo">BioAge·Transformers</a>

      <nav className="topbar-nav" aria-label="Main navigation">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`tnav ${active === n.id ? "tnav--on" : ""}`}
          >
            {n.label}
          </a>
        ))}
      </nav>

      <div
        className="contact-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="contact-btn"
          onClick={() => setContactOpen((o) => !o)}
          aria-haspopup="true"
          aria-expanded={contactOpen}
        >
          <span className="c-avatar">
            {CONTACT.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          </span>
          <span className="c-name">{CONTACT.name}</span>
          <svg className="c-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path
              d={contactOpen ? "M1 5L5 1L9 5" : "M1 1L5 5L9 1"}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {contactOpen && (
          <div className="contact-drop">
            <div className="cd-head">
              <div className="cd-avatar">
                {CONTACT.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div className="cd-name">{CONTACT.name}</div>
                <div className="cd-role">UCL · Humanity Inc</div>
              </div>
            </div>
            <div className="cd-links">
              <a href={`mailto:${CONTACT.ucl}`} className="cd-link">
                <span className="cd-icon">✉</span>
                {CONTACT.ucl}
              </a>
              <a href={`mailto:${CONTACT.personal}`} className="cd-link">
                <span className="cd-icon">✉</span>
                {CONTACT.personal}
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                className="cd-link"
              >
                <span className="cd-icon cd-icon--in">in</span>
                LinkedIn
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
                className="cd-link"
              >
                <span className="cd-icon">⌥</span>
                GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
