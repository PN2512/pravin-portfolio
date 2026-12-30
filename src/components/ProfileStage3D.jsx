import { useRef, useState } from "react";
import { ExternalLink, GraduationCap, MapPin, RotateCw, Sparkles } from "lucide-react";

export function ProfileStage3D({ profile, items, motionLevel, onQuickFilter }) {
  const cardRef = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const palanProject = items.find((item) => item.id === "palan-2");
  const engineeringCount = items.filter((item) => item.category === "web-ai" || item.track === "engineering").length;
  const contentCount = items.filter((item) => item.category === "content").length;
  const campusCount = items.filter((item) => item.category === "campus-sports").length;

  const stats = [
    {
      value: `${engineeringCount}`,
      caption: "Engineering",
      filterId: "web-ai",
    },
    {
      value: `${contentCount}`,
      caption: "Channels",
      filterId: "content",
    },
    {
      value: `${campusCount}`,
      caption: "Campus & Sports",
      filterId: "campus-sports",
    },
  ];

  const handlePointerMove = (event) => {
    if (motionLevel === "off" || flipped) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const maxTilt = motionLevel === "dynamic" ? 15 : 8;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    card.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
    card.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--glow-x", "50%");
    card.style.setProperty("--glow-y", "25%");
  };

  return (
    <aside className="profile-stage-wrapper" aria-label="Interactive 3D profile showcase">
      <div
        ref={cardRef}
        className={`profile-stage-3d ${flipped ? "is-flipped" : ""}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Front Face: 3D Working Profile */}
        <div className="stage-face stage-front" aria-hidden={flipped}>
          <div className="stage-sheen" aria-hidden="true" />

          <div className="stage-top-bar">
            <span className="snapshot-label">
              <Sparkles
                size={13}
                aria-hidden="true"
                style={{ display: "inline", verticalAlign: "-2px", marginInlineEnd: "0.35rem" }}
              />
              3D Profile Card
            </span>
            <button
              type="button"
              className="stage-flip-btn"
              onClick={() => setFlipped(true)}
              aria-label="Flip 3D profile card to view quick stats"
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>Flip 3D</span>
            </button>
          </div>

          <div className="stage-portrait-zone">
            <div className="stage-orbit-ring" aria-hidden="true" />
            <div className="stage-portrait-frame">
              {profile.avatarUrl && (
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} profile portrait`}
                  className="stage-portrait-img"
                  width={220}
                  height={220}
                  fetchPriority="high"
                  decoding="async"
                />
              )}
            </div>

            <span className="stage-float-chip chip-handle">@{profile.handle}</span>
            <span className="stage-float-chip chip-stack">MERN • Full-Stack</span>
            <span className="stage-float-chip chip-status">
              <span className="pulse-dot" aria-hidden="true" />
              Available
            </span>
          </div>

          <div className="stage-identity">
            <h2 className="stage-name">{profile.name}</h2>
            <p className="stage-role">{profile.role}</p>
            <div className="stage-meta-pills">
              <span>
                <GraduationCap size={14} aria-hidden="true" />
                {profile.institution}
              </span>
              <span>
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>

          <div className="stage-stats-strip">
            {stats.map((stat) => (
              <button
                key={stat.caption}
                type="button"
                className="stage-stat-pill"
                onClick={() => onQuickFilter(stat.filterId)}
              >
                <strong>{stat.value}</strong>
                <span>{stat.caption}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Back Face: Interactive Snapshot & Live Links */}
        <div className="stage-face stage-back" aria-hidden={!flipped}>
          <div className="stage-top-bar">
            <span className="snapshot-label">Portfolio Telemetry</span>
            <button
              type="button"
              className="stage-flip-btn"
              onClick={() => setFlipped(false)}
              aria-label="Flip back to 3D profile portrait"
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>Portrait</span>
            </button>
          </div>

          <div className="telemetry-grid">
            {stats.map((stat) => (
              <button
                key={stat.caption}
                type="button"
                className="telemetry-card"
                onClick={() => {
                  setFlipped(false);
                  onQuickFilter(stat.filterId);
                }}
              >
                <div className="telemetry-value">{stat.value}</div>
                <div className="telemetry-caption">{stat.caption}</div>
              </button>
            ))}
          </div>

          <div className="stage-back-note">
            <span className="snapshot-badge">{items.length} Total Portfolio Items</span>
            <p>
              Click any card above to jump directly to filtered builds, channels, or campus milestones.
            </p>
          </div>

          <div className="snapshot-footer">
            <span>Featured deployment</span>
            {palanProject?.links?.live && (
              <a
                href={palanProject.links.live}
                target="_blank"
                rel="noreferrer"
                className="snapshot-live-link"
              >
                <span>Palan on Vercel</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
