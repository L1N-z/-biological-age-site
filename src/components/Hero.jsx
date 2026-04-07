import { NAV } from "../constants";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden />
      <div className="hero-inner">
        <span className="hero-badge">BCSWomen Lovelace Colloquium · 2026</span>
        <h1 className="hero-h1">
          Guessing <em>Biological Age</em>
          <br />
          with Transformers
        </h1>
        <p className="hero-quote">
          "Your birthday is just a number — your blood tells a different story"
        </p>
        <p className="hero-byline">
          Polina Markova &nbsp;·&nbsp; University College London &nbsp;·&nbsp; Humanity Inc
          <br />
        </p>
        <div className="hero-jumps">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="jump-link">
              {n.label} ↓
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
