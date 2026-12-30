import { useMemo } from "react";
import { SOCIAL_LINKS } from "../data/portfolioData";

function SocialIcon({ kind }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    );
  }

  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function SocialLinks({ profile, variant = "hero" }) {
  const links = useMemo(() => {
    return SOCIAL_LINKS.map((item) => {
      if (item.id === "social-github" && profile?.githubUrl) {
        return {
          ...item,
          url: profile.githubUrl,
          handle: profile.handle ? `@${profile.handle.replace(/^@/, "")}` : item.handle,
        };
      }
      if (item.id === "social-linkedin" && profile?.linkedinUrl?.trim()) {
        return { ...item, url: profile.linkedinUrl.trim() };
      }
      if (item.id === "social-email" && profile?.email?.trim()) {
        return {
          ...item,
          handle: profile.email.trim(),
          url: `mailto:${profile.email.trim()}`,
        };
      }
      return item;
    }).filter((item) => Boolean(item.url));
  }, [profile]);

  return (
    <div
      className={`social-pill-row social-variant-${variant}`}
      role="group"
      aria-label="Social media and contact links"
    >
      {links.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target={item.kind === "email" ? undefined : "_blank"}
          rel={item.kind === "email" ? undefined : "noreferrer"}
          className={`social-expand-btn kind-${item.kind}`}
          aria-label={`${item.platform}: ${item.handle}`}
        >
          <span className="social-icon-badge">
            <SocialIcon kind={item.kind} />
          </span>
          <span className="social-pill-label-wrap" aria-hidden="true">
            <span className="social-pill-label">
              <span className="social-platform-tag">{item.platform}</span>
              <strong className="social-handle-text">{item.handle}</strong>
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
