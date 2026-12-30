"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";

const PRINCIPLES = [
  {
    num: "01",
    title: "Chant the Holy Names",
    desc: "Chant the Hare Krishna maha-mantra every day to cleanse the mirror of the heart.",
  },
  {
    num: "02",
    title: "Read Srimad Bhagavatam",
    desc: "Read the spotless purana that glorifies the Supreme Lord, destroying all inauspicious things in the heart.",
  },
  {
    num: "03",
    title: "Honor Prasadam",
    desc: "Honor the food sanctified by offering to the Supreme Lord, preventing further sinful reactions.",
  },
];

export default function MissionBook() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto my-8 md:my-16 flex justify-center items-center md:perspective-[2000px]">
      {/* ── MOBILE VIEW (Clean readable single-book layout, no images) ── */}
      <div
        onClick={() => setIsFlipped((prev) => !prev)}
        className="md:hidden w-full bg-[#fdfbf7] rounded-2xl border-4 border-[#5c4033] shadow-xl relative overflow-hidden p-6 sm:p-8 cursor-pointer"
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        {/* Subtle left book-binding bar */}
        <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#4a332a] via-[#6d4c41] to-[#4a332a]/40" />

        <div className="relative z-10 pl-2">
          {!isFlipped ? (
            <div className="text-center py-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af37] mb-3">
                The Core Principles
              </span>
              <p className="text-[15px] sm:text-base leading-relaxed text-gray-800 font-medium mb-6">
                Srila Prabhupada, our beloved spiritual master and the founder-acharya of the worldwide Hare Krishna Movement has blessed us with this opportunity for a happy and peaceful life. We just have to practice the following principles:
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-orange-600 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-orange-50 border border-orange-200/80"
              >
                <span>Turn Page</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-center border-b border-[#e8dfd0] pb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                  The Core Principles
                </span>
              </div>

              <div className="space-y-4">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.num}
                    className="bg-white/75 rounded-xl p-4 border border-[#eae4d5] shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="text-xs font-extrabold text-[#d4af37] tracking-wider">
                        {item.num}
                      </span>
                      <h3 className="text-lg font-heading font-bold text-[#072149] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-orange-600 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-orange-50 border border-orange-200/80"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Page</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── DESKTOP VIEW (2-Page Interactive Flip Book, no images) ── */}
      <div
        className="hidden md:flex relative w-full aspect-[5/3] bg-[#e0d5c1] rounded-r-2xl rounded-l-2xl shadow-2xl border-8 border-[#5c4033]"
        style={{ perspective: "2000px" }}
      >
        {/* Spine */}
        <div className="absolute left-1/2 top-0 bottom-0 w-8 -ml-4 bg-gradient-to-r from-[#4a332a] via-[#6d4c41] to-[#4a332a] z-50 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]" />

        {/* Left Static Page (Always Title Cover underneath flipped leaf) */}
        <div className="w-1/2 h-full bg-[#fdfbf7] rounded-l-xl relative overflow-hidden p-8 lg:p-10 flex flex-col justify-center">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 text-center px-2">
            <div className="w-12 h-0.5 bg-[#d4af37]/50 mx-auto mb-5" />
            <p className="font-heading text-2xl lg:text-3xl font-bold text-[#072149]/65 tracking-tight">
              The Core Principles
            </p>
            <div className="w-12 h-0.5 bg-[#d4af37]/50 mx-auto mt-5" />
          </div>
        </div>

        {/* Right Static Page (Revealed when flipped: Principles 02 & 03) */}
        <div className="w-1/2 h-full bg-[#fdfbf7] rounded-r-xl relative overflow-hidden p-8 lg:p-10 flex flex-col justify-center">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="relative z-10 space-y-6 px-2">
            <div className="text-center border-b border-[#e8dfd0] pb-5">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#d4af37] mb-2">
                Principle {PRINCIPLES[1].num}
              </span>
              <h3 className="text-xl lg:text-2xl font-heading font-bold text-[#072149] mb-2">
                {PRINCIPLES[1].title}
              </h3>
              <p className="text-gray-700 text-sm lg:text-base leading-relaxed">
                {PRINCIPLES[1].desc}
              </p>
            </div>

            <div className="text-center">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#d4af37] mb-2">
                Principle {PRINCIPLES[2].num}
              </span>
              <h3 className="text-xl lg:text-2xl font-heading font-bold text-[#072149] mb-2">
                {PRINCIPLES[2].title}
              </h3>
              <p className="text-gray-700 text-sm lg:text-base leading-relaxed">
                {PRINCIPLES[2].desc}
              </p>
            </div>
          </div>
        </div>

        {/* FLIPPING PAGE */}
        <motion.div
          className="absolute right-0 w-1/2 h-full origin-left z-40 cursor-pointer"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: isFlipped ? -180 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of flipping page (Intro + Turn Page) */}
          <div
            className="absolute inset-0 bg-[#fdfbf7] rounded-r-xl p-8 lg:p-10 flex flex-col justify-center border-l border-black/10 shadow-[-10px_0_20px_rgba(0,0,0,0.1)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 px-2">
              <p className="text-lg lg:text-xl leading-relaxed text-gray-900 font-medium text-center">
                Srila Prabhupada, our beloved spiritual master and the founder-acharya of the worldwide Hare Krishna Movement has blessed us with this opportunity for a happy and peaceful life. We just have to practice the following principles:
              </p>
              <div className="mt-8 flex justify-center animate-bounce">
                <div className="text-orange-500 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  Turn Page <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Back of flipping page (Lands cleanly on Left Half when flipped: Principle 01 Chant the Holy Names) */}
          <div
            className="absolute inset-0 bg-[#fdfbf7] rounded-l-xl p-8 lg:p-10 flex flex-col justify-center border-r border-black/10 shadow-[10px_0_20px_rgba(0,0,0,0.1)]"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 text-center px-2">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#d4af37] mb-3">
                Principle {PRINCIPLES[0].num}
              </span>
              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-[#072149] mb-4">
                {PRINCIPLES[0].title}
              </h3>
              <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
                {PRINCIPLES[0].desc}
              </p>
              <div className="mt-8 flex justify-center">
                <div className="text-orange-500 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  <ChevronLeft className="w-5 h-5" /> Previous Page
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
