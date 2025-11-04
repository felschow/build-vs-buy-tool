import type { Scores, Recommendation } from '../types/index';

export function generateRationale(scores: Scores, recommendation: Recommendation): string {
  const templates = {
    Build: [
      "Based on your scoring, building internally is recommended. ",
      `Your high strategic fit score (${scores.strategicFit}/5) indicates this capability is core to your competitive advantage. `,
      `With ${scores.governanceFit}/5 for governance requirements, maintaining full control is critical. `,
      `While time-to-market scored ${scores.timeToMarket}/5, the long-term strategic benefits outweigh the initial development timeline.`
    ],
    Buy: [
      "Based on your scoring, purchasing a commercial solution is recommended. ",
      `The moderate strategic fit (${scores.strategicFit}/5) suggests this is not a core differentiator. `,
      `With strong cost efficiency considerations (${scores.costEfficiency}/5) and time-to-market needs (${scores.timeToMarket}/5), `,
      "a vendor solution provides faster deployment at better economics."
    ],
    Hybrid: [
      "Based on your scoring, a hybrid approach combining vendor solutions with custom development is recommended. ",
      `Your mixed scores across strategic fit (${scores.strategicFit}/5), governance (${scores.governanceFit}/5), and integration complexity (${scores.integrationComplexity}/5) `,
      "suggest that partnering with a vendor while maintaining control over critical components provides the best balance. ",
      "This approach allows faster time-to-market while preserving strategic control where it matters most."
    ]
  };

  return templates[recommendation].join('');
}

export function generateNextSteps(recommendation: Recommendation): string {
  const nextSteps = {
    Build: [
      "1. **Form Internal Development Team**: Assemble cross-functional team with necessary skills",
      "2. **Create Detailed Technical Roadmap**: Define architecture, milestones, and resource requirements",
      "3. **Establish Governance Framework**: Set up oversight, quality gates, and compliance checkpoints",
      "4. **Pilot & Iterate**: Start with MVP, gather feedback, and iterate based on user needs",
      "5. **Plan for Long-term Maintenance**: Allocate resources for ongoing support and evolution"
    ],
    Buy: [
      "1. **Vendor Evaluation**: Create RFP and evaluate 3-5 vendors against requirements",
      "2. **Proof of Concept**: Run limited pilots with top 2-3 vendors",
      "3. **Contract Negotiation**: Secure favorable terms, SLAs, and exit clauses",
      "4. **Integration Planning**: Map out technical integration with existing systems",
      "5. **Change Management**: Prepare organization for new tool adoption and training"
    ],
    Hybrid: [
      "1. **Define Build vs Buy Boundaries**: Clearly separate custom vs vendor components",
      "2. **Vendor Partnership Strategy**: Select vendors open to customization and integration",
      "3. **Architecture Design**: Create integration architecture linking vendor and custom components",
      "4. **Phased Implementation**: Deploy vendor solution first, layer custom features incrementally",
      "5. **Continuous Evaluation**: Monitor performance and adjust build/buy balance over time"
    ]
  };

  return nextSteps[recommendation].join('\n');
}
