import fs from "node:fs";
import path from "node:path";
import express from "express";
import {
  createSessionToken,
  isAdminAuthenticated,
  SESSION_COOKIE_NAME,
  verifyAdminPassword,
} from "./auth.js";
import { connectToDatabase } from "./db.js";
import { ContactMessage, MediaAsset, PortfolioConfig } from "./models.js";

const app = express();
app.use(express.json({ limit: "3mb" }));

function setSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${60 * 60 * 24 * 7}`,
  ];
  if (isProd) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function clearSessionCookie(res) {
  res.setHeader("Set-Cookie", `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

function requireAdmin(req, res, next) {
  if (!isAdminAuthenticated(req)) {
    return res.status(401).json({ error: "Admin authentication required." });
  }
  return next();
}

function getMongoUri() {
  return process.env.MONGODB_URI || process.env.MONGO_URI;
}

app.get("/api/health", async (_req, res) => {
  const dbConfigured = Boolean(getMongoUri());
  let dbConnected = false;
  if (dbConfigured) {
    try {
      const conn = await connectToDatabase();
      dbConnected = Boolean(conn && conn.connection.readyState === 1);
    } catch {
      dbConnected = false;
    }
  }
  res.json({
    ok: true,
    dbConfigured,
    dbConnected,
    adminConfigured: Boolean(process.env.ADMIN_PASSWORD),
  });
});

