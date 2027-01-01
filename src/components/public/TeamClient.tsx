"use client";

import { useState } from "react";
import { Users, X } from "lucide-react";
import type { PublicSettings } from "@/components/public/PublicHomeClient";
import type { TeamMemberItem, TeamPageData } from "@/lib/site-data";
import { SiteShell } from "@/components/public/SiteShell";

interface TeamClientProps {
  settings: PublicSettings;
  teamPage: TeamPageData;
}

export function TeamClient({ settings, teamPage }: TeamClientProps) {
  const groups = ["All", ...Array.from(new Set(teamPage.members.map((m) => m.group)))];
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [activeMember, setActiveMember] = useState<TeamMemberItem | null>(null);

  const filtered =
    selectedGroup === "All"
      ? teamPage.members
      : teamPage.members.filter((m) => m.group === selectedGroup);

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 text-white bg-slate-950 overflow-hidden">
        <img
          src={teamPage.heroImage}
          alt={teamPage.heroTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.5) 100%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto space-y-3 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Users className="w-3.5 h-3.5" /> People Behind the Mission
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{teamPage.heroTitle}</h1>
          <p className="text-slate-200 max-w-2xl text-base">{teamPage.heroSubtitle}</p>
        </div>
      </section>

      {/* Filter Tabs & Team Grid */}
      <section className="max-w-7xl mx-auto px-4 py-14 space-y-10">
        <div className="flex flex-wrap gap-2">
          {groups.map((grp) => {
            const active = selectedGroup === grp;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition ${
                  active
                    ? "text-white border-transparent shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
                style={active ? { backgroundColor: settings.primaryColor } : undefined}
              >
                {grp}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => setActiveMember(member)}
              className="group text-left rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span
                  className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase text-white shadow"
                  style={{ backgroundColor: settings.secondaryColor }}
                >
                  {member.group}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-extrabold text-slate-900">{member.name}</h3>
                <p
                  className="text-xs font-bold uppercase tracking-wide mt-0.5"
                  style={{ color: settings.primaryColor }}
                >
                  {member.role}
                </p>
                <p className="text-sm text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Member Detail Modal */}
      {activeMember && (
        <div
          onClick={() => setActiveMember(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-12 animate-pop-in"
          >
            <div className="sm:col-span-5 bg-slate-100">
              <img
                src={activeMember.photo}
                alt={activeMember.name}
                className="w-full h-64 sm:h-full object-cover"
              />
            </div>
            <div className="sm:col-span-7 p-6 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: settings.secondaryColor }}
                  >
                    {activeMember.group}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                    {activeMember.name}
                  </h3>
                  <p className="text-sm font-bold" style={{ color: settings.primaryColor }}>
                    {activeMember.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMember(null)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {activeMember.bio}
              </p>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
