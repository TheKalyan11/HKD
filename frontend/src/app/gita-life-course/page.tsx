"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import AnimeReveal from "../../components/AnimeReveal";

/* ── social SVGs ─────────────────────────────────────────── */
const SvgX = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);
const SvgInstagram = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);
const SvgLinkedin = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const SvgStar = () => (
  <svg viewBox="0 0 24 24" className="w-3 h-3" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
function SocialBtn({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <button className={`w-8 h-8 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity ${className}`}>
      {children}
    </button>
  );
}

/* ── PREMIUM MINIMALIST MONOCHROME ICON SYSTEM (24x24 architectural line-art) ── */

const PIcon = ({ children, className = "w-6 h-6" }: { children: React.ReactNode; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const PIBookOpen = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3H9a3 3 0 0 1 3 3v14.5a2.5 2.5 0 0 0-2.5-2.5H3.5A1.5 1.5 0 0 1 2 16.5v-12Z" />
    <path d="M22 4.5A1.5 1.5 0 0 0 20.5 3H15a3 3 0 0 0-3 3v14.5a2.5 2.5 0 0 1 2.5-2.5h6A1.5 1.5 0 0 0 22 16.5v-12Z" />
    <path d="M5.5 7.5h3" />
    <path d="M5.5 11h3" />
    <path d="M15.5 7.5h3" />
    <path d="M15.5 11h3" />
  </PIcon>
);

const PICompass = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="12" r="1.25" />
    <path d="M12 2.5v2" />
    <path d="M12 19.5v2" />
    <path d="M2.5 12h2" />
    <path d="M19.5 12h2" />
    <polygon points="15.8 8.2 13.5 13.5 8.2 15.8 10.5 10.5 15.8 8.2" />
  </PIcon>
);

const PIBrain = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2.5" />
    <path d="M12 19.5V22" />
    <path d="M4.93 4.93l1.77 1.77" />
    <path d="M17.3 17.3l1.77 1.77" />
    <path d="M2 12h2.5" />
    <path d="M19.5 12H22" />
    <path d="M4.93 19.07l1.77-1.77" />
    <path d="M17.3 6.7l1.77-1.77" />
  </PIcon>
);

const PIMap = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <path d="M12 21s6-5.3 6-10.5a6 6 0 1 0-12 0C6 15.7 12 21 12 21Z" />
    <circle cx="12" cy="10.5" r="2.2" />
    <path d="M5 20.5h14" />
  </PIcon>
);

const PILotus = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <path d="M12 4.5c1.8 2.4 2.5 5 2.5 7.5 0 2.5-1 4.5-2.5 6-1.5-1.5-2.5-3.5-2.5-6 0-2.5.7-5.1 2.5-7.5Z" />
    <path d="M9.6 15.2C6.4 14.3 4.3 11.7 4 8.5c2.6.2 4.7 1.4 5.9 3.2" />
    <path d="M14.4 15.2c3.2-.9 5.3-3.5 5.6-6.7-2.6.2-4.7 1.4-5.9 3.2" />
    <path d="M4.5 18.5h15" />
  </PIcon>
);

const PIMentor = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <circle cx="9" cy="7.5" r="3" />
    <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
    <circle cx="16.5" cy="9" r="2.25" />
    <path d="M16.5 14a4.2 4.2 0 0 1 4 4.2v1.3" />
  </PIcon>
);

const PISpark = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9L12 3Z" />
    <path d="M18.5 3.5v2" />
    <path d="M17.5 4.5h2" />
  </PIcon>
);

const PIPresentation = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <rect width="18" height="12" x="3" y="4" rx="2" />
    <path d="M8 20h8" />
    <path d="M12 16v4" />
    <path d="m7.5 12 3-3 2.5 2 3.5-3.5" />
  </PIcon>
);

const PINotebook = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <rect width="14" height="18" x="5" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="M12.5 8h3.5" />
    <path d="M12.5 11.5h3.5" />
    <path d="M3 7h2" />
    <path d="M3 12h2" />
    <path d="M3 17h2" />
  </PIcon>
);

const PIYoga = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <circle cx="12" cy="5.5" r="2" />
    <path d="M12 9.5v5" />
    <path d="M7.5 12.5c1.5-1.4 3-2 4.5-2s3 .6 4.5 2" />
    <path d="M5.5 18.5c1.6-1.8 4-2.8 6.5-2.8s4.9 1 6.5 2.8" />
    <path d="M8 18.5h8" />
  </PIcon>
);

