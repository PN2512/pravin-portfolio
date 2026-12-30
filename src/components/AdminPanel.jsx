import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Check,
  CheckCheck,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { ACCENT_PRESETS } from "./CustomizerPanel";
import { FILTER_TABS } from "../data/portfolioData";
import "../styles/admin-avatar.css";

async function compressImageToJpegBase64(file) {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Unable to read that image file."));
      el.src = objectUrl;
    });

    const maxEdge = 900;
    const scale = Math.min(1, maxEdge / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(1, Math.round((img.width || maxEdge) * scale));
    const height = Math.max(1, Math.round((img.height || maxEdge) * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Image processing is unavailable in this browser.");
    ctx.drawImage(img, 0, 0, width, height);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
    const base64 = dataUrl.split(",")[1];
    if (!base64) throw new Error("Failed to encode image.");
    return { contentType: "image/jpeg", data: base64 };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

const EMPTY_NEW_ITEM = {
  title: "",
  category: "web-ai",
  track: "engineering",
  status: "Completed",
  platform: "",
  handle: "",
  summary: "",
  highlightsText: "",
  stackText: "",
  liveUrl: "",
  githubUrl: "",
  primaryLabel: "Status",
  primaryValue: "Live",
};

export function AdminPanel({
  profile,
  settings,
  items,
  onPublishedConfig,
  onBackToPortfolio,
}) {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("notifications");
  const [messages, setMessages] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [msgFilter, setMsgFilter] = useState("all");
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [msgError, setMsgError] = useState("");

  const [draftProfile, setDraftProfile] = useState(profile);
  const [draftSettings, setDraftSettings] = useState(settings);
  const [draftItems, setDraftItems] = useState(items);
  const [newItem, setNewItem] = useState(EMPTY_NEW_ITEM);
  const [showNewItemForm, setShowNewItemForm] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState({ type: "", text: "" });

  useEffect(() => {
    setDraftProfile(profile);
  }, [profile]);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  useEffect(() => {
    setDraftItems(items);
  }, [items]);

  const fetchMessages = useCallback(async () => {
    setLoadingMsgs(true);
    setMsgError("");
    try {
      const res = await fetch("/api/admin/messages", { credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to load notifications.");
      setMessages(data.messages || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      setMsgError(err.message);
    } finally {
      setLoadingMsgs(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { credentials: "include" });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        setAuthenticated(Boolean(data.authenticated));
        setAdminConfigured(data.adminConfigured !== false);
        if (data.authenticated) {
          fetchMessages();
        }
      } catch {
        if (!cancelled) setAuthenticated(false);
      } finally {
        if (!cancelled) setAuthChecked(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [fetchMessages]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Login failed.");
      setAuthenticated(true);
      setPassword("");
      setShowPassword(false);
      fetchMessages();
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "include" }).catch(() => {});
    setAuthenticated(false);
    setMessages([]);
  };

  const handleMessageStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setMessages((prev) => {
          const next = prev.map((m) => (m._id === id ? { ...m, status } : m));
          setUnreadCount(next.filter((m) => m.status === "unread").length);
          return next;
        });
      }
    } catch {
      // Ignore transient network errors
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setMessages((prev) => {
          const next = prev.filter((m) => m._id !== id);
          setUnreadCount(next.filter((m) => m.status === "unread").length);
          return next;
        });
      }
    } catch {
      // Ignore transient network errors
    }
  };

  const handleAddItem = (event) => {
    event.preventDefault();
    if (!newItem.title.trim() || !newItem.summary.trim()) return;

    const idSlug = `${newItem.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString(36)}`;

    const created = {
      id: idSlug,
      title: newItem.title.trim(),
      category: newItem.category,
      track: newItem.category === "web-ai" || newItem.category === "game-logic" ? "engineering" : "activities",
      featured: true,
      status: newItem.status.trim() || undefined,
      platform: newItem.platform.trim() || undefined,
      handle: newItem.handle.trim() || undefined,
      summary: newItem.summary.trim(),
      highlights: newItem.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      stack: newItem.stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      skillTags: [],
      links: {
        live: newItem.liveUrl.trim(),
        github: newItem.githubUrl.trim(),
      },
      metrics: {
        primaryLabel: newItem.primaryLabel.trim() || "Highlight",
        primaryValue: newItem.primaryValue.trim() || "Featured",
      },
    };

    setDraftItems((prev) => [created, ...prev]);
    setNewItem(EMPTY_NEW_ITEM);
    setShowNewItemForm(false);
    setSaveFeedback({
      type: "info",
      text: "Item added to draft — click 'Save & Publish Live' to update the public site.",
    });
  };

  const handleRemoveItem = (id) => {
    setDraftItems((prev) => prev.filter((item) => item.id !== id));
    setSaveFeedback({
      type: "info",
      text: "Item removed from draft — click 'Save & Publish Live' to apply.",
    });
  };

  const handleAvatarFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setSaveFeedback({ type: "error", text: "Please select a valid JPG, PNG, or WebP image file." });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setSaveFeedback({ type: "error", text: "Please choose an image smaller than 10 MB." });
      return;
    }

    setUploadingAvatar(true);
    setSaveFeedback({ type: "", text: "" });
    try {
      const payload = await compressImageToJpegBase64(file);
      const res = await fetch("/api/admin/avatar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to upload profile photo.");

      const nextProfile = { ...draftProfile, avatarUrl: data.avatarUrl };
      setDraftProfile(nextProfile);
      onPublishedConfig({ profile: nextProfile });
      setSaveFeedback({
        type: "success",
        text: "Profile photo updated and published live immediately!",
      });
    } catch (err) {
      setSaveFeedback({ type: "error", text: err.message });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handlePublish = async () => {
    setSavingConfig(true);
    setSaveFeedback({ type: "", text: "" });

    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          profile: { ...draftProfile },
          settings: draftSettings,
          items: draftItems,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to publish updates.");

      onPublishedConfig({
        profile: { ...draftProfile },
        settings: { ...draftSettings },
        items: [...draftItems],
      });
      setSaveFeedback({
        type: "success",
        text: "Published to MongoDB! Your live portfolio reflects these updates immediately.",
      });
    } catch (err) {
      setSaveFeedback({ type: "error", text: err.message });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleResetDefaults = async () => {
    setSavingConfig(true);
    setSaveFeedback({ type: "", text: "" });
    try {
      const res = await fetch("/api/admin/portfolio/reset", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to reset.");
      }
      onPublishedConfig(null);
      setSaveFeedback({
        type: "success",
        text: "Reset to built-in defaults in MongoDB.",
      });
    } catch (err) {
      setSaveFeedback({ type: "error", text: err.message });
    } finally {
      setSavingConfig(false);
    }
  };

  const visibleMessages = messages.filter((m) =>
    msgFilter === "all" ? true : m.status === msgFilter
  );

  if (!authChecked) {
    return (
      <main className="admin-shell container">
        <div className="admin-login-card">
          <p>Checking admin session...</p>
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="admin-shell container">
        <div className="admin-login-card">
          <div className="admin-lock-badge">
            <Lock size={22} aria-hidden="true" />
          </div>
          <h1>Portfolio Admin Panel</h1>
          <p>
            Private dashboard for {profile.name} to review contact notifications and publish live updates.
          </p>

          {!adminConfigured && (
            <div role="alert" className="form-feedback is-error">
              Server `ADMIN_PASSWORD` environment variable is not set yet.
            </div>
          )}

          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="field-group">
              <label htmlFor="admin-password">Admin Password</label>
              <div className="password-input-wrap">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <div role="alert" className="form-feedback is-error">
                {loginError}
              </div>
            )}

            <div className="admin-login-actions">
              <button type="submit" className="btn btn-primary" disabled={loggingIn}>
                <span>{loggingIn ? "Signing in..." : "Sign In to Admin"}</span>
              </button>
              <button type="button" className="btn btn-ghost" onClick={onBackToPortfolio}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Portfolio</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  return (
    <div className="admin-page">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand-link">
            <span className="brand-monogram">ADMIN</span>
            <span className="brand-name">{profile.name} Dashboard</span>
            {unreadCount > 0 && (
              <span className="unread-pill">{unreadCount} unread</span>
            )}
          </div>

          <div className="header-actions">
            <button type="button" className="btn btn-secondary" onClick={onBackToPortfolio}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>View Live Site</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleLogout}>
              <LogOut size={16} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        <div className="admin-tabs-bar" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "notifications"}
            className="filter-tab"
            aria-pressed={activeTab === "notifications"}
            onClick={() => setActiveTab("notifications")}
          >
            <Bell size={16} aria-hidden="true" />
            <span>Notifications &amp; Inbox</span>
            <span className="tab-count">{unreadCount}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "editor"}
            className="filter-tab"
            aria-pressed={activeTab === "editor"}
            onClick={() => setActiveTab("editor")}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Live Portfolio &amp; Theme Editor</span>
          </button>
        </div>

        {activeTab === "notifications" ? (
          <section className="admin-section">
            <div className="admin-section-bar">
              <div className="filter-tabs" role="group" aria-label="Filter messages">
                {["all", "unread", "read", "archived"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className="skill-pill-btn"
                    aria-pressed={msgFilter === status}
                    onClick={() => setMsgFilter(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={fetchMessages}
                disabled={loadingMsgs}
              >
                <RefreshCw size={15} aria-hidden="true" />
                <span>{loadingMsgs ? "Refreshing..." : "Refresh Inbox"}</span>
              </button>
            </div>

            {msgError && (
              <div role="alert" className="form-feedback is-error">
                {msgError}
              </div>
            )}

            {visibleMessages.length === 0 ? (
              <div className="empty-state">
                <h3>No {msgFilter === "all" ? "" : msgFilter} contact notifications yet</h3>
                <p>
                  Messages sent from your portfolio&apos;s Get in Touch form will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="inbox-list">
                {visibleMessages.map((msg) => (
                  <article
                    key={msg._id}
                    className={`inbox-card ${msg.status === "unread" ? "is-unread" : ""}`}
                  >
                    <div className="inbox-card-top">
                      <div>
                        <div className="badge-group" style={{ marginBlockEnd: "0.35rem" }}>
                          <span
                            className={`status-badge ${msg.status === "unread" ? "is-live" : ""}`}
                          >
                            {msg.status.toUpperCase()}
                          </span>
                          <span className="track-badge engineering">{msg.preferredChannel}</span>
                          {msg.contactHandle && (
                            <span className="status-badge">{msg.contactHandle}</span>
                          )}
                        </div>
                        <h2 className="inbox-sender">
                          {msg.name} <span>&lt;{msg.email}&gt;</span>
                        </h2>
                        {msg.subject && <p className="inbox-subject">{msg.subject}</p>}
                      </div>

                      <time className="inbox-time" dateTime={msg.createdAt}>
                        {new Date(msg.createdAt).toLocaleString()}
                      </time>
                    </div>

                    <p className="inbox-message">{msg.message}</p>

                    <div className="inbox-actions">
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(
                          `Re: ${msg.subject || "Portfolio Inquiry"}`
                        )}`}
                        className="btn btn-primary"
                      >
                        <Mail size={15} aria-hidden="true" />
                        <span>Reply by Email</span>
                      </a>

                      {msg.status !== "read" ? (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => handleMessageStatus(msg._id, "read")}
                        >
                          <CheckCheck size={15} aria-hidden="true" />
                          <span>Mark Read</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() => handleMessageStatus(msg._id, "unread")}
                        >
                          <span>Mark Unread</span>
                        </button>
                      )}

                      {msg.status !== "archived" && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() => handleMessageStatus(msg._id, "archived")}
                        >
                          <span>Archive</span>
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => handleDeleteMessage(msg._id)}
                        aria-label={`Delete message from ${msg.name}`}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : (
          <section className="admin-section">
            <div className="admin-publish-bar">
              <div>
                <h2>Edit &amp; Publish Live</h2>
                <p>
                  Changes save directly to MongoDB and update the live site immediately without downtime.
                </p>
              </div>
              <div className="header-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={handleResetDefaults}
                  disabled={savingConfig}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePublish}
                  disabled={savingConfig}
                >
                  {savingConfig ? <RefreshCw size={15} aria-hidden="true" /> : <Save size={15} aria-hidden="true" />}
                  <span>{savingConfig ? "Publishing..." : "Save & Publish Live"}</span>
                </button>
              </div>
            </div>

            {saveFeedback.text && (
              <div
                role={saveFeedback.type === "error" ? "alert" : "status"}
                className={`form-feedback is-${saveFeedback.type === "info" ? "success" : saveFeedback.type}`}
              >
                {saveFeedback.text}
              </div>
            )}

            <div className="admin-editor-grid">
              <div className="track-panel">
                <h3 className="track-panel-title">Profile Details</h3>
                <div className="profile-editor-fields">
                  <div className="admin-avatar-row">
                    <img
                      src={draftProfile.avatarUrl || "/api/avatar"}
                      alt={draftProfile.name || "Profile preview"}
                      className="admin-avatar-preview"
                      width={72}
                      height={72}
                    />
                    <div className="admin-avatar-controls">
                      <div className="admin-avatar-actions">
                        <label className="btn btn-secondary admin-file-btn">
                          <ImagePlus size={15} aria-hidden="true" />
                          <span>{uploadingAvatar ? "Uploading Photo..." : "Change Profile Image"}</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            disabled={uploadingAvatar}
                            onChange={handleAvatarFileChange}
                          />
                        </label>
                      </div>
                      <div className="field-group">
                        <label htmlFor="adm-avatar-url">Or Image URL</label>
                        <input
                          id="adm-avatar-url"
                          type="text"
                          placeholder="/api/avatar or https://..."
                          value={draftProfile.avatarUrl || ""}
                          onChange={(e) =>
                            setDraftProfile((p) => ({ ...p, avatarUrl: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="adm-name">Name</label>
                      <input
                        id="adm-name"
                        type="text"
                        value={draftProfile.name}
                        onChange={(e) => setDraftProfile((p) => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="adm-handle">Handle</label>
                      <input
                        id="adm-handle"
                        type="text"
                        value={draftProfile.handle}
                        onChange={(e) => setDraftProfile((p) => ({ ...p, handle: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="adm-role">Role</label>
                    <input
                      id="adm-role"
                      type="text"
                      value={draftProfile.role}
                      onChange={(e) => setDraftProfile((p) => ({ ...p, role: e.target.value }))}
                    />
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="adm-location">Location</label>
                      <input
                        id="adm-location"
                        type="text"
                        value={draftProfile.location}
                        onChange={(e) => setDraftProfile((p) => ({ ...p, location: e.target.value }))}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="adm-institution">Institution</label>
                      <input
                        id="adm-institution"
                        type="text"
                        value={draftProfile.institution}
                        onChange={(e) =>
                          setDraftProfile((p) => ({ ...p, institution: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="adm-email">Email</label>
                      <input
                        id="adm-email"
                        type="email"
                        value={draftProfile.email || ""}
                        onChange={(e) => setDraftProfile((p) => ({ ...p, email: e.target.value }))}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="adm-linkedin">LinkedIn URL</label>
                      <input
                        id="adm-linkedin"
                        type="url"
                        value={draftProfile.linkedinUrl || ""}
                        onChange={(e) =>
                          setDraftProfile((p) => ({ ...p, linkedinUrl: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="adm-tagline">Tagline</label>
                    <textarea
                      id="adm-tagline"
                      rows={3}
                      value={draftProfile.tagline}
                      onChange={(e) => setDraftProfile((p) => ({ ...p, tagline: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              <div className="track-panel">
                <h3 className="track-panel-title">Theme &amp; 3D Layout</h3>

                <div className="customizer-group">
                  <span className="customizer-label">Theme Mode</span>
                  <div className="segmented-row">
                    {["dark", "light"].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        className="seg-btn"
                        aria-pressed={draftSettings.theme === mode}
                        onClick={() => setDraftSettings((s) => ({ ...s, theme: mode }))}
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
                        aria-pressed={draftSettings.accentId === preset.id}
                        onClick={() => setDraftSettings((s) => ({ ...s, accentId: preset.id }))}
                      >
                        <span className="swatch-dot" style={{ background: preset.accent }} />
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="customizer-group">
                  <span className="customizer-label">3D Profile Position</span>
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
                        aria-pressed={draftSettings.profilePosition === pos.id}
                        onClick={() => setDraftSettings((s) => ({ ...s, profilePosition: pos.id }))}
                      >
                        {pos.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="customizer-group">
                  <span className="customizer-label">3D &amp; Scroll Animation</span>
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
                        aria-pressed={draftSettings.motionLevel === lvl.id}
                        onClick={() => setDraftSettings((s) => ({ ...s, motionLevel: lvl.id }))}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="customizer-group">
                  <span className="customizer-label">Card Surface</span>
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
                        aria-pressed={draftSettings.cardStyle === surf.id}
                        onClick={() => setDraftSettings((s) => ({ ...s, cardStyle: surf.id }))}
                      >
                        {surf.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="toggle-list">
                  <label className="toggle-row" htmlFor="adm-prog">
                    <span>Scroll Progress Bar</span>
                    <input
                      id="adm-prog"
                      type="checkbox"
                      checked={draftSettings.showScrollProgress}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, showScrollProgress: e.target.checked }))
                      }
                    />
                  </label>
                  <label className="toggle-row" htmlFor="adm-skills">
                    <span>Capabilities Matrix</span>
                    <input
                      id="adm-skills"
                      type="checkbox"
                      checked={draftSettings.showSkills}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, showSkills: e.target.checked }))
                      }
                    />
                  </label>
                  <label className="toggle-row" htmlFor="adm-tracks">
                    <span>Engineering &amp; Beyond Tracks</span>
                    <input
                      id="adm-tracks"
                      type="checkbox"
                      checked={draftSettings.showTracks}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, showTracks: e.target.checked }))
                      }
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="track-panel" style={{ marginBlockStart: "1.25rem" }}>
              <div className="track-panel-head">
                <div>
                  <h3 className="track-panel-title">Portfolio Projects &amp; Items ({draftItems.length})</h3>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowNewItemForm((v) => !v)}
                >
                  <Plus size={16} aria-hidden="true" />
                  <span>{showNewItemForm ? "Cancel" : "Add Portfolio Item"}</span>
                </button>
              </div>

              {showNewItemForm && (
                <form onSubmit={handleAddItem} className="admin-new-item-form">
                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="new-title">Title *</label>
                      <input
                        id="new-title"
                        type="text"
                        required
                        value={newItem.title}
                        onChange={(e) => setNewItem((n) => ({ ...n, title: e.target.value }))}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="new-cat">Category</label>
                      <select
                        id="new-cat"
                        value={newItem.category}
                        onChange={(e) => setNewItem((n) => ({ ...n, category: e.target.value }))}
                      >
                        {FILTER_TABS.filter((t) => t.id !== "all").map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="new-status">Status / Platform Badge</label>
                      <input
                        id="new-status"
                        type="text"
                        placeholder="e.g. Live on Vercel"
                        value={newItem.status}
                        onChange={(e) => setNewItem((n) => ({ ...n, status: e.target.value }))}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="new-stack">Tech Stack (comma-separated)</label>
                      <input
                        id="new-stack"
                        type="text"
                        placeholder="React.js, Node.js, MongoDB"
                        value={newItem.stackText}
                        onChange={(e) => setNewItem((n) => ({ ...n, stackText: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="new-live">Live URL (optional)</label>
                      <input
                        id="new-live"
                        type="url"
                        value={newItem.liveUrl}
                        onChange={(e) => setNewItem((n) => ({ ...n, liveUrl: e.target.value }))}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="new-github">GitHub URL (optional)</label>
                      <input
                        id="new-github"
                        type="url"
                        value={newItem.githubUrl}
                        onChange={(e) => setNewItem((n) => ({ ...n, githubUrl: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="new-summary">Summary *</label>
                    <textarea
                      id="new-summary"
                      rows={2}
                      required
                      value={newItem.summary}
                      onChange={(e) => setNewItem((n) => ({ ...n, summary: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="new-highlights">Highlights (one per line)</label>
                    <textarea
                      id="new-highlights"
                      rows={2}
                      value={newItem.highlightsText}
                      onChange={(e) =>
                        setNewItem((n) => ({ ...n, highlightsText: e.target.value }))
                      }
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    <Check size={16} aria-hidden="true" />
                    <span>Add to Draft</span>
                  </button>
                </form>
              )}

              <div className="track-list">
                {draftItems.map((item) => (
                  <div key={item.id} className="track-row">
                    <div>
                      <div className="track-row-title">{item.title}</div>
                      <div className="track-row-meta">
                        {item.category} • {item.status || item.platform || item.track}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
