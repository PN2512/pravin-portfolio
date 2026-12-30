import { useState } from "react";
import { Check, Copy, Palette, RotateCcw, SlidersHorizontal, UserCog, X } from "lucide-react";

export const ACCENT_PRESETS = [
  { id: "amber", label: "Copper Amber", accent: "#f59e0b", strong: "#fbbf24", teal: "#2dd4bf" },
  { id: "cyan", label: "Electric Cyan", accent: "#06b6d4", strong: "#22d3ee", teal: "#a78bfa" },
  { id: "emerald", label: "Emerald Mint", accent: "#10b981", strong: "#34d399", teal: "#38bdf8" },
  { id: "violet", label: "Royal Violet", accent: "#8b5cf6", strong: "#a78bfa", teal: "#2dd4bf" },
  { id: "rose", label: "Crimson Studio", accent: "#f43f5e", strong: "#fb7185", teal: "#f59e0b" },
];

export function CustomizerPanel({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  profile,
  onUpdateProfile,
  onResetAll,
}) {
  const [activePanelTab, setActivePanelTab] = useState("style");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyConfig = async () => {
    const payload = {
      profile: {
        name: profile.name,
        handle: profile.handle,
        role: profile.role,
        location: profile.location,
        institution: profile.institution,
        tagline: profile.tagline,
        githubUrl: profile.githubUrl,
        email: profile.email || "",
        linkedinUrl: profile.linkedinUrl || "",
      },
      appearance: settings,
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside className="customizer-drawer" aria-label="Portfolio customizer">
      <div className="customizer-header">
        <div className="customizer-title-row">
          <SlidersHorizontal size={18} aria-hidden="true" />
          <h2>Customize Portfolio</h2>
        </div>
        <button
          type="button"
          className="dialog-close-btn"
          onClick={onClose}
          aria-label="Close customizer panel"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="customizer-tabs" role="tablist" aria-label="Customizer sections">
        <button
          type="button"
          role="tab"
          aria-selected={activePanelTab === "style"}
          className="customizer-tab"
          onClick={() => setActivePanelTab("style")}
        >
          <Palette size={15} aria-hidden="true" />
          <span>Style &amp; 3D</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activePanelTab === "profile"}
          className="customizer-tab"
          onClick={() => setActivePanelTab("profile")}
        >
          <UserCog size={15} aria-hidden="true" />
          <span>Profile Info</span>
        </button>
      </div>

      <div className="customizer-body">
        {activePanelTab === "style" ? (
          <>
            <div className="customizer-group">
              <span className="customizer-label">Theme Mode</span>
              <div className="segmented-row">
                {["dark", "light"].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="seg-btn"
                    aria-pressed={settings.theme === mode}
                    onClick={() => onUpdateSettings({ theme: mode })}
                  >
                    {mode === "dark" ? "Dark Studio" : "Light Clean"}
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Accent Palette</span>
              <div className="swatch-row">
                {ACCENT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="swatch-btn"
                    aria-pressed={settings.accentId === preset.id}
                    aria-label={preset.label}
                    onClick={() => onUpdateSettings({ accentId: preset.id })}
                  >
                    <span className="swatch-dot" style={{ background: preset.accent }} />
                    <span>{preset.label.split(" ")[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Profile Position</span>
              <div className="segmented-row">
                {[
                  { id: "right", label: "Right 3D" },
                  { id: "left", label: "Left 3D" },
                  { id: "center", label: "Centered" },
                ].map((pos) => (
                  <button
                    key={pos.id}
                    type="button"
                    className="seg-btn"
                    aria-pressed={settings.profilePosition === pos.id}
                    onClick={() => onUpdateSettings({ profilePosition: pos.id })}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">3D &amp; Scroll Animation Level</span>
              <div className="segmented-row">
                {[
                  { id: "dynamic", label: "Dynamic 3D" },
                  { id: "subtle", label: "Subtle" },
                  { id: "off", label: "Minimal" },
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    className="seg-btn"
                    aria-pressed={settings.motionLevel === lvl.id}
                    onClick={() => onUpdateSettings({ motionLevel: lvl.id })}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Card Surface Style</span>
              <div className="segmented-row">
                {[
                  { id: "elevated", label: "Solid" },
                  { id: "glass", label: "Glass" },
                  { id: "neon", label: "Glow Rim" },
                ].map((surf) => (
                  <button
                    key={surf.id}
                    type="button"
                    className="seg-btn"
                    aria-pressed={settings.cardStyle === surf.id}
                    onClick={() => onUpdateSettings({ cardStyle: surf.id })}
                  >
                    {surf.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Visible Sections</span>
              <div className="toggle-list">
                <label className="toggle-row" htmlFor="toggle-progress">
                  <span>Scroll Progress Bar</span>
                  <input
                    id="toggle-progress"
                    type="checkbox"
                    checked={settings.showScrollProgress}
                    onChange={(e) => onUpdateSettings({ showScrollProgress: e.target.checked })}
                  />
                </label>
                <label className="toggle-row" htmlFor="toggle-skills">
                  <span>Capabilities Matrix</span>
                  <input
                    id="toggle-skills"
                    type="checkbox"
                    checked={settings.showSkills}
                    onChange={(e) => onUpdateSettings({ showSkills: e.target.checked })}
                  />
                </label>
                <label className="toggle-row" htmlFor="toggle-tracks">
                  <span>Engineering &amp; Beyond Tracks</span>
                  <input
                    id="toggle-tracks"
                    type="checkbox"
                    checked={settings.showTracks}
                    onChange={(e) => onUpdateSettings({ showTracks: e.target.checked })}
                  />
                </label>
              </div>
            </div>
          </>
        ) : (
          <div className="profile-editor-fields">
            <div className="field-group">
              <label htmlFor="edit-name">Display Name</label>
              <input
                id="edit-name"
                type="text"
                value={profile.name}
                onChange={(e) => onUpdateProfile({ name: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-handle">Handle</label>
              <input
                id="edit-handle"
                type="text"
                value={profile.handle}
                onChange={(e) => onUpdateProfile({ handle: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-role">Role / Headline</label>
              <input
                id="edit-role"
                type="text"
                value={profile.role}
                onChange={(e) => onUpdateProfile({ role: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-institution">Institution</label>
              <input
                id="edit-institution"
                type="text"
                value={profile.institution}
                onChange={(e) => onUpdateProfile({ institution: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-location">Location</label>
              <input
                id="edit-location"
                type="text"
                value={profile.location}
                onChange={(e) => onUpdateProfile({ location: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-tagline">Tagline</label>
              <textarea
                id="edit-tagline"
                rows={3}
                value={profile.tagline}
                onChange={(e) => onUpdateProfile({ tagline: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-email">Contact Email (optional)</label>
              <input
                id="edit-email"
                type="email"
                placeholder="you@example.com"
                value={profile.email || ""}
                onChange={(e) => onUpdateProfile({ email: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label htmlFor="edit-linkedin">LinkedIn URL (optional)</label>
              <input
                id="edit-linkedin"
                type="url"
                placeholder="https://linkedin.com/in/..."
                value={profile.linkedinUrl || ""}
                onChange={(e) => onUpdateProfile({ linkedinUrl: e.target.value })}
              />
            </div>
          </div>
        )}
      </div>

      <div className="customizer-footer">
        <button type="button" className="btn btn-secondary" onClick={handleCopyConfig}>
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          <span>{copied ? "Copied JSON" : "Copy Config"}</span>
        </button>
        <button type="button" className="btn btn-ghost" onClick={onResetAll}>
          <RotateCcw size={15} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </aside>
  );
}
