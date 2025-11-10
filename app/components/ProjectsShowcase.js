import { ArrowUpRight } from "./icons";

const PROJECTS = [
  {
    title: "Synesthetic Commerce",
    description:
      "Immersive DTC experience blending procedural art with personalized checkout flows. Increased returning buyer cadence by 2.3x with adaptive content surfaces.",
    tags: ["Next.js", "WebGL", "Segment", "AWS"],
    meta: "Product ownership · 2024",
    link: "https://dribbble.com" // placeholder
  },
  {
    title: "Pulseboard",
    description:
      "Live operations dashboard translating complex telemetry into motion narratives. Shipped as a design system + streaming backend hybrid in 11 weeks.",
    tags: ["React", "tRPC", "Temporal", "D3.js"],
    meta: "Platform engineering · 2023",
    link: "https://github.com"
  },
  {
    title: "Aurora Ink",
    description:
      "Collaborative writing studio with multiplayer presence, AI co-authoring, and offline-first persistence. Powered by edge functions and CRDT magic.",
    tags: ["Remix", "Postgres", "LangChain", "WebRTC"],
    meta: "Experience design · 2022",
    link: "https://behance.net"
  }
];

export default function ProjectsShowcase() {
  return (
    <section className="section" id="work">
      <header className="section-header">
        <div>
          <p className="section-label">Selected Work</p>
          <h2 className="section-title">Narratives engineered end-to-end</h2>
        </div>
        <p className="section-subtitle">
          Every build is a fusion of system rigor and sensorial storytelling,
          anchored in metrics that matter to founders, product leaders, and users.
        </p>
      </header>
      <div className="project-grid">
        {PROJECTS.map((project) => (
          <article key={project.title} className="project-card">
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <div className="project-meta">
              <span>{project.meta}</span>
              <a className="link-inline" href={project.link} target="_blank" rel="noreferrer">
                View concept <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
