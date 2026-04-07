import { Reveal } from "./Reveal";

const DONE = [
  "Imputation accuracy — strict digit-level metric, MAE",
  "Comparison against XGBoost and LABRADOR baselines",
  "Training stability across 37k patient sequences",
];

const PENDING = [
  "Biological age prediction — correlation with PhenoAge",
  "C-Index for downstream mortality prediction",
  "Attention heatmap — which biomarkers drive predictions",
  "Tree-based modifications and ablation studies",
];

const ROADMAP = [
  { label: "Imputation model", note: "trained", s: "done" },
  { label: "Benchmarking", note: "in progress", s: "active" },
  { label: "Biological age prediction", note: "planned", s: "todo" },
  { label: "Mortality prediction", note: "future", s: "todo" },
];

export default function Results() {
  return (
    <section id="results" className="sec">
      <div className="sec-inner">
        <Reveal>
          <p className="sec-eyebrow">03 · Results</p>
        </Reveal>
        <Reveal delay={40}>
          <h2 className="sec-h2">Evaluation — in progress</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="sec-lede">
            The model has completed pretraining on 37,160 MIMIC-IV sequences. An
            early imputation accuracy result is available below. Biological age
            prediction results will appear here as benchmarking completes.
          </p>
        </Reveal>

        <Reveal>
          <div className="result-hero">
            <div className="result-hero-num">44.4%</div>
            <div className="result-hero-desc">
              Lab-span accuracy on MIMIC-IV test set
              <br />
              (strict digit-level metric — same protocol as Bellamy et al., 2023)
            </div>
            <div className="result-hero-compare">
              vs <strong>2.6%</strong> for LABRADOR on the same metric
            </div>
          </div>
        </Reveal>

        <div className="grid-2">
          <Reveal>
            <div className="card">
              <h3>Evaluated so far</h3>
              <ul className="cklist">
                {DONE.map((item) => (
                  <li key={item} className="cklist--done">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card">
              <h3>Pending</h3>
              <ul className="cklist">
                {PENDING.map((item) => (
                  <li key={item} className="cklist--pend">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="roadmap">
            {ROADMAP.map((s, i) => (
              <div key={i} className={`rm-step rm-step--${s.s}`}>
                <div className="rm-dot" />
                <div className="rm-body">
                  <div className="rm-label">{s.label}</div>
                  <div className="rm-note">{s.note}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
