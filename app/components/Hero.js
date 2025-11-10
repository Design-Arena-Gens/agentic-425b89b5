const metrics = [
  { label: "Products shipped", value: "28" },
  { label: "Revenue influenced", value: "$12M" },
  { label: "Deploys / month", value: "40+" }
];

const heroHighlights = [
  "Microservice-native architecture with frictionless DX",
  "Interaction-led frontends tuned for nuanced metrics",
  "AI-assisted automation woven into developer workflow"
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="section-label">Fullstack Alchemist</p>
        <h1>
          Crafting <span className="highlight-peek">experiential</span> products
          that merge narrative, design, and engineering.
        </h1>
        <p>
          I architect reliable platforms and kinetic user interfaces for scale-ups
          operating in high-ambiguity spaces. Every engagement is guided by
          measurable outcomes, intentional aesthetics, and automation-first habits.
        </p>
        <div className="hero-metrics">
          {metrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <span className="metric-value">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
            </article>
          ))}
        </div>
      </div>
      <aside className="hero-visual">
        <div className="hero-visual-content">
          <h3>Kairo Sterling</h3>
          <p>Fullstack developer synthesizing strategy with soulful experiences.</p>
          {heroHighlights.map((line) => (
            <div key={line} className="orbit">
              <span />
              <p>{line}</p>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
