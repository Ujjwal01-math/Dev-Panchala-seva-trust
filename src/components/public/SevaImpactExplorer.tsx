"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, MapPin, Sparkles, X } from "lucide-react";
import { DynamicIcon } from "@/components/public/IconResolver";

interface PillarImpactTab {
  id: string;
  label: string;
  hindi: string;
  iconName: string;
  accent: string;
  tint: string;
  headlineCount: number;
  headlineSuffix: string;
  headlineCaption: string;
  summary: string;
  metrics: { label: string; value: number; suffix: string }[];
  regions: { name: string; count: number; detail: string; x: number; y: number }[];
}

const EXPLORER_TABS: PillarImpactTab[] = [
  {
    id: "overview",
    label: "Overview",
    hindi: "समग्र प्रभाव",
    iconName: "Users",
    accent: "#0D47A1",
    tint: "#EFF6FF",
    headlineCount: 25400,
    headlineSuffix: "+",
    headlineCaption: "LIVES EMPOWERED ACROSS JAMMU & KASHMIR",
    summary:
      "Combining education, ecological conservation, and community care across rural districts with transparent grassroots tracking.",
    metrics: [
      { label: "Total Beneficiaries", value: 25400, suffix: "+" },
      { label: "Partner Villages", value: 84, suffix: "" },
    ],
    regions: [
      { name: "Jammu Plains", count: 11200, detail: "School kits, youth mentorship & health camps", x: 34, y: 68 },
      { name: "Udhampur & Reasi", count: 6850, detail: "Evening learning centers & hillside plantations", x: 46, y: 54 },
      { name: "Kashmir Valley", count: 4950, detail: "Winter relief drives & educational scholarships", x: 38, y: 30 },
      { name: "Doda & Kishtwar", count: 2400, detail: "Watershed protection & mobile outreach", x: 64, y: 46 },
    ],
  },
  {
    id: "shiksha",
    label: "Shiksha",
    hindi: "शिक्षा",
    iconName: "BookOpen",
    accent: "#2563EB",
    tint: "#EFF6FF",
    headlineCount: 4200,
    headlineSuffix: "+",
    headlineCaption: "STUDENTS EQUIPPED WITH LEARNING KITS & CENTERS",
    summary:
      "Evening learning hubs, solar study lamps, school bags, and scholarship mentorship helping first-generation learners stay in school.",
    metrics: [
      { label: "Students Supported", value: 4200, suffix: "+" },
      { label: "Learning Centers", value: 28, suffix: "" },
    ],
    regions: [
      { name: "Jammu Plains", count: 1850, detail: "12 learning centers & digital literacy labs", x: 34, y: 68 },
      { name: "Udhampur & Reasi", count: 1120, detail: "8 rural school adoption programs", x: 46, y: 54 },
      { name: "Kashmir Valley", count: 780, detail: "Winter tuition & scholarship cohorts", x: 38, y: 30 },
      { name: "Doda & Kishtwar", count: 450, detail: "Solar study lamps & textbook kits", x: 64, y: 46 },
    ],
  },
  {
    id: "paryavaran",
    label: "Paryavaran",
    hindi: "पर्यावरण",
    iconName: "Trees",
    accent: "#15803D",
    tint: "#ECFDF5",
    headlineCount: 18500,
    headlineSuffix: "+",
    headlineCaption: "NATIVE HIMALAYAN SAPLINGS PLANTED & NURTURED",
    summary:
      "Community-led afforestation, local spring restoration, and plastic-free village drives across fragile mountain slopes.",
    metrics: [
      { label: "Saplings Planted", value: 18500, suffix: "+" },
      { label: "Clean Water Springs", value: 36, suffix: "" },
    ],
    regions: [
      { name: "Jammu Plains", count: 5200, detail: "Urban green belts & school eco-clubs", x: 34, y: 68 },
      { name: "Udhampur & Reasi", count: 6100, detail: "Deodar & fruit sapling hillside drives", x: 46, y: 54 },
      { name: "Kashmir Valley", count: 4100, detail: "Wetland cleanups & zero-plastic campaigns", x: 38, y: 30 },
      { name: "Doda & Kishtwar", count: 3100, detail: "High-altitude pine & watershed conservation", x: 64, y: 46 },
    ],
  },
  {
    id: "samajik",
    label: "Samajik",
    hindi: "सामाजिक गतिविधियाँ",
    iconName: "HeartHandshake",
    accent: "#EA580C",
    tint: "#FFF7ED",
    headlineCount: 140,
    headlineSuffix: "+",
    headlineCaption: "HEALTH CAMPS, RELIEF DRIVES & WOMEN WORKSHOPS",
    summary:
      "Medical checkups, blood donation drives, winter blankets, nutrition kits, and livelihood skill training for families.",
    metrics: [
      { label: "Outreach Camps", value: 140, suffix: "+" },
      { label: "Active Volunteers", value: 620, suffix: "+" },
    ],
    regions: [
      { name: "Jammu Plains", count: 58, detail: "Monthly health checkups & blood donation camps", x: 34, y: 68 },
      { name: "Udhampur & Reasi", count: 36, detail: "Women self-help tailoring & craft training", x: 46, y: 54 },
      { name: "Kashmir Valley", count: 29, detail: "Winter warm-kit & nutrition distribution", x: 38, y: 30 },
      { name: "Doda & Kishtwar", count: 17, detail: "Remote village medical aid camps", x: 64, y: 46 },
    ],
  },
];

