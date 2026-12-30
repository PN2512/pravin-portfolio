import { useRef } from "react";
import { ArrowUpRight, Code2, ExternalLink, Github, Sparkles, Tv } from "lucide-react";

function getTrackLabel(item) {
  if (item.track === "engineering") return "Engineering";
  if (item.category === "content") return "Content";
  return "Campus & Sports";
}

function getStatusBadge(item) {
  return item.status || item.platform || "Highlight";
}

export function PortfolioCard({ item, motionLevel, onSelect }) {
  const cardRef = useRef(null);
  const statusText = getStatusBadge(item);
  const isLive = statusText.toLowerCase().includes("live");
  const hasLiveLink = Boolean(item.links?.live);
  const hasGithubLink = Boolean(item.links?.github);

  const handlePointerMove = (event) => {
    if (motionLevel === "off") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const maxTilt = motionLevel === "dynamic" ? 7 : 3.5;

    el.style.setProperty("--card-rx", `${((0.5 - py) * maxTilt).toFixed(2)}deg`);
    el.style.setProperty("--card-ry", `${((px - 0.5) * maxTilt).toFixed(2)}deg`);
    el.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--card-rx", "0deg");
    el.style.setProperty("--card-ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      className={`card-shell reveal-3d ${item.featured ? "is-featured" : ""}`}
      style={{ viewTransitionName: `card-${item.id}` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <header className="card-header">
        <div className="card-badges">
          <div className="badge-group">
            <span className={`track-badge ${item.track}`}>
              {item.track === "engineering" ? (
                <Code2 size={13} aria-hidden="true" />
              ) : item.category === "content" ? (
                <Tv size={13} aria-hidden="true" />
              ) : (
                <Sparkles size={13} aria-hidden="true" />
              )}
              <span>{getTrackLabel(item)}</span>
            </span>

            <span className={`status-badge ${isLive ? "is-live" : ""}`}>
              {isLive && <span className="live-indicator" aria-hidden="true" />}
              <span>{statusText}</span>
            </span>
          </div>

          {item.metrics && (
            <span className="metric-chip">
              {item.metrics.primaryLabel}: <strong>{item.metrics.primaryValue}</strong>
            </span>
          )}
        </div>

        <h3 className="card-title">{item.title}</h3>
      </header>

      <div className="card-body">
        <p className="card-summary">{item.summary}</p>

        {item.highlights?.length > 0 && (
          <ul className="card-highlights">
            {item.highlights.slice(0, 2).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {item.stack?.length > 0 && (
          <ul className="stack-list" aria-label={`Technologies and focus areas for ${item.title}`}>
            {item.stack.map((tech) => (
              <li key={tech} className="stack-pill">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="card-footer">
        <div className="card-links">
          {hasLiveLink && (
            <a
              href={item.links.live}
              target="_blank"
              rel="noreferrer"
              className="card-link is-primary"
              aria-label={`${item.category === "content" ? "Visit channel" : "Live demo"} for ${item.title}`}
            >
              <span>{item.category === "content" ? "Channel" : "Live"}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {hasGithubLink && (
            <a
              href={item.links.github}
              target="_blank"
              rel="noreferrer"
              className="card-link"
              aria-label={`GitHub repository for ${item.title}`}
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>

        <button
          type="button"
          className="details-btn"
          onClick={() => onSelect(item)}
          aria-label={`Details for ${item.title}`}
        >
          <span>Details</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
