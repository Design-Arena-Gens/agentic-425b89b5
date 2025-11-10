const EXPERIENCE = [
  {
    role: "Principal Fullstack Engineer",
    company: "Fluxline Systems",
    year: "2022 — Present",
    narrative:
      "Led the re-architecture of a multi-tenant commerce platform into event-driven micro frontends. Introduced a platform design kit to unify brand, accessibility, and performance baselines across teams.",
    focus: ["Platform DX", "Edge Rendering", "AI Ops"]
  },
  {
    role: "Lead Product Engineer",
    company: "Northwind Studio",
    year: "2019 — 2022",
    narrative:
      "Designed and delivered a reactive analytics suite powering 200K+ daily active users. Championed an experimentation pipeline with feature compression, boosting conversion by 18%.",
    focus: ["Experimentation", "Data Viz", "Design Systems"]
  },
  {
    role: "Senior Fullstack Developer",
    company: "Aurora Labs",
    year: "2016 — 2019",
    narrative:
      "Scaled a real-time collaboration platform from beta to Series C with reliability-first operations, async collaboration flows, and delightful human moments in UI.",
    focus: ["Realtime", "Team Enablement", "Infra as Code"]
  }
];

export default function ExperienceTimeline() {
  return (
    <section className="section" id="experience">
      <header className="section-header">
        <div>
          <p className="section-label">Trajectory</p>
          <h2 className="section-title">A journey through layered systems</h2>
        </div>
        <p className="section-subtitle">
          From seed-stage chaos to enterprise calm, I bring the connective tissue that
          keeps product, platform, and people in harmonious velocity.
        </p>
      </header>
      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <article key={item.company} className="timeline-item card-layered">
            <h3>{item.role}</h3>
            <p className="timeline-meta">
              {item.company} · {item.year}
            </p>
            <p>{item.narrative}</p>
            <div className="badge-row">
              {item.focus.map((badge) => (
                <span key={badge} className="badge">
                  {badge}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
