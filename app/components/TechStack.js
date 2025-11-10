const TECH_STACK = [
  {
    label: "Frontend",
    items: ["Next.js / React", "Radix UI", "Framer Motion", "Three.js"]
  },
  {
    label: "Backend",
    items: ["tRPC Graph", "PostgreSQL", "Edge Functions", "Temporal"]
  },
  {
    label: "DevOps", 
    items: ["IaC on Terraform", "GitOps", "Observability", "Chaos drills"]
  },
  {
    label: "Intelligence",
    items: ["LangChain", "Vector infra", "Prompt ops", "Retrieval QA"]
  }
];

export default function TechStack() {
  return (
    <section className="section" id="tooling">
      <header className="section-header">
        <div>
          <p className="section-label">Tooling DNA</p>
          <h2 className="section-title">Systems that breathe with the product</h2>
        </div>
        <p className="section-subtitle">
          A curated toolkit spanning front-of-house aesthetics to back-of-house
          systems, tuned for velocity, resilience, and a seriously joyful developer
          experience.
        </p>
      </header>
      <div className="tech-clusters">
        {TECH_STACK.map((cluster) => (
          <article key={cluster.label} className="tech-cluster">
            <h4>{cluster.label}</h4>
            <ul>
              {cluster.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
