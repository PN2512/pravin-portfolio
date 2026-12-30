import { Download, Github, Lock, Mail, Moon, Sun } from "lucide-react";

export function Navbar({ profile, theme, onToggleTheme, onOpenAdmin }) {
  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <div className="container header-inner">
        <div className="brand-group">
          <a href="#top" className="brand-link" aria-label={`${profile.name} home`}>
            {profile.avatarUrl && (
              <img
                src={profile.avatarUrl}
                alt=""
                className="nav-avatar"
                width={34}
                height={34}
                decoding="async"
              />
            )}
            <span className="brand-name">{profile.name}</span>
            <span className="brand-monogram">{profile.handle}</span>
          </a>
          <a
            href="/admin"
            onClick={(e) => {
              if (onOpenAdmin) {
                e.preventDefault();
                onOpenAdmin();
              }
            }}
            className="nav-admin-pill"
            aria-label="Open portfolio admin panel"
          >
            <Lock size={13} aria-hidden="true" />
            <span>Admin</span>
          </a>
        </div>

        <nav aria-label="Primary">
          <ul className="nav-links">
            <li>
              <a className="nav-link" href="#portfolio">
                Portfolio
              </a>
            </li>
            <li>
              <a className="nav-link" href="#skills">
                Capabilities
              </a>
            </li>
            <li>
              <a className="nav-link" href="#tracks">
                Tracks
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-pressed={theme === "light"}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a
            href="/Pravin-Nagre-Resume.pdf"
            download="Pravin-Nagre-Resume.pdf"
            className="btn btn-secondary"
          >
            <Download size={16} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <a href="#contact" className="btn btn-primary">
            <Mail size={16} aria-hidden="true" />
            <span>Contact</span>
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <Github size={17} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