function useAnimatedCount(target: number, durationMs = 550) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const startVal = currentRef.current;
    const diff = target - startVal;
    if (diff === 0) return;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(startVal + diff * eased);
      currentRef.current = val;
      setDisplay(val);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return display;
}

export function SevaImpactExplorer() {
  const [activeTabId, setActiveTabId] = useState<string>("overview");
  const [selectedRegion, setSelectedRegion] = useState<string>("All Regions");
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [showAboutData, setShowAboutData] = useState(false);

  const activeTab = EXPLORER_TABS.find((t) => t.id === activeTabId) ?? EXPLORER_TABS[0];
  const focusedRegion = activeTab.regions.find((r) => r.name === selectedRegion) ?? null;

  const targetCount = focusedRegion ? focusedRegion.count : activeTab.headlineCount;
  const animatedCount = useAnimatedCount(targetCount);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest"
            style={{ color: activeTab.accent }}
          >
            <Sparkles className="w-3.5 h-3.5" /> Interactive Impact Explorer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Where & How We Work
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Switch pillars or click a region bubble below to inspect live impact metrics across Jammu & Kashmir.
        </p>
      </div>

      {/* Top Category Pill Bar (Inspired by Seva.org Where We Work .TopNav) */}
      <div className="flex flex-wrap gap-2.5 mb-5">
        {EXPLORER_TABS.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTabId(tab.id);
                setSelectedRegion("All Regions");
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 border ${
                isActive
                  ? "text-white border-transparent shadow-md scale-[1.02]"
                  : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
              }`}
              style={isActive ? { backgroundColor: tab.accent } : undefined}
            >
              <DynamicIcon name={tab.iconName} className="w-4 h-4" />
              <span>{tab.label}</span>
              <span className={`hidden sm:inline text-xs ${isActive ? "text-white/85" : "text-slate-500"}`}>
                ({tab.hindi})
              </span>
            </button>
          );
        })}
      </div>

      {/* 70/30 Split Interactive Frame */}
      <div
        className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200 shadow-xl transition-colors duration-300"
        style={{ backgroundColor: activeTab.tint }}
      >
        {/* Left Interactive Regional Canvas */}
        <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[430px] p-6 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-white/70 to-slate-100/80">
          {/* Floating Headline KPI Counter */}
          <div className="relative z-10 text-center max-w-xl mx-auto animate-fade-up">
            <p
              className="text-4xl sm:text-5xl font-black tracking-tight tabular-nums"
              style={{ color: activeTab.accent }}
            >
              {animatedCount.toLocaleString()}
              {activeTab.headlineSuffix}
            </p>
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-700 mt-1">
              {focusedRegion
                ? `${focusedRegion.name.toUpperCase()} • ${activeTab.label.toUpperCase()}`
                : activeTab.headlineCaption}
            </p>
          </div>

          {/* Interactive SVG + HTML Bubble Map */}
          <div className="relative flex-1 my-4 rounded-2xl border border-slate-200/80 bg-white/80 overflow-hidden">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            >
              <path
                d="M15,25 Q35,10 60,20 T88,45 Q80,75 55,82 T18,65 Z"
                fill={activeTab.accent}
              />
              <path d="M10,55 Q40,42 75,60" stroke={activeTab.accent} strokeWidth="0.6" fill="none" />
              <path d="M28,22 Q45,48 62,74" stroke={activeTab.accent} strokeWidth="0.6" fill="none" />
            </svg>

            {activeTab.regions.map((region) => {
              const isSelected = selectedRegion === region.name;
              const isHovered = hoveredRegion === region.name;
              const isDimmed = selectedRegion !== "All Regions" && !isSelected;
              const bubbleSize = isSelected ? 64 : 46;

              return (
                <div
                  key={region.name}
                  style={{ left: `${region.x}%`, top: `${region.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedRegion(isSelected ? "All Regions" : region.name)}
                    onMouseEnter={() => setHoveredRegion(region.name)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    style={{
                      width: bubbleSize,
                      height: bubbleSize,
                      backgroundColor: isDimmed ? "#94A3B8" : activeTab.accent,
                    }}
                    className={`rounded-full text-white font-extrabold text-[11px] shadow-lg flex items-center justify-center transition-all duration-500 border-2 border-white hover:scale-110 ${
                      isSelected ? "ring-4 ring-slate-900/15" : ""
                    }`}
                  >
                    {region.count.toLocaleString()}
                  </button>
                  <p className="mt-1 text-center text-[11px] font-bold text-slate-800 whitespace-nowrap bg-white/85 px-2 py-0.5 rounded-full shadow-sm">
                    {region.name}
                  </p>

                  {/* Clean HTML Floating Popover Tooltip (fixes Seva's SVG clipping bug) */}
                  {(isHovered || isSelected) && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded-xl bg-slate-900 text-white p-3 shadow-xl pointer-events-none z-20 animate-pop-in">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                        {region.name}
                      </p>
                      <p className="text-sm font-bold mt-0.5">{region.count.toLocaleString()} Impacted</p>
                      <p className="text-[11px] text-slate-300 mt-1 leading-snug">{region.detail}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Controls: Region Zoom Pills & About Data Overlay */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 bg-white/95 rounded-2xl p-1.5 border border-slate-200 shadow-sm">
              <span className="inline-flex items-center gap-1 px-2.5 text-[11px] font-extrabold uppercase text-slate-500">
                <MapPin className="w-3.5 h-3.5" /> Focus:
              </span>
              <button
                type="button"
                onClick={() => setSelectedRegion("All Regions")}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  selectedRegion === "All Regions"
                    ? "text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                style={selectedRegion === "All Regions" ? { backgroundColor: activeTab.accent } : undefined}
              >
                All Regions
              </button>
              {activeTab.regions.map((r) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setSelectedRegion(r.name)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                    selectedRegion === r.name
                      ? "text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  style={selectedRegion === r.name ? { backgroundColor: activeTab.accent } : undefined}
                >
                  {r.name.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Expandable ABOUT THE DATA Card (adapted from Seva.org) */}
            <div className="relative">
              {showAboutData ? (
                <div className="w-72 sm:w-80 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 text-xs text-slate-600 animate-pop-in">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-extrabold uppercase text-slate-900">About The Data</span>
                    <button
                      type="button"
                      onClick={() => setShowAboutData(false)}
                      className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="leading-relaxed">
                    Metrics reflect verified grassroots outreach logged by volunteers, schools, and community health coordinators across Jammu & Kashmir.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAboutData(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-extrabold uppercase text-slate-700 hover:bg-slate-50"
                >
                  <Info className="w-3.5 h-3.5" style={{ color: activeTab.accent }} />
                  About The Data
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Narrative & Metrics Sidebar */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: activeTab.accent }}>
                {activeTab.label} • {activeTab.hindi}
              </p>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                {focusedRegion ? focusedRegion.name : "Regional Impact Summary"}
              </h3>
            </div>

            <label className="block text-xs font-bold text-slate-500">
              Filter by District / Cluster
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-50 focus:outline-none"
              >
                <option value="All Regions">All J&K Regions</option>
                {activeTab.regions.map((r) => (
                  <option key={r.name} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>

            <p className="text-sm text-slate-600 leading-relaxed">
              {focusedRegion ? focusedRegion.detail : activeTab.summary}
            </p>

            <div className="space-y-2.5 pt-2">
              {activeTab.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between rounded-xl px-4 py-3 border border-slate-100"
                  style={{ backgroundColor: activeTab.tint }}
                >
                  <span className="text-xs font-bold text-slate-700">{m.label}</span>
                  <span className="text-base font-extrabold" style={{ color: activeTab.accent }}>
                    {m.value.toLocaleString()}
                    {m.suffix}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <Link
              href="/gallery"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition"
              style={{ backgroundColor: activeTab.accent }}
            >
              View Field Photos in Gallery <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/messages"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            >
              Volunteer in This Region
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
