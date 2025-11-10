const HIGHLIGHTS = [
  {
    title: "Design ops accelerator",
    detail:
      "Translated a sprawling component library into a cohesive tokens-driven design system, compressing handoff time by 63%."
  },
  {
    title: "Performance dramaturgy",
    detail:
      "Rewrote the rendering pipeline for a real-time editor, reducing interaction latency from 280ms to 64ms through streaming islands."
  },
  {
    title: "Insight rituals",
    detail:
      "Shaped an experimentation guild aligning marketing, product, and data teams with shared instrumentation and storytelling.",
  },
  {
    title: "Operational symphony",
    detail:
      "Instituted observability choreography with playbooks that quietly guard SLAs while empowering autonomous teams."
  }
];

export default function HighlightsMosaic() {
  return (
    <section className="section" id="philosophy">
      <header className="section-header">
        <div>
          <p className="section-label">Signals</p>
          <h2 className="section-title">Strategic wins that linger</h2>
        </div>
        <p className="section-subtitle">
          I design engagements to leave lasting uplift—operational resilience,
          audience resonance, and tools that teams love to touch.
        </p>
      </header>
      <div className="grid-2">
        {HIGHLIGHTS.map((block) => (
          <article key={block.title} className="card-layered">
            <h3>{block.title}</h3>
            <p>{block.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
