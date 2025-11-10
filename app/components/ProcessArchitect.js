const PROCESS = [
  {
    title: "Listen intentionally",
    description:
      "Facilitate vision sprints with founders and product teams to surface the emotional and commercial beats the product must hit.",
    outcome: "Moments that resonate"
  },
  {
    title: "Design the system",
    description:
      "Compose a north-star architecture and experience blueprint, shaping information flows, interaction models, and service heuristics.",
    outcome: "Architecture with story"
  },
  {
    title: "Prototype in motion",
    description:
      "Build kinetic prototypes focusing on the riskiest assumptions—state choreography, latency envelopes, and narratives.",
    outcome: "Validated momentum"
  },
  {
    title: "Ship + evolve",
    description:
      "Productionize with guardrails, operational dashboards, and feedback loops. Iterate based on grounded analytics and user lore.",
    outcome: "Continuous refinement"
  }
];

export default function ProcessArchitect() {
  return (
    <section className="section" id="process">
      <header className="section-header">
        <div>
          <p className="section-label">Methodology</p>
          <h2 className="section-title">A framework for poetic engineering</h2>
        </div>
        <p className="section-subtitle">
          Intentional rituals keep complex programs directionally true. Here is how I
          ensure every release is both meaningful and measurable.
        </p>
      </header>
      <div className="process-grid">
        {PROCESS.map((step, index) => (
          <article key={step.title} className="process-step">
            <span className="process-index">0{index + 1}</span>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
            <div className="badge">{step.outcome}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
