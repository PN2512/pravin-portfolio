export const PROFILE_INFO = {
  name: "Pravin Nagre",
  handle: "PN2512",
  role: "MCA Student & Full-Stack MERN Developer",
  location: "Pune, Maharashtra, India",
  institution: "VSS College, Jalna (Dr. BAMU)",
  tagline:
    "Building full-stack MERN web apps, AI-assisted products, and visual storytelling workflows.",
  githubUrl: "https://github.com/PN2512",
  email: "pravinnagre8007@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/pravin-nagre/",
  avatarUrl: "/api/avatar",
};

export const SOCIAL_LINKS = [
  {
    id: "social-linkedin",
    platform: "LinkedIn",
    handle: "pravin-nagre",
    url: "https://www.linkedin.com/in/pravin-nagre/",
    kind: "linkedin",
  },
  {
    id: "social-email",
    platform: "Email",
    handle: "pravinnagre8007@gmail.com",
    url: "mailto:pravinnagre8007@gmail.com",
    kind: "email",
  },
  {
    id: "social-instagram-personal",
    platform: "Instagram",
    handle: "@mr_pravin_2512",
    url: "https://www.instagram.com/mr_pravin_2512?fqnt=MWp0azh3Yzh3b2VyNQ==",
    kind: "instagram",
  },
  {
    id: "social-github",
    platform: "GitHub",
    handle: "@PN2512",
    url: "https://github.com/PN2512",
    kind: "github",
  },
  {
    id: "social-instagram-photo",
    platform: "Photo IG",
    handle: "@_nature_in_frames",
    url: "https://www.instagram.com/_nature_in_frames?evlk=bGFod2xqdTc0azNy",
    kind: "instagram",
  },
  {
    id: "social-youtube-sanatan",
    platform: "YouTube",
    handle: "@sanatannaaddhara",
    url: "https://youtube.com/@sanatannaaddhara",
    kind: "youtube",
  },
  {
    id: "social-youtube-looptrend",
    platform: "YouTube",
    handle: "@looptrend-yt",
    url: "https://youtube.com/@looptrend-yt?si=xoohj0viRuzqbkgX",
    kind: "youtube",
  },
];

export const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "web-ai", label: "Web & AI Apps" },
  { id: "content", label: "Content Channels" },
  { id: "campus-sports", label: "Campus & Sports" },
];

