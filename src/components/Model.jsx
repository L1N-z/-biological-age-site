import { Reveal } from "./Reveal";

const CARDS = [
  {
    h: "Self-supervised masking",
    p: "Each patient's blood test history is encoded as a token sequence. Individual biomarker values are masked at random; the model learns to predict them from surrounding context — as BERT predicts masked words. No biological age labels are required during pretraining. The model learns the statistical co-variation structure of biomarkers, then that representation is fine-tuned for age prediction.",
    cite: "Devlin et al. (2019) BERT · Bellamy et al. (2023) LABRADOR",
  },
  {
    h: "Temporal encoding — Δt matters",
    p: "Unlike static biomarker clocks, time gaps (Δt) between blood draws are embedded as part of each token. A CRP reading 6 hours post-admission carries different information than one at day 10. Encoding trajectory shape — not just snapshot values — lets the model distinguish acute spikes from chronic trends. This is the key architectural departure from PhenoAge and LABRADOR.",
    cite: null,
  },
  {
    h: "Demographic integration",
    p: "Sex and date of birth are embedded alongside biomarker tokens — not post-processed as covariates. The model learns joint representations of demographic context and laboratory dynamics, enabling it to identify sex-specific biomarker deviations as distinct from reference-range variation.",
    cite: null,
  },
  {
    h: "Why this architecture, not XGBoost",
    p: "Tree-based models cannot capture the sequence structure of repeated measurements, cannot impute by attending across the full history, and cannot generalise to unseen biomarker combinations at inference time. Self-attention is not a design choice made for novelty — it is the mechanism that makes joint imputation and temporal reasoning possible in a single model.",
    cite: "Luongo et al., 2024 · Kowsar et al., 2024",
  },
];

const SPEC_ROWS = [
  ["Architecture", "BERT encoder, 12.65M parameters"],
  ["Transformer layers", "6 bidirectional blocks, multi-head bidirectional attention"],
  ["Attention heads", "8 per layer"],
  ["Input encoding", "Digit-level tokenisation (Lab_row, 48 digits per token)"],
  ["Context window", "512 tokens (148 time-steps × 110% PPR)"],
  ["Training data", "37,160 MIMIC-IV ICU patient sequences"],
  ["Pretraining objective", "Masked biomarker prediction (self-supervised)"],
  ["Baselines", "LABRADOR (Bellamy et al., 2023) + XGBoost"],
];

export default function Model() {
  return (
    <section id="model" className="sec sec--dark">
      <div className="sec-inner">
        <Reveal>
          <p className="sec-eyebrow sec-eyebrow--light">02 · The Model</p>
        </Reveal>
        <Reveal delay={40}>
          <h2 className="sec-h2 sec-h2--light">
            How the transformer reads blood test history
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="sec-lede sec-lede--light">
            The poster shows the pipeline. This page explains the design choices:
            why temporal encoding changes what the model learns, how masking
            generalises beyond the training distribution, and what the model
            specification looks like under the hood.
          </p>
        </Reveal>

        <div className="grid-2">
          {CARDS.map((c, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="card card--glass">
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                {c.cite && (
                  <div className="card-cite card-cite--light">{c.cite}</div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <div className="spec-block">
            <div className="spec-block-label">Model specification</div>
            <div className="spec-grid">
              {SPEC_ROWS.map(([k, v]) => (
                <div key={k} className="spec-row">
                  <span className="spec-k">{k}</span>
                  <span className="spec-v">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
