import { ArrowDownRight, Download, ExternalLink, Github, GraduationCap, MapPin } from "lucide-react";
import { ProfileStage3D } from "./ProfileStage3D";
import { SocialLinks } from "./SocialLinks";

export function Hero({ profile, items, profilePosition, motionLevel, onQuickFilter }) {
  const palanProject = items.find((item) => item.id === "palan-2");

  return (
    <section id="top" className={`hero hero-pos-${profilePosition}`}>
      <div className="hero-bg-orbs" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{profile.role}</span>
          </div>

          <h1 className="hero-title">
            {profile.name}
            <span className="hero-handle">@{profile.handle}</span>
          </h1>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-meta">
            <span className="meta-item">
              <GraduationCap size={17} aria-hidden="true" />
              <span>{profile.institution}</span>
            </span>
            <span className="meta-item">
              <MapPin size={17} aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          </div>

          <div className="hero-actions">
            <a href="#portfolio" className="btn btn-primary">
              <span>Explore Portfolio ({items.length})</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a
              href="/Pravin-Nagre-Resume.pdf"
              download="Pravin-Nagre-Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Github size={17} aria-hidden="true" />
              <span>github.com/{profile.handle}</span>
            </a>
            {palanProject?.links?.live && (
              <a
                href={palanProject.links.live}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <span>Live: Palan 2.0</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="hero-social-block">
            <span className="hero-social-label">Connect:</span>
            <SocialLinks profile={profile} variant="hero" />
          </div>
        </div>

        <ProfileStage3D
          profile={profile}
          items={items}
          motionLevel={motionLevel}
          onQuickFilter={onQuickFilter}
        />
      </div>
    </section>
  );
}
