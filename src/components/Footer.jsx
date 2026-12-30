import { ExternalLink, Github, Lock, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "../data/portfolioData";

export function Footer({ profile, items, onOpenAdmin }) {
  const palan = items.find((p) => p.id === "palan-2");
  const stylenest = items.find((p) => p.id === "voice-ecommerce-stylenest");
  const personalIg = SOCIAL_LINKS.find((s) => s.id === "social-instagram-personal");
  const channelLinks = items.filter((c) => c.category === "content" && c.links?.live);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand-name" style={{ marginBlockEnd: "0.25rem" }}>
            {profile.name} ({profile.handle})
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
            {profile.role} • {profile.institution} • {profile.location}
          </p>
        </div>

        <nav aria-label="Footer links">
          <ul className="footer-links">
            <li>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="meta-item">
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </li>
            {profile.linkedinUrl && (
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="meta-item">
                  <span>LinkedIn</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            )}
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="meta-item">
                  <Mail size={14} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </li>
            )}
            {personalIg && (
              <li>
                <a href={personalIg.url} target="_blank" rel="noreferrer" className="meta-item">
                  <span>{personalIg.handle}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            )}
            {palan?.links?.live && (
              <li>
                <a href={palan.links.live} target="_blank" rel="noreferrer" className="meta-item">
                  <span>Palan Live</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            )}
            {stylenest?.links?.github && (
              <li>
                <a href={stylenest.links.github} target="_blank" rel="noreferrer" className="meta-item">
                  <span>StyleNest Repo</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            )}
            {channelLinks.map((channel) => (
              <li key={channel.id}>
                <a href={channel.links.live} target="_blank" rel="noreferrer" className="meta-item">
                  <span>{channel.handle || channel.title}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAdmin();
                }}
                className="meta-item admin-footer-link"
              >
                <Lock size={13} aria-hidden="true" />
                <span>Admin</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