// Public portrait image endpoint (loaded from MongoDB MediaAsset, with local file & SVG fallback)
const FALLBACK_AVATAR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs><rect width="120" height="120" rx="28" fill="#11161f"/><circle cx="60" cy="60" r="52" fill="none" stroke="url(#g)" stroke-width="4"/><text x="60" y="71" text-anchor="middle" font-family="system-ui,sans-serif" font-size="38" font-weight="700" fill="#f8fafc">PN</text></svg>`;

app.get("/api/avatar", async (_req, res) => {
  res.setHeader("Cache-Control", "public, max-age=60, must-revalidate");

  if (getMongoUri()) {
    try {
      await connectToDatabase();
      const doc = await MediaAsset.findOne({ key: "avatar" }).lean();
      if (doc?.data) {
        const buffer = Buffer.from(doc.data, "base64");
        res.setHeader("Content-Type", doc.contentType || "image/jpeg");
        return res.send(buffer);
      }
    } catch (err) {
      console.error("Failed to fetch avatar from MongoDB:", err.message);
    }
  }

  const localPath = path.resolve(process.cwd(), "src/assets/pravin-profile.jpg");
  if (fs.existsSync(localPath)) {
    res.setHeader("Content-Type", "image/jpeg");
    return res.sendFile(localPath);
  }

  res.setHeader("Content-Type", "image/svg+xml");
  return res.send(FALLBACK_AVATAR_SVG);
});

app.put("/api/admin/avatar", requireAdmin, async (req, res) => {
  if (!getMongoUri()) {
    return res.status(503).json({ error: "MONGODB_URI is not configured on the server." });
  }
  const { contentType, data } = req.body || {};
  if (typeof data !== "string" || data.length < 100 || data.length > 2000000) {
    return res.status(400).json({ error: "Invalid image payload (must be a valid image under 1.5 MB)." });
  }
  const cleanType = /^image\/(jpeg|png|webp)$/.test(contentType) ? contentType : "image/jpeg";
  const avatarUrl = `/api/avatar?v=${Date.now()}`;

  try {
    await connectToDatabase();
    await MediaAsset.findOneAndUpdate(
      { key: "avatar" },
      { $set: { key: "avatar", contentType: cleanType, data } },
      { upsert: true, new: true }
    );
    await PortfolioConfig.findOneAndUpdate(
      { key: "main" },
      { $set: { "profile.avatarUrl": avatarUrl } }
    );
    return res.json({ ok: true, avatarUrl });
  } catch (err) {
    console.error("Failed to save avatar:", err.message);
    return res.status(500).json({ error: "Failed to save avatar." });
  }
});

// Public read-only portfolio config (never fails the frontend if DB is temporarily unreachable)
app.get("/api/portfolio", async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!getMongoUri()) {
    return res.json({ source: "defaults", config: null });
  }

  try {
    await connectToDatabase();
    const doc = await PortfolioConfig.findOne({ key: "main" }).lean();
    if (!doc) {
      return res.json({ source: "defaults", config: null });
    }
    return res.json({
      source: "database",
      config: {
        profile: doc.profile || null,
        settings: doc.settings || null,
        items: Array.isArray(doc.items) && doc.items.length > 0 ? doc.items : null,
        updatedAt: doc.updatedAt,
      },
    });
  } catch (err) {
    console.error("Failed to fetch portfolio config:", err.message);
    return res.json({ source: "fallback", config: null });
  }
});

// Public contact form submission
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, preferredChannel, contactHandle, message, website } = req.body || {};

  // Silent honeypot check for spam bots
  if (typeof website === "string" && website.trim() !== "") {
    return res.status(201).json({ ok: true, id: "accepted" });
  }

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (cleanName.length < 2 || cleanName.length > 120) {
    return res.status(400).json({ error: "Please enter your name (2-120 characters)." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  if (cleanMessage.length < 8 || cleanMessage.length > 2500) {
    return res.status(400).json({ error: "Please write a message between 8 and 2500 characters." });
  }

  if (!getMongoUri()) {
    return res.status(503).json({
      error: "Database is not connected yet. Please reach out directly via Email or Instagram.",
    });
  }

  try {
    await connectToDatabase();
    const created = await ContactMessage.create({
      name: cleanName,
      email: cleanEmail,
      subject: typeof subject === "string" ? subject.trim().slice(0, 160) : "",
      preferredChannel: ["email", "linkedin", "instagram", "project-inquiry", "other"].includes(
        preferredChannel
      )
        ? preferredChannel
        : "email",
      contactHandle: typeof contactHandle === "string" ? contactHandle.trim().slice(0, 120) : "",
      message: cleanMessage,
      status: "unread",
    });

    return res.status(201).json({
      ok: true,
      id: created._id,
      createdAt: created.createdAt,
    });
  } catch (err) {
    console.error("Contact submission error:", err.message);
    return res.status(500).json({ error: "Unable to save message right now. Please try again." });
  }
});

// Admin authentication
app.get("/api/admin/session", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    authenticated: isAdminAuthenticated(req),
    adminConfigured: Boolean(process.env.ADMIN_PASSWORD),
  });
});

app.post("/api/admin/login", (req, res) => {
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(503).json({
      error: "ADMIN_PASSWORD is not configured on the server yet.",
    });
  }

  const { password } = req.body || {};
  if (!verifyAdminPassword(password)) {
    return res.status(401).json({ error: "Invalid admin password." });
  }

  const token = createSessionToken();
  setSessionCookie(res, token);
  return res.json({ authenticated: true });
});

app.post("/api/admin/logout", (_req, res) => {
  clearSessionCookie(res);
  res.json({ authenticated: false });
});

// Admin inbox & notifications
app.get("/api/admin/messages", requireAdmin, async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!getMongoUri()) {
    return res.status(503).json({ error: "MONGODB_URI is not configured on the server." });
  }

  try {
    await connectToDatabase();
    const messages = await ContactMessage.find({}).sort({ createdAt: -1 }).limit(200).lean();
    const unreadCount = messages.filter((m) => m.status === "unread").length;
    return res.json({ messages, unreadCount });
  } catch (err) {
    console.error("Failed to fetch admin messages:", err.message);
    return res.status(500).json({ error: "Failed to load contact notifications." });
  }
});

app.patch("/api/admin/messages/:id", requireAdmin, async (req, res) => {
  const { status } = req.body || {};
  if (!["unread", "read", "archived"].includes(status)) {
    return res.status(400).json({ error: "Invalid message status." });
  }

  try {
    await connectToDatabase();
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();
    if (!updated) {
      return res.status(404).json({ error: "Message not found." });
    }
    return res.json({ message: updated });
  } catch (err) {
    console.error("Failed to update message:", err.message);
    return res.status(500).json({ error: "Failed to update message." });
  }
});

app.delete("/api/admin/messages/:id", requireAdmin, async (req, res) => {
  try {
    await connectToDatabase();
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ error: "Message not found." });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error("Failed to delete message:", err.message);
    return res.status(500).json({ error: "Failed to delete message." });
  }
});

// Admin live portfolio updater (writes directly to MongoDB without downtime)
app.put("/api/admin/portfolio", requireAdmin, async (req, res) => {
  if (!getMongoUri()) {
    return res.status(503).json({ error: "MONGODB_URI is not configured on the server." });
  }

  const { profile, settings, items } = req.body || {};
  const update = {};
  if (profile && typeof profile === "object") update.profile = profile;
  if (settings && typeof settings === "object") update.settings = settings;
  if (Array.isArray(items)) update.items = items;

  try {
    await connectToDatabase();
    const saved = await PortfolioConfig.findOneAndUpdate(
      { key: "main" },
      { $set: { key: "main", ...update } },
      { new: true, upsert: true }
    ).lean();

    return res.json({
      ok: true,
      config: {
        profile: saved.profile || null,
        settings: saved.settings || null,
        items: Array.isArray(saved.items) && saved.items.length > 0 ? saved.items : null,
        updatedAt: saved.updatedAt,
      },
    });
  } catch (err) {
    console.error("Failed to save portfolio config:", err.message);
    return res.status(500).json({ error: "Failed to publish portfolio updates." });
  }
});

app.post("/api/admin/portfolio/reset", requireAdmin, async (_req, res) => {
  if (!getMongoUri()) {
    return res.status(503).json({ error: "MONGODB_URI is not configured on the server." });
  }

  try {
    await connectToDatabase();
    await PortfolioConfig.deleteOne({ key: "main" });
    return res.json({ ok: true });
  } catch (err) {
    console.error("Failed to reset portfolio config:", err.message);
    return res.status(500).json({ error: "Failed to reset portfolio config." });
  }
});

export default app;