export const ENGINEERING_PROJECTS = [
  {
    id: "do-it",
    title: "Do.it – Real-Time Private Task Manager",
    category: "web-ai",
    track: "engineering",
    featured: true,
    status: "Live on Vercel",
    summary:
      "Full-stack MERN & installable PWA task manager with Gmail-verified Google OAuth, strict per-user task isolation, multi-tab real-time sync, schedule timeline, and customizable Web Audio notification tones.",
    highlights: [
      "Gmail-verified Google OAuth + JWT authentication with strict per-user MongoDB isolation",
      "Real-time background & multi-tab sync with navigation views (Tasks, Schedule, Overview, Settings)",
      "Customizable reminder tones (Chime, Bell, Pulse, Marimba, Digital) & browser push alerts",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Google OAuth", "PWA", "Vercel"],
    skillTags: ["mern", "react-vite", "node", "mongodb", "ui-proto"],
    links: {
      live: "https://do-it-app-theta.vercel.app",
      github: "https://github.com/PN2512/Do.it",
    },
    metrics: {
      primaryLabel: "Deployment",
      primaryValue: "Vercel Live",
    },
  },
  {
    id: "palan-2",
    title: "Palan – Pet Care Companion",
    category: "web-ai",
    track: "engineering",
    featured: true,
    status: "Live on Vercel",
    summary:
      "Full-stack MERN & installable PWA pet care application with Google OAuth & JWT authentication, persistent feeding schedules, husbandry tasks, live notification alarms, and Camera/Gallery pet photo uploads.",
    highlights: [
      "Google OAuth & JWT sign-in with persistent user profile and MongoDB data sync",
      "Real-time Notification Center & browser reminder alarms for feeding and husbandry tasks",
      "Installable PWA with Camera & Gallery pet photo capture and responsive glassmorphic UI",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "PWA", "Google OAuth", "Vercel"],
    skillTags: ["mern", "react-vite", "node", "mongodb", "ui-proto"],
    links: {
      live: "https://palan-pet-care-app-blush.vercel.app",
      github: "https://github.com/PN2512/Palan",
    },
    metrics: {
      primaryLabel: "Deployment",
      primaryValue: "Vercel Live",
    },
  },
  {
    id: "vcart-ecommerce",
    title: "VCart – AI-Powered MERN E-Commerce",
    category: "web-ai",
    track: "engineering",
    featured: true,
    status: "Live on Vercel",
    summary:
      "Full-stack MERN e-commerce platform with voice-assisted navigation, Cloudinary product media, JWT cookie authentication, quick-view modals, slide-over cart drawer, wishlist, and order tracking.",
    highlights: [
      "Voice-command navigation, live search, category/size filters, and responsive product grid",
      "Secure JWT & Google Sign-In authentication with cart persistence and order checkout",
      "Deployed on Vercel with MongoDB Atlas and Cloudinary image delivery",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Cloudinary", "Vercel"],
    skillTags: ["mern", "react-vite", "node", "mongodb", "ai-workflows"],
    links: {
      live: "https://vcart-ecommerce-app.vercel.app",
      github: "https://github.com/PN2512/vcart-ecommerce-mern",
    },
    metrics: {
      primaryLabel: "Deployment",
      primaryValue: "Vercel Live",
    },
  },
  {
    id: "do-it",
    title: "Do.it – Smart Task Tracker & PWA",
    category: "web-ai",
    track: "engineering",
    featured: true,
    status: "PWA Ready",
    summary:
      "Full-stack MERN to-do application & installable PWA with due-date/time browser notifications, inline task editing, status tracking, search, and filter tabs.",
    highlights: [
      "Installable PWA with in-app Download App prompt, service worker caching, and offline shell",
      "Due-date & time reminder alerts using Browser Notifications API and quick-set presets",
      "Full CRUD task management with status tracking, search, overdue badges, and Express/MongoDB backend",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "PWA", "Notifications API", "Render"],
    skillTags: ["mern", "react-vite", "node", "mongodb", "ui-proto"],
    links: {
      live: "",
      github: "https://github.com/PN2512/Do.it",
    },
    metrics: {
      primaryLabel: "App Type",
      primaryValue: "MERN + PWA",
    },
  },
  {
    id: "voice-ecommerce-stylenest",
    title: "Voice-Navigation E-Commerce & StyleNest",
    category: "web-ai",
    track: "engineering",
    featured: true,
    status: "Completed",
    summary:
      "Clothing storefront and AI-integrated shopping experience supporting hands-free voice-command page navigation alongside responsive product layouts.",
    highlights: [
      "Voice-command page routing (such as opening collection views by voice)",
      "StyleNest storefront built with HTML, CSS, and Bootstrap",
      "Full-stack MERN integration for store workflows and data persistence",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "HTML/CSS", "Bootstrap"],
    skillTags: ["mern", "react-vite", "node", "mongodb", "ai-workflows"],
    links: {
      live: "",
      github: "https://github.com/PN2512/StyleNest",
    },
    metrics: {
      primaryLabel: "Core Feature",
      primaryValue: "Voice Routing",
    },
  },
];

export const CONTENT_CHANNELS = [
  {
    id: "chan-sanatannaaddhara",
    title: "Sanatan Naaddhara (@sanatannaaddhara)",
    category: "content",
    track: "activities",
    platform: "YouTube Shorts",
    handle: "@sanatannaaddhara",
    summary:
      "Short-form visual and audio storytelling channel exploring spiritual resonance, cultural themes, and AI-assisted video workflows.",
    highlights: [
      "Shot-by-shot visual concepts and short-form editing scripts",
      "Paired visuals, pacing, and captions for high retention",
    ],
    stack: ["AI Workflows", "YouTube Shorts", "Visual Storytelling"],
    skillTags: ["ai-workflows", "ui-proto"],
    links: {
      live: "https://youtube.com/@sanatannaaddhara",
      github: "",
    },
    metrics: {
      primaryLabel: "Format",
      primaryValue: "Shorts",
    },
  },
  {
    id: "chan-looptrend",
    title: "loop trend",
    category: "content",
    track: "activities",
    platform: "YouTube Shorts",
    handle: "loop trend",
    summary:
      "YouTube Shorts channel focused on trending entertainment loops, snappy pacing, and visual hooks.",
    highlights: [
      "Loop-friendly edits tailored for short-form feeds",
      "Rapid iteration on hooks, timing, and visual trends",
    ],
    stack: ["AI Workflows", "Short-Form Editing", "Trend Curation"],
    skillTags: ["ai-workflows"],
    links: {
      live: "https://youtube.com/@looptrend-yt?si=xoohj0viRuzqbkgX",
      github: "",
    },
    metrics: {
      primaryLabel: "Format",
      primaryValue: "Loop Shorts",
    },
  },
  {
    id: "chan-nature-in-frames",
    title: "@_nature_in_frames",
    category: "content",
    track: "activities",
    platform: "Instagram Photography",
    handle: "@_nature_in_frames",
    summary:
      "Curated photography showcase highlighting natural scenes, framing, color balance, and visual storytelling.",
    highlights: [
      "Composition-driven nature and outdoor photography",
      "Visual color and framing refinement across posts",
    ],
    stack: ["Photography", "Color & Framing", "UI Prototyping"],
    skillTags: ["ui-proto"],
    links: {
      live: "https://www.instagram.com/_nature_in_frames?evlk=bGFod2xqdTc0azNy",
      github: "",
    },
    metrics: {
      primaryLabel: "Medium",
      primaryValue: "Photography",
    },
  },
];

export const CAMPUS_AND_SPORTS_ACTIVITIES = [
  {
    id: "volleyball-3x-champion",
    title: "3x College Volleyball Tournament Winner",
    category: "campus-sports",
    track: "activities",
    summary:
      "Won three college-level volleyball tournaments, bringing competitive court discipline, quick decision-making, and team coordination.",
    highlights: [
      "3 tournament championship wins at the college level",
      "High-pressure teamwork and consistent match execution",
    ],
    stack: ["Competitive Athletics", "Team Leadership"],
    skillTags: [],
    links: {
      live: "",
      github: "",
    },
    metrics: {
      primaryLabel: "Titles",
      primaryValue: "3x Winner",
    },
  },
  {
    id: "mca-vss-college",
    title: "MCA – VSS College, Jalna (Dr. BAMU)",
    category: "campus-sports",
    track: "activities",
    summary:
      "Pursuing first-year Master of Computer Applications at VSS College, Jalna, affiliated with Dr. Babasaheb Ambedkar Marathwada University.",
    highlights: [
      "Coursework across DBMS, Operating Systems, Discrete Mathematics, and Data Science Foundations",
      "Active project and UI prototyping work alongside academic study",
    ],
    stack: ["DBMS", "OS", "Data Science Math", "Full-Stack Dev"],
    skillTags: ["mern", "react-vite", "node", "mongodb"],
    links: {
      live: "",
      github: "",
    },
    metrics: {
      primaryLabel: "Program",
      primaryValue: "MCA (Year 1)",
    },
  },
];

export const ALL_PORTFOLIO_ITEMS = [
  ...ENGINEERING_PROJECTS,
  ...CONTENT_CHANNELS,
  ...CAMPUS_AND_SPORTS_ACTIVITIES,
];

export const SKILL_LABELS = {
  mern: "MERN Stack",
  "react-vite": "React & Vite",
  node: "Node.js & Express",
  mongodb: "MongoDB",
  "ui-proto": "UI Prototyping",
  "ai-workflows": "AI Workflows",
};