const PIChat = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5v-7Z" />
    <path d="M8.5 9.5h7" />
    <path d="M8.5 12.5h4.5" />
  </PIcon>
);

const PIScroll = ({ className }: { className?: string }) => (
  <PIcon className={className}>
    <path d="M7 3.5h8.5L19 7v12a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z" />
    <path d="M15.5 3.5V7H19" />
    <path d="M9 11h6" />
    <path d="M9 14.5h6" />
    <path d="M9 17.5h3.5" />
  </PIcon>
);

/* ── Animated counter widget ────────────────────────────────── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Interactive Accordion ─────────────────────────────────── */
function AccordionItem({ icon, label, desc, isOpen, onClick }: {
  icon: React.ReactNode; label: string; desc: string; isOpen: boolean; onClick: () => void;
}) {
  return (
    <motion.div
      layout
      onClick={onClick}
      className={`rounded-2xl border cursor-pointer transition-all duration-300 overflow-hidden ${isOpen
        ? "border-amber-300 bg-gradient-to-br from-amber-50/90 to-orange-50/90 backdrop-blur-lg shadow-[0_8px_30px_rgba(251,191,36,0.15)]"
        : "border-white/60 bg-white/40 backdrop-blur-md hover:bg-white/60 hover:border-white/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
        }`}
    >
      <div className="flex items-center gap-4 p-5">
        <div className={`w-10 h-10 shrink-0 transition-colors duration-300 ${isOpen ? "text-amber-600" : "text-[#072149]/70"
          }`}>
          {icon}
        </div>
        <p className={`flex-1 text-sm transition-colors duration-300 ${isOpen ? "text-[#072149]" : "text-[#072149]/90"
          }`} style={{ fontWeight: 600 }}>
          {label}
        </p>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`text-lg transition-colors duration-300 ${isOpen ? "text-amber-500" : "text-[#072149]/30"}`}
        >
          &#9662;
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-5 pb-5 pl-[4.25rem]">
              <p className="text-sm text-gray-700 leading-relaxed">{desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── page ───────────────────────────────────────────────────── */
export default function GitaLifeCoursePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const curriculumTabs = [
    {
      Icon: PIBookOpen,
      title: "Gita Study",
      accent: "bg-amber-500",
      desc: "A deep, structured study of the Bhagavad-gita — exploring its verses, context, meaning, and philosophical depth. Each session builds progressively on the last, guiding you through the 18 chapters of divine wisdom.",
      highlights: ["Verse-by-verse analysis", "Historical context of Kurukshetra", "Sanskrit pronunciation", "Chapter summaries"],
    },
    {
      Icon: PICompass,
      title: "Vedic Ideology",
      accent: "bg-blue-500",
      desc: "Understanding the complete worldview of Vedic civilisation — from cosmology and the nature of the self to the purpose of human existence. Explore the philosophical foundations that underpin all Vedic texts.",
      highlights: ["Soul and Supersoul", "Karma and reincarnation", "Three modes of nature", "Vedic cosmology"],
    },
    {
      Icon: PIBrain,
      title: "Practical Spirituality",
      accent: "bg-emerald-500",
      desc: "Applying spiritual principles in daily life — at work, in relationships, and in personal growth. Learn to navigate modern challenges using the ancient frameworks of the Gita.",
      highlights: ["Stress management", "Ethical decision-making", "Work-life balance", "Emotional intelligence"],
    },
    {
      Icon: PIMap,
      title: "Educational Tours",
      accent: "bg-violet-500",
      desc: "Immersive visits to sacred sites, temples, and places of Vedic significance in Uttarakhand. Experience the living tradition of devotion and see how ancient wisdom manifests in the real world.",
      highlights: ["Temple visits", "Himalayan retreats", "Sacred river ceremonies", "Pilgrimage routes"],
    },
    {
      Icon: PILotus,
      title: "Mantra Meditation",
      accent: "bg-rose-500",
      desc: "Learn and practise the Hare Krishna Maha Mantra and other Vedic meditations for inner peace, mental clarity, and spiritual elevation. Develop a daily practice that stays with you for life.",
      highlights: ["Japa meditation technique", "Kirtan sessions", "Breath awareness", "Mantra science"],
    },
    {
      Icon: PIMentor,
      title: "Personal Mentoring",
      accent: "bg-orange-500",
      desc: "One-on-one guidance from full-time dedicated missionaries who live the teachings every day. Your mentor walks alongside you, answering questions and helping you integrate wisdom into your life.",
      highlights: ["Weekly check-ins", "Personalised guidance", "Doubt resolution", "Life coaching"],
    },
  ];

  const specialFeatures = [
    { Icon: PIPresentation, label: "PowerPoint Presentations", desc: "Visually rich, professionally designed slides that make complex Vedic concepts easy to understand, remember, and share with others." },
    { Icon: PINotebook, label: "Well-Organised Workbook", desc: "A comprehensive companion workbook designed for note-taking, personal reflection, journaling insights, and ongoing reference throughout the course." },
    { Icon: PIYoga, label: "Practical Training", desc: "Hands-on exercises, role-plays, and real-life activities that connect theory directly to your everyday situations, relationships, and decisions." },
    { Icon: PIMentor, label: "Personal Mentoring", desc: "Dedicated one-on-one guidance from full-time missionaries who are committed to your spiritual growth and personal transformation." },
    { Icon: PIChat, label: "Interactive Sessions", desc: "Open discussions, live Q&A forums, group debates, and peer-to-peer learning that deepen understanding and build a supportive community." },
    { Icon: PIScroll, label: "Sublime Course Material", desc: "Carefully curated content drawn from authentic Vedic scriptures and the writings of Srila Prabhupada, presented in a modern and accessible format." },
  ];

  if (!isMounted) return null;

  return (
    <div className="bg-[#faf8f5] font-sans">

      {/* ── HERO SECTION ─────────────────────────────────────── */}
      <section className="relative overflow-hidden z-10 bg-[#faf8f5] py-6 md:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          {/* Decorative Tag */}
          <div className="flex items-center gap-3 text-[#d4af37] mb-5">
            <div className="h-px w-10 bg-current"></div>
            <span className="uppercase tracking-[0.2em] font-bold text-xs sm:text-sm">HARE KRISHNA MOVEMENT DEHRADUN</span>
            <div className="h-px w-10 bg-current"></div>
          </div>

          {/* Hero Banner Card */}
          <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#eae4d5]">
            <img loading="lazy" src="/gita hero.jpeg"
              alt="Gita Life Course"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      <div className="relative w-full">
        {/* Mantra and Icon Watermark Background */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none flex flex-col justify-evenly opacity-[0.03] select-none" style={{ minHeight: '100%' }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10 whitespace-nowrap -rotate-3 scale-110 translate-x-[-10%]">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="flex items-center gap-6 text-4xl md:text-5xl font-serif text-[#072149] font-bold">
                  <PILotus className="w-10 h-10" />
                  <span>Hare Krishna Hare Krishna Krishna Krishna Hare Hare</span>
                  <span className="w-4 h-4 rounded-full bg-amber-500" />
                  <span>Hare Rama Hare Rama Rama Rama Hare Hare</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="relative z-10 w-full">

          {/* ══ ABOUT — redesigned narrative ═══════════════════ */}
          <section id="about" className="bg-[#faf8f5]/90 backdrop-blur-sm px-5 sm:px-10 lg:px-20 relative overflow-hidden py-8 md:py-12">
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 100% 0%, #fef3c7 0%, transparent 40%)" }} />

            <div className="max-w-4xl mx-auto relative z-10 text-center mb-10">
              <AnimeReveal direction="up" delay={80}>
                <div className="flex items-center justify-center gap-3 text-[#d4af37] mb-2">
                  <div className="h-px w-10 bg-current"></div>
                  <span className="uppercase tracking-[0.2em] font-bold text-xs sm:text-sm">ABOUT THE COURSE</span>
                  <div className="h-px w-10 bg-current"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#072149] tracking-tight mb-4">
                  From the Battlefield <span className="text-[#d4af37]">of Kurukshetra</span>
                </h2>
              </AnimeReveal>
            </div>

            <div className="max-w-5xl mx-auto relative z-10">
              <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                <AnimeReveal direction="up" delay={120}>
                  <div className="space-y-6 text-[#5c5245] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed">
                    <p>
                      One of India&apos;s greatest spiritual gifts to the world is the{" "}
                      <strong className="text-[#072149] font-semibold">Shrimad Bhagavad Gita</strong>. Spoken by{" "}
                      <strong className="text-[#072149] font-semibold">Lord Sri Krishna</strong>, it is a profound guide to leadership,
                      self-discovery, and purposeful living — revealed on the battlefield of Kurukshetra during a moment of
                      intense crisis faced by Arjuna.
                    </p>
                    <p>
                      More than 5,000 years ago, just before the great war began, Arjuna became overwhelmed with fear,
                      confusion, and sorrow. His body trembled, his mouth dried up, and he set aside his bow and arrows.
                    </p>
                    <p className="p-6 bg-white/60 rounded-2xl border border-amber-100 text-[#072149] shadow-sm">
                      In this moment of uncertainty, Arjuna raised profound questions about duty, life, morality,
                      and the purpose of existence. Lord Krishna spoke the eternal wisdom — illuminating the path
                      of knowledge, devotion, and righteous action.
                    </p>
                  </div>
                </AnimeReveal>

                <AnimeReveal direction="up" delay={160}>
                  <div className="space-y-6 text-[#5c5245] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed">
                    <p>
                      The Bhagavad Gita teaches not only the true purpose of human life but how to perform one&apos;s
                      responsibilities with sincerity, dedication, and spiritual consciousness. Lasting happiness does not
                      require changing one&apos;s circumstances — transformation begins by applying divine wisdom in daily life.
                    </p>
                    <p>
                      Whether you are a student, professional, entrepreneur, or homemaker, the principles of the Bhagavad
                      Gita can help you face life&apos;s challenges with wisdom and confidence.
                    </p>

                    <div className="bg-gradient-to-br from-[#072149] to-[#0a2d60] rounded-3xl p-8 relative overflow-hidden shadow-xl mt-8">
                      <div className="absolute top-4 right-6 text-white/10 text-8xl font-serif select-none leading-none">&ldquo;</div>
                      <div className="relative z-10">
                        <p className="text-white/95 text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed mb-6">
                          We are trying to give human society the opportunity for a life of happiness, good health,
                          peace of mind, and all good qualities through God consciousness.
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 shrink-0">
                            <img loading="lazy" src="/sp%20logo.webp" alt="Srila Prabhupada" className="w-full h-full object-contain" />
                          </div>
                          <div>
                            <p className="text-amber-400 text-sm uppercase tracking-widest" style={{ fontWeight: 600 }}>Srila Prabhupada</p>
                            <p className="text-white/60 text-xs mt-1">Founder-Acharya, Hare Krishna Movement</p>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </AnimeReveal>
              </div>

              <AnimeReveal direction="up" delay={200}>
                <div className="mt-12 text-center max-w-3xl mx-auto">
                  <p className="text-xl md:text-2xl text-[#072149] leading-relaxed mb-6" style={{ fontWeight: 500 }}>
                    As a service to humanity, we present a systematic and practical{" "}
                    <span className="text-amber-600 font-semibold">6-session foundation course on Bhagavad Gita</span>,
                    designed to share the essence of eternal Vedic wisdom.
                  </p>

                  <div className="flex flex-wrap justify-center gap-3">
                    {["Leadership", "Self-Discovery", "Dharma", "Decision Making", "Inner Peace", "Goal Clarity", "Purposeful Living"].map((tag) => (
                      <span key={tag} className="text-sm px-5 py-2.5 rounded-full border border-amber-200 bg-amber-50 text-[#072149] hover:bg-amber-100 transition-colors shadow-sm cursor-default" style={{ fontWeight: 500 }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimeReveal>

            </div>
          </section>
          {/* ══ CURRICULUM — redesigned card grid ════════════════════ */}
          <section id="modules" className="bg-[#faf8f5] px-5 sm:px-10 lg:px-20 py-12 md:py-16">
            <div className="max-w-7xl mx-auto">

              <AnimeReveal direction="up" delay={80} className="mb-12 text-center max-w-3xl mx-auto">
                <div className="flex items-center justify-center gap-3 text-[#d4af37] mb-2">
                  <div className="h-px w-10 bg-current"></div>
                  <span className="uppercase tracking-[0.2em] font-bold text-xs sm:text-sm">CURRICULUM</span>
                  <div className="h-px w-10 bg-current"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#072149] tracking-tight mb-4">
                  What You Will <span className="text-[#d4af37]">Learn</span>
                </h2>
                <p className="text-[#5c5245] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed font-normal">
                  The vast knowledge of Vedic literature is condensed in Bhagavad-gita, known as the crown jewel of Vedic wisdom. The course unfolds the mystery of Gita practically and sublimely.
                </p>
              </AnimeReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {curriculumTabs.map((tab, i) => (
                  <AnimeReveal key={i} direction="up" delay={80 + i * 50} className="h-full">
                    <div className="group bg-white rounded-[24px] p-7 border border-[#eae4d5] shadow-[0_6px_24px_rgba(7,33,73,0.04)] hover:shadow-[0_14px_36px_rgba(7,33,73,0.09)] hover:border-[#d4af37]/80 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                      {/* Card Top Bar: Minimalist Monochrome Icon + Module Number */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-black/15 flex items-center justify-center text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.04)] group-hover:bg-[#111111] group-hover:text-white group-hover:border-[#111111] transition-all duration-300 shrink-0">
                          <tab.Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111]/70 bg-[#faf8f5] border border-black/10 px-3 py-1 rounded-full">
                          Module {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-sans text-[21px] font-bold text-[#072149] mb-2.5 leading-snug">
                        {tab.title}
                      </h3>
                      <p className="text-[#5c5245] text-[15px] leading-relaxed mb-6 flex-grow">
                        {tab.desc}
                      </p>

                      {/* Key Highlights */}
                      <div className="border-t border-[#eae4d5]/80 pt-4 mt-auto grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
                        {tab.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-[13px] font-semibold text-[#072149]/85">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </AnimeReveal>
                ))}
              </div>

            </div>
          </section>

          {/* ══ SCROLLING BANNER ═══════════════════════════════════ */}
          <div className="bg-[#0e0e10] text-white overflow-hidden py-4 border-y border-white/15 relative z-10 flex items-center shadow-lg">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 30, repeat: Infinity }}
              className="flex whitespace-nowrap gap-10 w-max"
            >
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-10 shrink-0">
                  <span className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-white/95">Hare Krishna Hare Rama</span>
                  <span className="text-white/40 text-sm select-none">•</span>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-white/95">Gita Life Course</span>
                  <span className="text-white/40 text-sm select-none">•</span>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-white/95">Transform Your Life</span>
                  <span className="text-white/40 text-sm select-none">•</span>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-white/95">Spiritual Journey</span>
                  <span className="text-white/40 text-sm select-none">•</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ══ SPECIAL FEATURES — redesigned with image & text ═════════════════ */}
          <section className="bg-[#faf8f5]/95 backdrop-blur-3xl px-5 sm:px-10 lg:px-20 relative overflow-hidden border-y border-[#eae4d5] py-8 md:py-12">
            <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
              style={{ backgroundImage: "radial-gradient(circle, #000000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-400/30 blur-[80px] -translate-y-1/2 translate-x-1/4" />

            <div className="max-w-7xl mx-auto relative z-10">
              <AnimeReveal direction="up" delay={80} className="mb-10">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 text-[#d4af37] mb-2">
                    <div className="h-px w-10 bg-current"></div>
                    <span className="uppercase tracking-[0.2em] font-bold text-xs sm:text-sm">WHAT YOU GET</span>
                    <div className="h-px w-10 bg-current"></div>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-[#072149] tracking-tight mb-4">
                    Special <span className="text-[#d4af37]">Features</span>
                  </h2>
                  <p className="text-[#5c5245] text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed font-normal">
                    Every detail of the Gita Life Course is designed to make your learning immersive,
                    practical, and deeply personal. Here&apos;s what comes with your enrollment.
                  </p>
                </div>
              </AnimeReveal>

              <div className="flex flex-col gap-12 lg:gap-16 items-center">

                {/* Top Image (Larger) */}
                <AnimeReveal direction="up" delay={120} className="w-full max-w-5xl">
                  <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-[0_20px_80px_rgba(7,33,73,0.12)] border border-white/50 group bg-white/40 backdrop-blur-xl p-4 md:p-6">
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-50/20 to-amber-50/20 pointer-events-none" />
                    <img loading="lazy" src="/vrn2.jpg"
                      alt="Gita Life Course Special Features"
                      className="w-full h-auto max-h-[400px] object-cover object-center rounded-2xl shadow-sm transform group-hover:scale-[1.01] transition-transform duration-700 ease-out relative z-10"
                    />
                  </div>
                </AnimeReveal>

                {/* Bottom Cards (All 6) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                  {specialFeatures.map(({ Icon, label, desc }, i) => (
                    <AnimeReveal key={i} direction="up" delay={100 + i * 50}>
                      <motion.div
                        whileHover={{ y: -5 }}
                        className="group bg-white/80 backdrop-blur-xl border border-black/10 p-6 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] hover:border-black/20 h-full transition-all duration-300"
                      >
                        <div className="w-12 h-12 bg-[#111111] text-white border border-black/10 rounded-2xl shadow-sm flex items-center justify-center mb-5 shrink-0 group-hover:bg-white group-hover:text-[#111111] group-hover:border-black/20 transition-all duration-300">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-heading text-[#072149] mb-3" style={{ fontWeight: 700 }}>{label}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                      </motion.div>
                    </AnimeReveal>
                  ))}
                </div>

              </div>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
