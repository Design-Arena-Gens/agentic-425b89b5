export default function Navigation() {
  const sections = [
    { href: "#work", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#tooling", label: "Tooling" },
    { href: "#process", label: "Method" },
    { href: "#contact", label: "Contact" }
  ];

  return (
    <nav>
      <span className="signature">Kairo Sterling</span>
      <div className="nav-links">
        {sections.map((section) => (
          <a key={section.href} href={section.href}>
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
