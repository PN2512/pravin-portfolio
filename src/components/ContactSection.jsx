import { useState } from "react";
import { Check, Copy, Download, ExternalLink, Mail, MapPin, Send } from "lucide-react";
import { SocialLinks } from "./SocialLinks";

const INITIAL_FORM = {
  name: "",
  email: "",
  preferredChannel: "email",
  contactHandle: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection({ profile }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: "", text: "" });

  const handleCopyEmail = async () => {
    const value = profile.email || `@${profile.handle}`;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitState({ type: "", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your message right now.");
      }

      setForm(INITIAL_FORM);
      setSubmitState({
        type: "success",
        text: "Message sent! Pravin will see your notification in his dashboard.",
      });
    } catch (err) {
      setSubmitState({
        type: "error",
        text: err.message || "Could not send message. Please reach out via Email or LinkedIn.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-banner reveal-3d">
          <div className="contact-copy">
            <p className="section-kicker">Connect &amp; Collaborate</p>
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle">
              Send a message directly here, or hover any social icon below to connect via LinkedIn, Email, Instagram, GitHub, or YouTube.
            </p>

            <div className="contact-location">
              <MapPin size={16} aria-hidden="true" />
              <span>
                {profile.institution} • {profile.location}
              </span>
            </div>

            <div className="contact-quick-cards">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="contact-channel-chip">
                  <Mail size={16} aria-hidden="true" />
                  <div>
                    <span className="chip-kicker">Direct Email</span>
                    <strong>{profile.email}</strong>
                  </div>
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-chip"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <div>
                    <span className="chip-kicker">LinkedIn</span>
                    <strong>in/pravin-nagre</strong>
                  </div>
                </a>
              )}
            </div>

            <div style={{ marginBlockStart: "0.35rem" }}>
              <SocialLinks profile={profile} variant="contact" />
            </div>

            <div className="contact-actions-row">
              <a
                href="/Pravin-Nagre-Resume.pdf"
                download="Pravin-Nagre-Resume.pdf"
                className="btn btn-primary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download CV / Resume</span>
              </a>
              {profile.email && (
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  {copiedEmail ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Copy size={16} aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? "Copied Email" : `Copy Email (${profile.email})`}</span>
                </button>
              )}
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-head">
              <h3>Send a Direct Message</h3>
              <p>Saved directly to Pravin&apos;s inbox notifications</p>
            </div>

            {/* Honeypot anti-spam field */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
              />
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="contact-name">Your Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email">Your Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="contact-channel">Inquiry / Reply Channel</label>
                <select
                  id="contact-channel"
                  value={form.preferredChannel}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, preferredChannel: e.target.value }))
                  }
                >
                  <option value="email">Email</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="instagram">Instagram</option>
                  <option value="project-inquiry">Project / Hiring Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="contact-handle">Your Handle / Phone (optional)</label>
                <input
                  id="contact-handle"
                  type="text"
                  placeholder="@handle or phone"
                  value={form.contactHandle}
                  onChange={(e) => setForm((prev) => ({ ...prev, contactHandle: e.target.value }))}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Collaboration, Internship, MERN Project..."
                value={form.subject}
                onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              />
            </div>

            {submitState.text && (
              <div
                role={submitState.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`form-feedback is-${submitState.type}`}
              >
                {submitState.text}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={16} aria-hidden="true" />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
