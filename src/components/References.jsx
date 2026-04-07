import { Reveal } from "./Reveal";

const REFERENCE_GROUPS = [
  {
    cat: "Biological age & mortality",
    items: [
      "Belsky, D.W. et al. (2015) 'Quantification of biological aging in young adults', PNAS, 112(30). doi:10.1073/pnas.1506264112",
      "Lau, W.C.Y. et al. (2023) 'Biological age is superior to chronological age in predicting hospital mortality of the critically ill', Critical Care. PMC10543822.",
      "Mahdi, A. et al. (2023) 'Biological age estimation using circulating blood biomarkers', Communications Biology, 6, p. 1175. doi:10.1038/s42003-023-05456-z",
      "Ingram, D.K. & Nakamura, E. (2023) 'Biomarker selection and mathematical modelling in biological age estimation', npj Aging, 9.",
      "Ghosh, A.K. et al. (2025) 'Biomarker integration and biosensor technologies enabling AI-driven insights into biological aging', Frontiers in Aging.",
    ],
  },
  {
    cat: "Epigenetic clocks",
    items: [
      "Levine, M.E. et al. (2018) 'An epigenetic biomarker of aging for lifespan and healthspan', Aging (Albany NY), 10, pp. 573–591.",
      "Lu, A.T. et al. (2019) 'DNA methylation GrimAge strongly predicts lifespan and healthspan', Aging (Albany NY), 11, pp. 303–327.",
      "Liang, X. et al. (2025) 'Epigenetic Clocks: Beyond Biological Age', Aging and Disease, 16(6).",
      "Faul, J.D. et al. (2024) 'Generations of epigenetic clocks and their links to socioeconomic status', Gerontology. PMC11404624.",
    ],
  },
  {
    cat: "Transformer & imputation models",
    items: [
      "Bellamy, D.R. et al. (2023) 'Labrador: Exploring the Limits of Masked Language Modeling for Laboratory Data', arXiv:2312.11502.",
      "Devlin, J. et al. (2019) 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', NAACL 2019.",
      "Heilbroner, S. et al. (2025) 'A self-supervised framework for laboratory data imputation in EHRs', Communications Medicine.",
      "Kowsar, I. et al. (2024) 'Attention-based imputation of missing values in EHR tabular data', IEEE ICHI 2024.",
      "Renc, P. et al. (2024) 'Zero shot health trajectory prediction using transformer', npj Digital Medicine, 7(1).",
    ],
  },
  {
    cat: "Blood biomarkers & ageing",
    items: [
      "Chen, Y. et al. (2023) 'Biomarkers of ageing: current state-of-art, challenges, and opportunities', MedComm – Future Medicine.",
      "Lederer, A.K. et al. (2022) 'Using blood test parameters to define biological age among older adults', GeroScience. PMC9768057.",
    ],
  },
];

export default function References() {
  return (
    <section id="references" className="sec sec--tinted">
      <div className="sec-inner">
        <Reveal>
          <p className="sec-eyebrow">04 · References</p>
        </Reveal>
        <Reveal delay={40}>
          <h2 className="sec-h2">Full reference list</h2>
        </Reveal>

        <div className="refs-cols">
          {REFERENCE_GROUPS.map((g) => (
            <Reveal key={g.cat}>
              <div className="ref-group">
                <div className="ref-cat">{g.cat}</div>
                {g.items.map((r) => (
                  <p key={r} className="ref-item">
                    {r}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
