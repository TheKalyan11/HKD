"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADDRESS_SHORT, CONTACT_NUMBERS, EMAIL_ADDRESS } from "@/config/constants";

interface QuickLink {
  label: string;
  href?: string;
  query?: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  links?: QuickLink[];
}

const WELCOME_TEXT =
  "Hare Krishna! Welcome to Hare Krishna Movement Dehradun. Ask anything about temple darshan, sevas, Gau Seva, Annadana, or youth programs.";

const WELCOME_LINKS: QuickLink[] = [
  { label: "Contact Info", query: "Contact Info" },
  { label: "Donate Online", href: "/donate" },
];

const QUICK_PROMPTS = [
  "Temple Timings",
  "Gau Seva",
  "Annadana Seva",
  "Contact Info",
];

const KNOWLEDGE_BASE: {
  keywords: string[];
  answer: string;
  links?: QuickLink[];
}[] = [
  {
    keywords: [
      "hi",
      "hello",
      "hey",
      "hare krishna",
      "namaste",
      "pranam",
      "greetings",
      "good morning",
      "good evening",
      "good afternoon",
    ],
    answer:
      "Hare Krishna! Welcome to Hare Krishna Movement Dehradun. How may I assist your spiritual journey or seva today ?",
    links: [
      { label: "Contact Info", query: "Contact Info" },
      { label: "Gau Seva", href: "/gau-seva" },
      { label: "Annadana Seva", href: "/annadana-seva" },
    ],
  },
  {
    keywords: [
      "contact",
      "contact info",
      "info",
      "phone",
      "mobile",
      "number",
      "prabhu",
      "call",
      "reach",
      "talk",
      "speak",
      "address",
      "location",
      "email",
      "mail",
    ],
    answer: `Address:\n${ADDRESS_SHORT}\n\nContact Numbers:\n${CONTACT_NUMBERS.map(
      (c) => `• ${c.name}: ${c.number}`
    ).join("\n")}\n\nEmail: ${EMAIL_ADDRESS}`,
  },
  {
    keywords: ["timing", "darshan", "time", "open", "schedule", "aarti", "timings"],
    answer:
      "Hare Krishna! Temple timings are currently being updated. We will be updating them soon! Thank you.",
    links: [
      { label: "View Daily Darshan", href: "/daily-darshan" },
      { label: "Explore Temple", href: "/about" },
    ],
  },
  {
    keywords: ["gau", "cow", "gauseva", "surabhi", "gaushala"],
    answer:
      "Gau Seva (Cow Protection) is one of the highest virtues in Vedic culture. Your support feeds, protects, and nurtures sacred cows at our Gaushala.",
    links: [{ label: "Donate to Gau Seva", href: "/gau-seva" }],
  },
  {
    keywords: ["annadana", "food", "khichdi", "prasadam", "feed", "meal"],
    answer:
      "We distribute hot, sanctified Krishna Prasadam daily to sadhus, pilgrims, school children, and underprivileged families across Dehradun.",
    links: [
      { label: "Annadana Seva", href: "/annadana-seva" },
      { label: "Child Annadana", href: "/child-annadana-seva" },
      { label: "Khichdi Prasadam", href: "/khichdi-prasadam-seva" },
    ],
  },
  {
    keywords: ["child", "children", "kid", "school", "midday"],
    answer:
      "Our Child Annadana Seva provides wholesome, nutritious Krishna Prasadam to underprivileged school children to eliminate hunger and support their education.",
    links: [{ label: "Child Annadana Seva", href: "/child-annadana-seva" }],
  },
  {
    keywords: ["ekadashi", "fast", "fasting", "vrat", "ekadasi"],
    answer:
      "Ekadashi is the holiest day to deepen spiritual devotion. Sponsor special Ekadashi Prasadam distribution and deity sevas on auspicious Ekadashi Tithis.",
    links: [{ label: "Offer Ekadashi Seva", href: "/ekadashi-seva" }],
  },
  {
    keywords: [
      "donate",
      "donation",
      "tax",
      "80g",
      "receipt",
      "deduction",
      "contribute",
      "pay",
    ],
    answer:
      "All donations to Hare Krishna Movement Dehradun are 100% eligible for 80G Income Tax Exemption under the Income Tax Act. Instant digital receipts are issued immediately.",
    links: [{ label: "Donate Online", href: "/donate" }],
  },
  {
    keywords: ["book", "gita", "prabhupada", "literature", "shastra", "vedic"],
    answer:
      "We actively distribute Srila Prabhupada's transcendental books, including Bhagavad-gita As It Is, Srimad-Bhagavatam, and life-changing spiritual literature.",
    links: [{ label: "Book Distribution Seva", href: "/book-distribution" }],
  },
  {
    keywords: ["volunteer", "serve", "service", "help", "join"],
    answer:
      "We welcome passionate volunteers to offer their talents and time in deity seva, food distribution, IT, event management, and community outreach!",
    links: [{ label: "Volunteer With Us", href: "/volunteer" }],
  },
  {
    keywords: ["youth", "folk", "student", "college", "gita course"],
    answer:
      "FOLK (Friends of Lord Krishna) is our youth empowerment initiative offering Gita life courses, personality enrichment, and stress-management workshops for students and young professionals.",
    links: [
      { label: "Youth Programs", href: "/youth" },
      { label: "Gita Life Course", href: "/gita-life-course" },
    ],
  },
  {
    keywords: ["monk", "monkhood", "challenge", "dedicate", "brahmachari"],
    answer:
      "Experience the transformative monkhood program! Learn timeless self-discipline, meditation, and spiritual leadership in our structured retreat.",
    links: [{ label: "Become a Monk Program", href: "/become-a-monk" }],
  },
  {
    keywords: [
      "workshop",
      "happiness",
      "empowerment",
      "life coach",
      "seminar",
      "mind",
      "stress",
    ],
    answer:
      "Transform your life with our scientific workshops on Gita wisdom, mind control, stress management, and self-empowerment led by experienced spiritual life coaches.",
    links: [
      { label: "Life Coach & Workshops", href: "/life-coach" },
      { label: "Happiness Workshops", href: "/happiness-workshops" },
      { label: "Self Empowerment", href: "/self-empowerment-workshops" },
    ],
  },
  {
    keywords: [
      "festival",
      "event",
      "janmashtami",
      "ratha yatra",
      "panihati",
      "utsav",
      "celebration",
    ],
    answer:
      "Experience soul-stirring grand festivals including Sri Krishna Janmashtami, Sri Jagannatha Ratha Yatra, and Panihati Chida-Dahi Utsav at HKM Dehradun!",
    links: [
      { label: "Sri Janmashtami", href: "/janmashtami" },
      { label: "Ratha Yatra", href: "/sri-jagannatha-ratha-yatra" },
      { label: "Panihati Utsav", href: "/panihati-chida-dahi-utsav" },
      { label: "Upcoming Events", href: "/events" },
    ],
  },
  {
    keywords: ["about", "mission", "objective", "governance", "who we are", "hkm"],
    answer:
      "Hare Krishna Movement Dehradun is dedicated to promoting spiritual clarity, peace, and universal brotherhood based on the teachings of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada.",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Mission", href: "/mission" },
      { label: "Objectives", href: "/objectives" },
      { label: "Governance", href: "/governance" },
    ],
  },
  {
    keywords: ["media", "gallery", "reels", "photo", "video", "blog"],
    answer:
      "Explore our rich media collection featuring daily darshan photos, festival highlights, spiritual reels, inspiring articles, and blogs.",
    links: [
      { label: "Photo Gallery", href: "/gallery" },
      { label: "HKM Reels", href: "/reels" },
      { label: "Spiritual Blogs", href: "/blogs" },
    ],
  },
  {
    keywords: ["policy", "privacy", "terms", "refund", "receipt"],
    answer:
      "Find transparent details regarding our privacy practices, donation refund policies, and terms of service.",
    links: [
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

/* ============================================================================
   3D ANIMATED META-STYLE ORB RENDERER
   ============================================================================ */
type RGBStop = [number, number, number];

const BASE_STOPS: RGBStop[] = [
  [0, 214, 255],
  [26, 115, 255],
  [124, 58, 237],
  [14, 165, 233],
];
const VIOLET_STOPS: RGBStop[] = [
  [217, 70, 239],
  [124, 58, 237],
  [37, 99, 235],
  [0, 216, 255],
];
const GREEN_STOPS: RGBStop[] = [
  [0, 230, 138],
  [0, 216, 255],
  [37, 99, 235],
  [16, 185, 129],
];
const CYAN_STOPS: RGBStop[] = [
  [56, 240, 255],
  [14, 165, 233],
  [37, 99, 235],
  [0, 212, 255],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function sampleStops(stops: RGBStop[], angle: number): RGBStop {
  const twoPi = Math.PI * 2;
  const norm = (((angle % twoPi) + twoPi) % twoPi) / twoPi;
  const scaled = norm * stops.length;
  const i0 = Math.floor(scaled) % stops.length;
  const i1 = (i0 + 1) % stops.length;
  const f = scaled - Math.floor(scaled);
  const sf = f * f * (3 - 2 * f);
  return [
    lerp(stops[i0][0], stops[i1][0], sf),
    lerp(stops[i0][1], stops[i1][1], sf),
    lerp(stops[i0][2], stops[i1][2], sf),
  ];
}

function pulse(u: number, c: number, hw: number): number {
  let d = Math.abs(u - c);
  if (d > 0.5) d = 1 - d;
  return d >= hw ? 0 : 0.5 * (1 + Math.cos((Math.PI * d) / hw));
}

function smoothWin(u: number, s: number, ps: number, pe: number, e: number): number {
  if (u <= s || u >= e) return 0;
  if (u >= ps && u <= pe) return 1;
  if (u < ps) return 0.5 * (1 - Math.cos(Math.PI * ((u - s) / Math.max(ps - s, 1e-4))));
  return 0.5 * (1 + Math.cos(Math.PI * ((u - pe) / Math.max(e - pe, 1e-4))));
}

function renderOrb(ctx: CanvasRenderingContext2D, size: number, phaseNorm: number) {
  ctx.clearRect(0, 0, size, size);
  const segCount = 128;
  const phi = phaseNorm * Math.PI * 2;
  const cx = size * 0.5;
  const cy = size * 0.5;
  const R = size * 0.34;
  const W = size * 0.148;
  const wTwist = smoothWin(phaseNorm, 0.05, 0.125, 0.375, 0.48);
  const wUp = smoothWin(phaseNorm, 0.16, 0.24, 0.39, 0.49);
  const wTilt = pulse(phaseNorm, 0.375, 0.11);
  const wWave = pulse(phaseNorm, 0.625, 0.115);
  const wHoriz = pulse(phaseNorm, 0.75, 0.11);
  const wCyan = pulse(phaseNorm, 0.875, 0.115);
  const wViolet = pulse(phaseNorm, 0.34, 0.14);
  const wGreen = smoothWin(phaseNorm, 0.43, 0.5, 0.69, 0.78);
  const breathe = 1 + 0.024 * Math.sin(phi * 2) + 0.025 * wCyan - 0.03 * wTwist;
  const rx = 0.06 * Math.sin(phi * 2) + 0.24 * wTilt + 0.76 * wHoriz;
  const ry = 0.06 * Math.cos(phi * 2) + 0.52 * wTilt - 0.2 * wHoriz;
  const rz = Math.PI * 0.5 * wUp + 0.22 * Math.PI * wTilt - 0.06 * wHoriz;
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const spin = phi * 2;

  interface OrbVertex {
    x: number;
    y: number;
    z: number;
    nx: number;
    ny: number;
    persp: number;
    rgb: RGBStop;
  }

  const verts: OrbVertex[] = [];
  for (let i = 0; i < segCount; i++) {
    const th = (i / segCount) * Math.PI * 2;
    const harm =
      1 +
      (0.016 + 0.055 * wWave) * Math.sin(th * 3 - phi * 3) +
      (0.012 + 0.03 * wWave) * Math.cos(th * 2 + phi * 4);
    const px0 =
      lerp(Math.cos(th) * R * breathe * harm, 1.04 * Math.cos(th) * R * breathe, wTwist) *
      (1 + 0.09 * wHoriz);
    const py0 =
      lerp(Math.sin(th) * R * breathe * harm, 0.6 * Math.sin(th * 2) * R * breathe, wTwist) *
      (1 - 0.42 * wHoriz * (0.5 * (1 + Math.cos(th))));
    const pz0 =
      R *
      (0.07 * Math.sin(th * 2 - phi * 2) +
        0.38 * wTwist * Math.sin(th) +
        0.16 * wHoriz * Math.sin(th));
    const y1 = py0 * cosX - pz0 * sinX;
    const z1 = py0 * sinX + pz0 * cosX;
    const x2 = px0 * cosY + z1 * sinY;
    const z2 = -px0 * sinY + z1 * cosY;
    const x3 = x2 * cosZ - y1 * sinZ;
    const y3 = x2 * sinZ + y1 * cosZ;
    const persp = 1 / (1 - (z2 / Math.max(R, 1)) * 0.22);
    const rl = Math.hypot(x3, y3) || 1;
    const c0 = sampleStops(BASE_STOPS, th + spin);
    const c1 = sampleStops(VIOLET_STOPS, th * 1.15 + spin);
    const c2 = sampleStops(GREEN_STOPS, th * 1.1 - spin * 0.8 + 0.8);
    const c3 = sampleStops(CYAN_STOPS, th + spin * 1.05);
    const vm = Math.min(wViolet * 0.88, 0.88);
    const gm = Math.min(wGreen * 0.92, 0.92);
    const cm = Math.min(wCyan * 0.88, 0.88);
    verts.push({
      x: cx + x3 * persp,
      y: cy + y3 * persp,
      z: z2,
      nx: x3 / rl,
      ny: y3 / rl,
      persp,
      rgb: [
        lerp(lerp(lerp(c0[0], c1[0], vm), c2[0], gm), c3[0], cm),
        lerp(lerp(lerp(c0[1], c1[1], vm), c2[1], gm), c3[1], cm),
        lerp(lerp(lerp(c0[2], c1[2], vm), c2[2], gm), c3[2], cm),
      ] as RGBStop,
    });
  }

  const segs = verts
    .map((a, i) => {
      const b = verts[(i + 1) % segCount];
      return { a, b, zMid: (a.z + b.z) * 0.5 };
    })
    .sort((s1, s2) => s1.zMid - s2.zMid);

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const s of segs) {
    const p = (s.a.persp + s.b.persp) * 0.5;
    const ds = 0.8 + 0.24 * Math.max(-1, Math.min(1, s.zMid / Math.max(R, 1)));
    ctx.beginPath();
    ctx.moveTo(s.a.x, s.a.y);
    ctx.lineTo(s.b.x, s.b.y);
    ctx.lineWidth = W * p;
    ctx.strokeStyle = `rgb(${Math.min(255, Math.round(s.a.rgb[0] * ds))},${Math.min(
      255,
      Math.round(s.a.rgb[1] * ds)
    )},${Math.min(255, Math.round(s.a.rgb[2] * ds))})`;
    ctx.stroke();

    const la = 0.5 + 0.5 * (-s.a.nx * 0.62 - s.a.ny * 0.78);
    ctx.beginPath();
    ctx.moveTo(s.a.x - size * 0.015 * p, s.a.y - size * 0.019 * p);
    ctx.lineTo(s.b.x - size * 0.015 * p, s.b.y - size * 0.019 * p);
    ctx.lineWidth = W * 0.4 * p;
    ctx.strokeStyle = `rgba(245,252,255,${Math.min(0.38, 0.08 + 0.26 * la).toFixed(3)})`;
    ctx.stroke();
  }
}

const activeCanvases = new Set<HTMLCanvasElement>();
let rafId: number | null = null;
let lastTs = 0;
let elapsed = 0;

function orbLoop(now: number) {
  if (activeCanvases.size === 0) {
    rafId = null;
    return;
  }
  const dt = Math.min(now - (lastTs || now), 80);
  lastTs = now;
  if (!document.hidden) {
    elapsed = (elapsed + dt) % 8000;
    const phase = elapsed / 8000;
    for (const canvas of Array.from(activeCanvases)) {
      if (!canvas.isConnected) {
        activeCanvases.delete(canvas);
        continue;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const size = canvas.clientWidth || 44;
      const px = Math.round(size * dpr);
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = px;
        canvas.height = px;
      }
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderOrb(ctx, size, phase);
      }
    }
  }
  rafId = requestAnimationFrame(orbLoop);
}

function registerOrbCanvas(canvas: HTMLCanvasElement) {
  activeCanvases.add(canvas);
  if (rafId === null) {
    lastTs = performance.now();
    rafId = requestAnimationFrame(orbLoop);
  }
  return () => {
    activeCanvases.delete(canvas);
  };
}

function OrbCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return registerOrbCanvas(canvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}

const CHATBOT_CSS = `
  #ai-chatbot-root, #ai-chatbot-root * {
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
  }

  .cb-launcher {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 9998;
    width: 56px;
    height: 56px;
    border-radius: 9999px;
    border: 0;
    padding: 0;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s ease;
  }
  .cb-launcher:hover { transform: scale(1.1); }
  .cb-launcher:active { transform: scale(0.95); }
  .cb-launcher.is-open {
    width: 46px;
    height: 46px;
    background: #0d0d0d;
    color: #fff;
    border: 1px solid rgba(0, 0, 0, 0.1);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  }

  .cb-dialog {
    position: fixed;
    right: 20px;
    bottom: 76px;
    z-index: 9999;
    width: min(410px, calc(100vw - 24px));
    height: min(590px, calc(100dvh - 96px));
    border-radius: 24px;
    border: 1px solid rgba(0, 0, 0, 0.09);
    background: #ffffff;
    box-shadow: 0 22px 64px rgba(0, 0, 0, 0.18);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    color: #0d0d0d;
  }

  .cb-header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 14px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    background: #ffffff;
  }
  .cb-header-left {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .cb-icon-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: 0;
    background: transparent;
    color: #5d5d5d;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .cb-icon-btn:hover {
    background: #f4f4f4;
    color: #0d0d0d;
  }
  .cb-title {
    margin: 0;
    font-size: 14.5px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: #0d0d0d;
    line-height: 1.2;
  }
  .cb-subtitle {
    margin: 0;
    font-size: 11px;
    color: #6e6e80;
    line-height: 1.2;
  }

  .cb-body {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    gap: 18px;
    scrollbar-width: thin;
  }

  .cb-welcome {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 100%;
    gap: 20px;
    padding: 8px 0;
  }
  .cb-welcome-top {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 16px 8px 0;
  }
  .cb-welcome-orb {
    width: 44px;
    height: 44px;
    margin-bottom: 12px;
  }
  #ai-chatbot-root .cb-welcome h2 {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #0d0d0d;
    line-height: 1.25;
  }
  .cb-welcome p {
    margin: 8px 0 0;
    font-size: 13.5px;
    line-height: 1.6;
    color: #5d5d5d;
    max-width: 330px;
  }
  .cb-prompts-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    padding-top: 8px;
  }
  .cb-prompt-card {
    border-radius: 16px;
    border: 1px solid rgba(0, 0, 0, 0.09);
    background: #ffffff;
    padding: 10px 14px;
    text-align: left;
    font-size: 12.5px;
    font-weight: 500;
    color: #2f2f2f;
    cursor: pointer;
    line-height: 1.35;
    transition: background 0.15s ease;
  }
  .cb-prompt-card:hover { background: #f7f7f8; }

  .cb-msg-user-wrap {
    display: flex;
    justify-content: flex-end;
  }
  .cb-msg-user {
    max-width: 82%;
    border-radius: 20px;
    background: #f4f4f4;
    padding: 10px 16px;
    font-size: 14px;
    line-height: 1.55;
    color: #0d0d0d;
    white-space: pre-line;
  }
  .cb-msg-bot-wrap {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .cb-bot-avatar {
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    border-radius: 9999px;
    border: 1px solid rgba(0, 0, 0, 0.08);
    background: #ffffff;
    padding: 2px;
    margin-top: 2px;
  }
  .cb-msg-bot-content {
    flex: 1;
    min-width: 0;
  }
  .cb-msg-bot-text {
    font-size: 14px;
    line-height: 1.65;
    color: #0d0d0d;
    white-space: pre-line;
  }

  .cb-links {
    margin-top: 10px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
  }
  .cb-msg-bot-content .cb-links {
    justify-content: flex-start;
  }
  .cb-link-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 9999px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    background: #f7f7f8;
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 500;
    color: #0d0d0d;
    text-decoration: none;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .cb-link-pill:hover { background: #ececef; }

  .cb-copy-btn {
    margin-top: 6px;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 0;
    background: transparent;
    color: #8f8f8f;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .cb-copy-btn:hover {
    background: #f4f4f4;
    color: #0d0d0d;
  }

  .cb-dots {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 8px 0;
  }
  .cb-dots span {
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    background: #8f8f8f;
    animation: cbBounce 1s infinite ease-in-out;
  }
  .cb-dots span:nth-child(2) { animation-delay: 0.15s; }
  .cb-dots span:nth-child(3) { animation-delay: 0.3s; }
  @keyframes cbBounce {
    0%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-5px); }
  }

  .cb-quick-strip {
    flex-shrink: 0;
    background: #ffffff;
    padding: 4px 14px 8px;
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .cb-quick-strip::-webkit-scrollbar { display: none; }
  .cb-quick-chip {
    flex-shrink: 0;
    border-radius: 9999px;
    border: 1px solid rgba(0, 0, 0, 0.09);
    background: #f7f7f8;
    padding: 4px 12px;
    font-size: 11.5px;
    font-weight: 500;
    color: #2f2f2f;
    cursor: pointer;
  }
  .cb-quick-chip:hover { background: #ececef; }

  .cb-composer-wrap {
    flex-shrink: 0;
    background: #ffffff;
    padding: 4px 14px 10px;
  }
  .cb-composer {
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 26px;
    border: 1px solid rgba(0, 0, 0, 0.12);
    background: rgba(244, 244, 244, 0.75);
    padding: 6px 8px 6px 16px;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .cb-composer:focus-within {
    background: #ffffff;
    border-color: rgba(0, 0, 0, 0.25);
  }
  #ai-chatbot-root .cb-input {
    flex: 1;
    min-width: 0;
    border: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    font-size: 14px;
    color: #0d0d0d;
    outline: none !important;
    padding: 6px 0;
  }
  #ai-chatbot-root .cb-input::placeholder { color: #8f8f8f; }
  .cb-send {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 9999px;
    border: 0;
    background: #0d0d0d;
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .cb-send:disabled {
    background: #d7d7d7;
    cursor: default;
  }
  .cb-send:not(:disabled):hover { background: #2f2f2f; }
  .cb-footer {
    margin: 6px 0 0;
    text-align: center;
    font-size: 10.5px;
    color: #8f8f8f;
  }

  @media (max-width: 640px) {
    .cb-launcher { right: 12px; bottom: 12px; width: 48px; height: 48px; }
    .cb-launcher.is-open { width: 40px; height: 40px; }
    .cb-dialog { right: 12px; bottom: 62px; }
  }
`;

export default function AiChatbotWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: WELCOME_TEXT,
      links: WELCOME_LINKS,
    },
  ]);

  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (pathname && (pathname.startsWith("/reels") || pathname.startsWith("/admin"))) {
    return null;
  }

  const SYSTEM_PROMPT = `You are Hare Krishna Dehradun Movement AI, an official spiritual assistant and temple guide for Hare Krishna Movement Dehradun.
Always begin your answer with 'Hare Krishna!'.
Key Temple Info:
- Address: ${ADDRESS_SHORT}
- Contacts: ${CONTACT_NUMBERS.map((c) => `${c.name} (${c.number})`).join(", ")}
- Email: ${EMAIL_ADDRESS}
- Programs: Gau Seva (Gaushala), Annadana Seva, Child Annadana Seva, Ekadashi Seva, Book Distribution (Bhagavad-gita), 80G Tax Exemption, Youth Programs (FOLK), Monkhood Program.
- Temple Timings: Currently being updated.
Answer concise, warm, and uplifting responses (2-4 sentences) based on Srila Prabhupada's teachings and Vedic wisdom.`;

  const fetchAiReply = async (userQuery: string): Promise<string> => {
    try {
      const response = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userQuery },
          ],
          model: "openai",
        }),
      });
      if (response.ok) {
        const data = await response.text();
        if (data && data.trim()) return data.trim();
      }
    } catch (e) {
      console.error("AI API call error:", e);
    }
    return "Hare Krishna! Thank you for reaching out to Hare Krishna Movement Dehradun. How may we assist your spiritual journey or seva today ?";
  };

  const handleSendMessage = async (raw?: string) => {
    const text = (raw ?? inputText).trim();
    if (!text || isSending) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!raw) setInputText("");
    setIsSending(true);

    try {
      const queryLower = text.toLowerCase();
      const localMatch = KNOWLEDGE_BASE.find((item) =>
        item.keywords.some((kw) => queryLower.includes(kw))
      );

      let answerText = "";
      let links = localMatch?.links;

      if (localMatch) {
        answerText = localMatch.answer;
        await new Promise((resolve) => setTimeout(resolve, 300));
      } else {
        answerText = await fetchAiReply(text);
        links = [
          { label: "Contact Info", query: "Contact Info" },
          { label: "Explore Seva Opportunities", href: "/donate" },
        ];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: "b-" + Date.now(),
          sender: "bot",
          text: answerText,
          links,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: WELCOME_TEXT,
        links: WELCOME_LINKS,
      },
    ]);
  };

  const handleCopy = (msg: ChatMessage) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(msg.text).then(() => {
      setCopiedId(msg.id);
      setTimeout(() => {
        setCopiedId((cur) => (cur === msg.id ? null : cur));
      }, 1400);
    });
  };

  const renderLinks = (links?: QuickLink[]) => {
    if (!links || links.length === 0) return null;
    const arrowUpRight = (
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6e6e80"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 7h10v10M7 17 17 7" />
      </svg>
    );

    return (
      <div className="cb-links">
        {links.map((link, idx) =>
          link.query ? (
            <button
              key={idx}
              type="button"
              className="cb-link-pill"
              onClick={() => handleSendMessage(link.query)}
            >
              <span>{link.label}</span>
              {arrowUpRight}
            </button>
          ) : (
            <Link
              key={idx}
              href={link.href || "/"}
              className="cb-link-pill"
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={() => setIsOpen(false)}
            >
              <span>{link.label}</span>
              {arrowUpRight}
            </Link>
          )
        )}
      </div>
    );
  };

  const isWelcome =
    messages.length === 1 && messages[0].sender === "bot" && !isSending;

  return (
    <div id="ai-chatbot-root">
      <style dangerouslySetInnerHTML={{ __html: CHATBOT_CSS }} />

      {/* ── CHATBOT DIALOG ── */}
      {isOpen && (
        <div
          className="cb-dialog"
          role="dialog"
          aria-label="Hare Krishna AI Assistant"
        >
          {/* Header */}
          <header className="cb-header">
            <div className="cb-header-left">
              <button
                type="button"
                className="cb-icon-btn"
                title="New chat"
                aria-label="New conversation"
                onClick={handleReset}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
                </svg>
              </button>
              <div>
                <p className="cb-title">Hare Krishna Movement AI</p>
                <p className="cb-subtitle">24/7 Temple &amp; Seva Concierge</p>
              </div>
            </div>
            <button
              type="button"
              className="cb-icon-btn"
              title="Close chat"
              aria-label="Close chatbot"
              onClick={() => setIsOpen(false)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          {/* Chat Body */}
          <div className="cb-body" ref={bodyRef}>
            {isWelcome ? (
              <div className="cb-welcome">
                <div className="cb-welcome-top">
                  <div className="cb-welcome-orb">
                    <OrbCanvas />
                  </div>
                  <h2>What can I help with ?</h2>
                  <p>{messages[0].text}</p>
                  {renderLinks(messages[0].links)}
                </div>

                <div className="cb-prompts-grid">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="cb-prompt-card"
                      onClick={() => handleSendMessage(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) =>
                  msg.sender === "user" ? (
                    <div key={msg.id} className="cb-msg-user-wrap">
                      <div className="cb-msg-user">{msg.text}</div>
                    </div>
                  ) : (
                    <div key={msg.id} className="cb-msg-bot-wrap">
                      <div className="cb-bot-avatar">
                        <OrbCanvas />
                      </div>
                      <div className="cb-msg-bot-content">
                        <div className="cb-msg-bot-text">{msg.text}</div>
                        {renderLinks(msg.links)}
                        <button
                          type="button"
                          className="cb-copy-btn"
                          title="Copy"
                          onClick={() => handleCopy(msg)}
                        >
                          {copiedId === msg.id ? (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#10a37f"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          ) : (
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect width="14" height="14" x="8" y="8" rx="2" />
                              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  )
                )}

                {isSending && (
                  <div className="cb-msg-bot-wrap">
                    <div className="cb-bot-avatar">
                      <OrbCanvas />
                    </div>
                    <div className="cb-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Quick Strip (shown once conversation begins) */}
          {!isWelcome && QUICK_PROMPTS.length > 0 && (
            <div className="cb-quick-strip">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="cb-quick-chip"
                  onClick={() => handleSendMessage(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Composer */}
          <div className="cb-composer-wrap">
            <form
              className="cb-composer"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
            >
              <input
                ref={inputRef}
                className="cb-input"
                type="text"
                autoComplete="off"
                placeholder="Ask Hare Krishna AI..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button
                className="cb-send"
                type="submit"
                disabled={!inputText.trim() || isSending}
                aria-label="Send message"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 7-7 7 7M12 19V5" />
                </svg>
              </button>
            </form>
            <p className="cb-footer">
              Verxel Infinity AI by Kalyan
            </p>
          </div>
        </div>
      )}

      {/* ── FLOATING ORB LAUNCHER ── */}
      <button
        type="button"
        className={`cb-launcher${isOpen ? " is-open" : ""}`}
        aria-label={
          isOpen ? "Close Hare Krishna Movement AI" : "Open Hare Krishna Movement AI"
        }
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <OrbCanvas />
        )}
      </button>
    </div>
  );
}
