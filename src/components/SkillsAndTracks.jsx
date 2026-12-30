import { SKILL_LABELS } from "../data/portfolioData";

const SKILL_DESCRIPTIONS = {
  mern: "End-to-end MongoDB, Express.js, React.js, and Node.js web applications with auth and deployment.",
  "react-vite": "Component-driven interfaces, client-side routing, and fast interactive tooling.",
  node: "RESTful backend APIs, server workflows, and data persistence with Express.js & Node.js.",
  mongodb: "Schema modeling for user profiles, schedules, pets, and storefront records.",
  "ui-proto": "Visual composition, responsive layouts, grid systems, and storytelling polish.",
  "ai-workflows": "Voice navigation concepts, AI avatar educational videos, and short-form scripting.",
};

export function SkillsAndTracks({ items, showSkills, showTracks, onFilterBySkill, onSelectItem }) {
  const skillEntries = Object.entries(SKILL_LABELS).map(([tag, label]) => {
    const count = items.filter((item) => item.skillTags?.includes(tag)).length;
    return {
      tag,
      label,
      count,
      description: SKILL_DESCRIPTIONS[tag] || "",
    };
  });

  const engineeringTrackItems = items.filter((item) => item.track === "engineering");
  const activityTrackItems = items.filter((item) => item.track !== "engineering");

  return (
    <>
      {showSkills && (
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header reveal-3d">
              <div>
                <p className="section-kicker">Core Capabilities</p>
                <h2 className="section-title">Stack &amp; Workflow Matrix</h2>
              </div>
              <p className="section-subtitle">
                Select any capability below to filter matching projects, channels, and coursework in the portfolio grid.
              </p>
            </div>

            <div className="skills-grid">
              {skillEntries.map((skill) => (
                <article key={skill.tag} className="skill-box reveal-3d">
                  <div className="skill-box-header">
                    <h3 className="skill-box-title">{skill.label}</h3>
                    <span className="skill-count-tag">{skill.count} items</span>
                  </div>
                  <p>{skill.description}</p>
                  <button
                    type="button"
                    className="skill-jump-btn"
                    onClick={() => onFilterBySkill(skill.tag)}
                  >
                    Filter by {skill.label}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {showTracks && (
        <section id="tracks" className="section">
          <div className="container">
            <div className="section-header reveal-3d">
              <div>
                <p className="section-kicker">Two Complementary Tracks</p>
                <h2 className="section-title">Engineering &amp; Beyond</h2>
              </div>
              <p className="section-subtitle">
                Full-stack MERN engineering paired with AI media production, campus academics, and athletics.
              </p>
            </div>

            <div className="tracks-grid">
              <div className="track-panel reveal-3d">
                <div className="track-panel-head">
                  <h3 className="track-panel-title">Engineering Track</h3>
                  <span className="track-badge engineering">{engineeringTrackItems.length} Builds</span>
                </div>
                <div className="track-list">
                  {engineeringTrackItems.map((item) => (
                    <div key={item.id} className="track-row">
                      <div>
                        <div className="track-row-title">{item.title}</div>
                        <div className="track-row-meta">
                          {item.status || "Project"} • {item.metrics?.primaryValue || item.category}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="track-row-btn"
                        onClick={() => onSelectItem(item)}
                        aria-label={`Inspect ${item.title}`}
                      >
                        Inspect
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="track-panel reveal-3d">
                <div className="track-panel-head">
                  <h3 className="track-panel-title">Channels, Campus &amp; Sports</h3>
                  <span className="track-badge activities">{activityTrackItems.length} Highlights</span>
                </div>
                <div className="track-list">
                  {activityTrackItems.map((item) => (
                    <div key={item.id} className="track-row">
                      <div>
                        <div className="track-row-title">{item.title}</div>
                        <div className="track-row-meta">
                          {item.platform || item.metrics?.primaryLabel || "Highlight"} •{" "}
                          {item.metrics?.primaryValue || item.category}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="track-row-btn"
                        onClick={() => onSelectItem(item)}
                        aria-label={`Inspect ${item.title}`}
                      >
                        Inspect
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
