import { useEffect, useRef } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { SKILL_LABELS } from "../data/portfolioData";

export function ItemDetailDialog({ item, onClose, onSelectSkill }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  // Fallback light-dismiss when native closedby="any" is unsupported (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      closedby="any"
      aria-labelledby="detail-dialog-title"
      onClose={handleClose}
    >
      {item && (
        <div className="dialog-inner">
          <div className="dialog-top">
            <div>
              <div className="badge-group" style={{ marginBlockEnd: "0.65rem" }}>
                <span className={`track-badge ${item.track}`}>
                  {item.track === "engineering" ? "Engineering Track" : "Activities & Creator Track"}
                </span>
                {(item.status || item.platform) && (
                  <span className="status-badge">{item.status || item.platform}</span>
                )}
              </div>
              <h1 id="detail-dialog-title" className="dialog-title">
                {item.title}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                className="dialog-close-btn"
                aria-label="Close details dialog"
                autofocus
              >
                <X size={18} aria-hidden="true" />
              </button>
            </form>
          </div>

          {item.metrics && (
            <div className="dialog-metric-banner">
              <span className="metric-chip">
                {item.metrics.primaryLabel}: <strong>{item.metrics.primaryValue}</strong>
              </span>
              {item.handle && <span className="metric-chip">Handle: <strong>{item.handle}</strong></span>}
            </div>
          )}

          <div>
            <h2 className="dialog-section-label">Overview</h2>
            <p className="card-summary" style={{ fontSize: "0.98rem" }}>
              {item.summary}
            </p>
          </div>

          {item.highlights?.length > 0 && (
            <div>
              <h2 className="dialog-section-label">Key Highlights</h2>
              <ul className="dialog-highlights">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {item.stack?.length > 0 && (
            <div>
              <h2 className="dialog-section-label">Stack & Focus Areas</h2>
              <ul className="stack-list">
                {item.stack.map((tech) => (
                  <li key={tech} className="stack-pill">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.skillTags?.length > 0 && (
            <div>
              <h2 className="dialog-section-label">Filter Related Skill</h2>
              <div className="skill-filter-row">
                {item.skillTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="skill-pill-btn"
                    onClick={() => {
                      onSelectSkill(tag);
                      dialogRef.current?.close();
                    }}
                  >
                    {SKILL_LABELS[tag] || tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="dialog-footer">
            <div className="card-links">
              {item.links?.live && (
                <a
                  href={item.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <span>{item.category === "content" ? "Open Channel" : "Visit Live App"}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}
              {item.links?.github && (
                <a
                  href={item.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}
            </div>

            <form method="dialog">
              <button type="submit" className="btn btn-ghost">
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </dialog>
  );
}
