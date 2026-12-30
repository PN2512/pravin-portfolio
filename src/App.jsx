import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUp, Mail, Search, X } from "lucide-react";
import { AdminPanel } from "./components/AdminPanel";
import { ContactSection } from "./components/ContactSection";
import { ACCENT_PRESETS } from "./components/CustomizerPanel";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { ItemDetailDialog } from "./components/ItemDetailDialog";
import { Navbar } from "./components/Navbar";
import { PortfolioCard } from "./components/PortfolioCard";
import { SkillsAndTracks } from "./components/SkillsAndTracks";
import {
  ALL_PORTFOLIO_ITEMS,
  FILTER_TABS,
  PROFILE_INFO,
  SKILL_LABELS,
} from "./data/portfolioData";

const DEFAULT_SETTINGS = {
  theme: "dark",
  accentId: "amber",
  profilePosition: "right",
  motionLevel: "dynamic",
  cardStyle: "elevated",
  showScrollProgress: true,
  showSkills: true,
  showTracks: true,
};

function runWithViewTransition(updateFn) {
  if (typeof document !== "undefined" && typeof document.startViewTransition === "function") {
    document.startViewTransition(() => {
      flushSync(updateFn);
    });
  } else {
    updateFn();
  }
}

export function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [visitorThemeOverride, setVisitorThemeOverride] = useState(() => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem("portfolio-visitor-theme");
  });
  const [profile, setProfile] = useState(PROFILE_INFO);
  const [items, setItems] = useState(ALL_PORTFOLIO_ITEMS);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const [activeTab, setActiveTab] = useState("all");
  const [activeSkill, setActiveSkill] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const effectiveTheme = visitorThemeOverride || settings.theme;
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  const navigateTo = (targetPath) => {
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Smoothly follow pointer with ambient background light
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.style.setProperty("--cursor-x", "50vw");
      root.style.setProperty("--cursor-y", "25vh");
      return undefined;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      root.style.setProperty("--cursor-x", `${currentX.toFixed(1)}px`);
      root.style.setProperty("--cursor-y", `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Load live published config from MongoDB (falls back seamlessly to built-in defaults)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/portfolio");
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || !data?.config) return;

        if (data.config.profile) {
          const nextTagline =
            typeof data.config.profile.tagline === "string"
              ? data.config.profile.tagline.replace(
                  /,\s*interactive game level datasets/gi,
                  ", AI-assisted products"
                )
              : undefined;
          setProfile((prev) => ({
            ...prev,
            ...data.config.profile,
            ...(nextTagline ? { tagline: nextTagline } : {}),
            avatarUrl: data.config.profile.avatarUrl || PROFILE_INFO.avatarUrl,
          }));
        }
        if (data.config.settings) {
          setSettings((prev) => ({ ...prev, ...data.config.settings }));
        }
        if (Array.isArray(data.config.items) && data.config.items.length > 0) {
          const filteredItems = data.config.items.filter(
            (item) => item.id !== "custom-game-levels" && item.category !== "game-logic"
          );
          if (filteredItems.length > 0) {
            setItems(filteredItems);
          }
        }
      } catch {
        // Keep built-in defaults so the site never stops working
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", effectiveTheme);
    root.setAttribute("data-motion", settings.motionLevel);
    root.setAttribute("data-card-style", settings.cardStyle);

    const preset = ACCENT_PRESETS.find((p) => p.id === settings.accentId) || ACCENT_PRESETS[0];
    root.style.setProperty("--accent", preset.accent);
    root.style.setProperty("--accent-strong", preset.strong);
    root.style.setProperty("--accent-soft", `color-mix(in srgb, ${preset.accent} 16%, transparent)`);
    root.style.setProperty("--teal", preset.teal);
    root.style.setProperty("--teal-soft", `color-mix(in srgb, ${preset.teal} 14%, transparent)`);
  }, [effectiveTheme, settings]);

  // Show floating 3D mini profile dock when visitor scrolls down past hero
  useEffect(() => {
    if (isAdminRoute) return undefined;
    const heroEl = document.getElementById("top");
    if (!heroEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolledPastHero(!entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [isAdminRoute]);

  // Progressive fallback for browsers without native CSS scroll-driven animations
  useEffect(() => {
    if (isAdminRoute) return undefined;
    if (settings.motionLevel === "off") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const supportsViewTimeline = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    let io;

    if (!supportsViewTimeline) {
      const elements = document.querySelectorAll(".reveal-3d");
      elements.forEach((el) => el.classList.add("is-fallback-hidden"));
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-fallback-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 }
      );
      elements.forEach((el) => io.observe(el));
    }

    const supportsScrollTimeline = CSS.supports("animation-timeline", "scroll()");
    const onScrollProgress = () => {
      const bar = document.querySelector(".scroll-progress-bar");
      if (!bar) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    if (!supportsScrollTimeline && settings.showScrollProgress) {
      window.addEventListener("scroll", onScrollProgress, { passive: true });
      onScrollProgress();
    }

    return () => {
      if (io) io.disconnect();
      window.removeEventListener("scroll", onScrollProgress);
    };
  }, [isAdminRoute, settings.motionLevel, settings.showScrollProgress, activeTab, activeSkill, searchQuery, items]);

  const tabCounts = useMemo(() => {
    const counts = { all: items.length };
    for (const tab of FILTER_TABS) {
      if (tab.id !== "all") {
        counts[tab.id] = items.filter((item) => item.category === tab.id).length;
      }
    }
    return counts;
  }, [items]);

  const availableSkills = useMemo(() => {
    const set = new Set();
    for (const item of items) {
      for (const tag of item.skillTags || []) {
        set.add(tag);
      }
    }
    return Array.from(set);
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeTab !== "all" && item.category !== activeTab) return false;
      if (activeSkill && !(item.skillTags || []).includes(activeSkill)) return false;
      if (!query) return true;

      const haystack = [
        item.title,
        item.summary,
        item.status,
        item.platform,
        item.handle,
        ...(item.highlights || []),
        ...(item.stack || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [items, activeTab, activeSkill, searchQuery]);

  const hasActiveFilters = activeTab !== "all" || activeSkill !== "" || searchQuery.trim() !== "";

  const handleToggleVisitorTheme = () => {
    const next = effectiveTheme === "dark" ? "light" : "dark";
    setVisitorThemeOverride(next);
    window.localStorage.setItem("portfolio-visitor-theme", next);
  };

  const handlePublishedConfig = (published) => {
    if (!published) {
      setProfile(PROFILE_INFO);
      setSettings(DEFAULT_SETTINGS);
      setItems(ALL_PORTFOLIO_ITEMS);
      return;
    }
    if (published.profile) {
      setProfile((prev) => ({
        ...prev,
        ...published.profile,
        avatarUrl: published.profile.avatarUrl || prev.avatarUrl || PROFILE_INFO.avatarUrl,
      }));
    }
    if (published.settings) {
      setSettings(published.settings);
      setVisitorThemeOverride(null);
      window.localStorage.removeItem("portfolio-visitor-theme");
    }
    if (Array.isArray(published.items)) {
      setItems(published.items);
    }
  };

  const handleSelectTab = (tabId) => {
    runWithViewTransition(() => {
      setActiveTab(tabId);
    });
  };

  const handleToggleSkill = (skillTag) => {
    runWithViewTransition(() => {
      setActiveSkill((prev) => (prev === skillTag ? "" : skillTag));
    });
  };

  const handleJumpToFilter = (tabId) => {
    runWithViewTransition(() => {
      setActiveTab(tabId);
      setActiveSkill("");
    });
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFilterBySkillFromSection = (skillTag) => {
    runWithViewTransition(() => {
      setActiveTab("all");
      setActiveSkill(skillTag);
    });
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResetFilters = () => {
    runWithViewTransition(() => {
      setActiveTab("all");
      setActiveSkill("");
      setSearchQuery("");
    });
  };

  if (isAdminRoute) {
    return (
      <AdminPanel
        profile={profile}
        settings={settings}
        items={items}
        onPublishedConfig={handlePublishedConfig}
        onBackToPortfolio={() => navigateTo("/")}
      />
    );
  }

  return (
    <>
      {settings.showScrollProgress && <div className="scroll-progress-bar" aria-hidden="true" />}

      <Navbar
        profile={profile}
        theme={effectiveTheme}
        onToggleTheme={handleToggleVisitorTheme}
        onOpenAdmin={() => navigateTo("/admin")}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero
          profile={profile}
          items={items}
          profilePosition={settings.profilePosition}
          motionLevel={settings.motionLevel}
          onQuickFilter={handleJumpToFilter}
        />

        <section id="portfolio" className="section">
          <div className="container">
            <div className="section-header reveal-3d">
              <div>
                <p className="section-kicker">Selected Work &amp; Activities</p>
                <h2 className="section-title">Portfolio Explorer</h2>
              </div>
              <p className="section-subtitle">
                Browse {profile.name}&apos;s engineering projects, content channels, and campus milestones.
              </p>
            </div>

            <div className="controls-panel reveal-3d">
              <div className="controls-top">
                <div className="filter-tabs" role="group" aria-label="Filter portfolio categories">
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        className="filter-tab"
                        aria-pressed={isActive}
                        onClick={() => handleSelectTab(tab.id)}
                      >
                        <span>{tab.label}</span>
                        <span className="tab-count">{tabCounts[tab.id] ?? 0}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="search-box">
                  <label htmlFor="portfolio-search" className="visually-hidden">
                    Search projects, channels, and technologies
                  </label>
                  <Search size={16} className="search-icon" aria-hidden="true" />
                  <input
                    id="portfolio-search"
                    type="search"
                    className="search-input"
                    placeholder="Search MERN, Vercel, Shorts..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="search-clear"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search query"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="controls-bottom">
                <div className="skill-filter-row" role="group" aria-label="Filter by skill tag">
                  <span className="skill-filter-label">Skill tag:</span>
                  {availableSkills.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="skill-pill-btn"
                      aria-pressed={activeSkill === tag}
                      onClick={() => handleToggleSkill(tag)}
                    >
                      {SKILL_LABELS[tag] || tag}
                    </button>
                  ))}
                </div>

                <div className="results-meta">
                  <span aria-live="polite">
                    Showing {filteredItems.length} of {items.length} items
                  </span>
                  {hasActiveFilters && (
                    <button type="button" className="reset-link" onClick={handleResetFilters}>
                      Reset filters
                    </button>
                  )}
                </div>
              </div>
            </div>

            {filteredItems.length > 0 ? (
              <div className="portfolio-grid">
                {filteredItems.map((item) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    motionLevel={settings.motionLevel}
                    onSelect={setSelectedItem}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No matching portfolio items</h3>
                <p>
                  No projects, channels, or activities matched your current category, skill tag, or search query.
                </p>
                <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <SkillsAndTracks
          items={items}
          showSkills={settings.showSkills}
          showTracks={settings.showTracks}
          onFilterBySkill={handleFilterBySkillFromSection}
          onSelectItem={setSelectedItem}
        />

        <ContactSection profile={profile} />
      </main>

      <Footer
        profile={profile}
        items={items}
        onOpenAdmin={() => navigateTo("/admin")}
      />

      {/* Scroll-triggered 3D Floating Mini Profile Dock */}
      <div className={`floating-profile-dock ${scrolledPastHero ? "is-visible" : ""}`}>
        {profile.avatarUrl && (
          <img
            src={profile.avatarUrl}
            alt=""
            className="dock-avatar"
            width={40}
            height={40}
            decoding="async"
          />
        )}
        <div className="dock-info">
          <div className="dock-name">{profile.name}</div>
          <div className="dock-handle">@{profile.handle} • MERN Dev</div>
        </div>
        <a href="#contact" className="dock-btn" aria-label="Jump to contact section">
          <Mail size={15} aria-hidden="true" />
        </a>
        <a href="#top" className="dock-btn" aria-label="Scroll back to top">
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>

      <ItemDetailDialog
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSelectSkill={handleFilterBySkillFromSection}
      />
    </>
  );
}

export default App;
