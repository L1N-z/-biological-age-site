import { CONTACT } from "../constants";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-q">
        "Routine blood tests already collected in hospitals can tell us how fast
        a patient is ageing — we just need the right model to read them."
      </p>
      <div className="footer-links">
        <a href={`mailto:${CONTACT.ucl}`}>{CONTACT.ucl}</a>
        <span>·</span>
        <a href={`mailto:${CONTACT.personal}`}>{CONTACT.personal}</a>
        <span>·</span>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <span>·</span>
        <a href={CONTACT.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <p className="footer-meta">
        {CONTACT.name} · UCL · Humanity Inc · ILP10 — Biomarker Baby Biological
        Model · BCSWomen 2026
      </p>
    </footer>
  );
}
