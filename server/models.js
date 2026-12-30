import mongoose from "mongoose";

const PortfolioConfigSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    profile: {
      name: String,
      handle: String,
      role: String,
      location: String,
      institution: String,
      tagline: String,
      githubUrl: String,
      email: String,
      linkedinUrl: String,
      avatarUrl: String,
    },
    settings: {
      theme: String,
      accentId: String,
      profilePosition: String,
      motionLevel: String,
      cardStyle: String,
      showScrollProgress: Boolean,
      showSkills: Boolean,
      showTracks: Boolean,
    },
    items: {
      type: [mongoose.Schema.Types.Mixed],
      default: undefined,
    },
  },
  { timestamps: true }
);

const ContactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    subject: { type: String, trim: true, maxlength: 160, default: "" },
    preferredChannel: {
      type: String,
      enum: ["email", "linkedin", "instagram", "project-inquiry", "other"],
      default: "email",
    },
    contactHandle: { type: String, trim: true, maxlength: 120, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 2500 },
    status: {
      type: String,
      enum: ["unread", "read", "archived"],
      default: "unread",
      index: true,
    },
  },
  { timestamps: true }
);

const MediaAssetSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    contentType: { type: String, required: true, default: "image/jpeg" },
    data: { type: String, required: true },
  },
  { timestamps: true }
);

export const PortfolioConfig =
  mongoose.models.PortfolioConfig || mongoose.model("PortfolioConfig", PortfolioConfigSchema);

export const ContactMessage =
  mongoose.models.ContactMessage || mongoose.model("ContactMessage", ContactMessageSchema);

export const MediaAsset =
  mongoose.models.MediaAsset || mongoose.model("MediaAsset", MediaAssetSchema);
