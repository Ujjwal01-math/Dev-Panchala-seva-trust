"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { DynamicIcon } from "@/components/public/IconResolver";
import type { PublicProgram } from "@/components/public/PublicHomeClient";

interface ProgramsGridClientProps {
  programs: PublicProgram[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export function ProgramsGridClient({
  programs,
  primaryColor,
  secondaryColor,
  accentColor,
}: ProgramsGridClientProps) {
  const [activeProgram, setActiveProgram] = useState<PublicProgram | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {programs.map((program) => (
          <div
            key={program.id}
            className="group rounded-3xl bg-white border border-slate-200/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className="relative h-52 overflow-hidden bg-slate-100">
              <img
                src={program.imageUrl}
                alt={program.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              {program.hindiTitle && (
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow"
                  style={{ backgroundColor: accentColor }}
                >
                  {program.hindiTitle}
                </span>
              )}
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  <DynamicIcon name={program.iconName} className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {program.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{program.title}</h3>
              <p className="text-sm text-slate-600 mt-2 flex-1 leading-relaxed">{program.shortDesc}</p>
              <button
                type="button"
                onClick={() => setActiveProgram(program)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                style={{ color: primaryColor }}
              >
                Read Program Details <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeProgram && (
        <div
          onClick={() => setActiveProgram(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl animate-pop-in"
          >
            <img src={activeProgram.imageUrl} alt={activeProgram.title} className="w-full h-52 object-cover" />
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-500">{activeProgram.category}</span>
                  <h3 className="text-2xl font-bold text-slate-900">{activeProgram.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProgram(null)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-slate-700 leading-relaxed">{activeProgram.fullDesc}</p>
              <div className="pt-3 flex justify-end gap-2">
                <Link
                  href="/messages"
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white"
                  style={{ backgroundColor: secondaryColor }}
                >
                  Volunteer / Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
