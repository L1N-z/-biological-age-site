import { Reveal } from "./Reveal";

const CARDS = [
  {
    border: "var(--teal)",
    icon: "⧖",
    h: "A 33-year spread at the same birthday",
    p: "At chronological age 38, biological age ranged from 28 to 61 across individuals studied by Belsky et al. (2015) — a 33-year physiological spread in people born the same year. Calendar age is not a proxy for health status; it is a coincidence of birth records.",
    cite: "Belsky et al., 2015, PNAS",
  },
  {
    border: "var(--red)",
    icon: "⚕",
    h: "ICU mortality doubles with biological age excess",
    p: "Being phenotypically older than your chronological age raised ICU mortality risk by a factor of nearly two (HR 1.997, 95% CI 1.568–2.542, p=0.001). This effect was independent of illness severity scores and comorbidity burden — it is not a confounder. It is the signal.",
    cite: "Lau et al., 2023, Critical Care",
  },
  {
    border: "var(--amber)",
    icon: "⊘",
    h: "Missing lab values bias the models we rely on",
    p: "EHR laboratory data is incomplete — and not at random. Blood tests are ordered when clinicians suspect something, meaning gaps encode clinical reasoning. Standard imputation methods treat missingness as noise, losing this signal and systematically degrading performance in the most complex patients.",
    cite: "Bellamy et al., 2023 · Kowsar et al., 2024",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="sec">
      <div className="sec-inner">
        <Reveal>
          <p className="sec-eyebrow">01 · The Problem</p>
        </Reveal>
        <Reveal delay={40}>
          <h2 className="sec-h2">Why biological age — and why it's hard to measure</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="sec-lede">
            The poster conveys the core contrast. This page goes further: why that
            contrast matters in the ICU specifically, why existing clocks fall short,
            and what makes missing laboratory data a compounding structural problem —
            not just noise.
          </p>
        </Reveal>

        <div className="grid-3">
          {CARDS.map((c, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="card" style={{ borderTopColor: c.border }}>
                <div className="card-icon">{c.icon}</div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <div className="card-cite">{c.cite}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <div className="callout">
            <span className="callout-tag">Project aim</span>
            <p>
              Train a compact transformer encoder on longitudinal ICU blood test
              sequences to <strong>impute missing biomarker values</strong> and{" "}
              <strong>predict biological age</strong> using self-supervision alone —
              no labels required. Learned representations are then applied to
              mortality prediction downstream.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
