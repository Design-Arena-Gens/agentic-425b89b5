export default function SiteFooter() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Kairo Sterling. Crafted with intention.</span>
      <div className="socials">
        <a href="https://github.com" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="https://x.com" target="_blank" rel="noreferrer">
          X / Twitter
        </a>
      </div>
    </footer>
  );
}
