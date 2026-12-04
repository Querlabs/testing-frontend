
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Footer from "../footer";
import TopNav from "../topnav";

export const metadata = {
  title: "Performance Analytics | InterCracks",
  description:
    "Explore candidate performance, assessment insights and interview analytics with InterCracks.",
};

const Arrow = ({ className = "h-5 w-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const UpRight = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const SectionLabel = ({ children }) => (
  <div className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-indigo-600">
    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
    {children}
  </div>
);

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* --------------------------------------------------
   ANIMATED LINE GRAPH
-------------------------------------------------- */

function AnimatedLineGraph() {
  const [active, setActive] = useState(5);

  const points = [
    [0, 155],
    [55, 140],
    [110, 150],
    [165, 105],
    [220, 120],
    [275, 85],
    [330, 98],
    [385, 55],
    [440, 73],
    [495, 35],
    [550, 48],
    [600, 18],
  ];

  const path = points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");

  return (
    <div className="relative">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-900">Performance trajectory</p>
          <p className="mt-1 text-[10px] text-slate-400">Candidate score movement · Illustrative data</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-[10px] font-semibold text-indigo-700">
          <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
          Live visualization
        </div>
      </div>

      <div className="relative h-[220px] w-full">
        <svg viewBox="0 0 600 190" className="h-full w-full overflow-visible" preserveAspectRatio="none">
          {[20, 60, 100, 140, 180].map((y) => (
            <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#E8EAF2" strokeDasharray="4 6" />
          ))}

          <defs>
            <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="190" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366F1" stopOpacity=".25" />
              <stop offset="1" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={`${path} L 600 190 L 0 190 Z`} fill="url(#lineFill)" />

          <path
            d={path}
            fill="none"
            stroke="#6366F1"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="line-draw"
          />

          {points.map(([x, y], i) => (
            <g key={i} className="graph-point" style={{ animationDelay: `${i * 100}ms` }}>
              <circle cx={x} cy={y} r="9" fill="#6366F1" opacity=".12" />
              <circle
                cx={x}
                cy={y}
                r={active === i ? 5 : 3}
                fill="#6366F1"
                stroke="white"
                strokeWidth="2"
                onMouseEnter={() => setActive(i)}
                className="cursor-pointer transition-all"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-2 flex justify-between text-[9px] text-slate-400">
        {["01 Dec", "05 Dec", "10 Dec", "15 Dec", "20 Dec", "25 Dec", "30 Dec"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------
   ANIMATED BAR CHART
-------------------------------------------------- */

function AnimatedBarChart() {
  const data = [
    { label: "Mon", value: 42 },
    { label: "Tue", value: 68 },
    { label: "Wed", value: 53 },
    { label: "Thu", value: 82 },
    { label: "Fri", value: 62 },
    { label: "Sat", value: 94 },
    { label: "Sun", value: 76 },
  ];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-slate-900">Weekly activity</p>
          <p className="mt-1 text-[10px] text-slate-400">Illustrative completed evaluations</p>
        </div>
        <span className="rounded-lg bg-slate-100 px-3 py-2 text-[10px] font-semibold text-slate-500">
          7 DAYS
        </span>
      </div>

      <div className="flex h-[210px] items-end gap-3 border-b border-slate-200 px-1">
        {data.map((item, i) => (
          <div key={item.label} className="group flex h-full flex-1 flex-col items-center justify-end">
            <div className="mb-2 text-[9px] font-semibold text-slate-500 opacity-0 transition-opacity group-hover:opacity-100">
              {item.value}
            </div>
            <div
              className="bar-grow w-full max-w-[38px] rounded-t-lg bg-gradient-to-t from-indigo-700 to-violet-400 transition-all duration-300 group-hover:brightness-110"
              style={{
                "--bar-height": `${item.value}%`,
                animationDelay: `${i * 110}ms`,
              }}
            />
            <span className="mt-3 text-[9px] text-slate-400">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------
   ANIMATED CIRCULAR GAUGE
-------------------------------------------------- */

function CircularGauge({ value = 78, label = "Performance index" }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setProgress(value), 300);
    return () => clearTimeout(timeout);
  }, [value]);

  const circumference = 2 * Math.PI * 65;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative h-[190px] w-[190px]">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
          <circle cx="80" cy="80" r="65" fill="none" stroke="#E9EAF4" strokeWidth="11" />
          <circle
            cx="80"
            cy="80"
            r="65"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress / 100)}
            className="gauge-progress"
          />
          <defs>
            <linearGradient id="gaugeGradient">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold tracking-tight text-slate-950">{progress}%</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-widest text-slate-400">Index</span>
        </div>
      </div>
      <p className="mt-1 text-xs font-semibold text-slate-700">{label}</p>
      <p className="mt-1 text-[10px] text-slate-400">Illustrative value</p>
    </div>
  );
}

/* --------------------------------------------------
   ANIMATED SCORE DISTRIBUTION
-------------------------------------------------- */

function ScoreDistribution() {
  const segments = [
    { label: "0–40", value: 18, color: "bg-violet-300" },
    { label: "40–60", value: 28, color: "bg-indigo-400" },
    { label: "60–80", value: 34, color: "bg-blue-500" },
    { label: "80–100", value: 20, color: "bg-sky-400" },
  ];

  return (
    <div>
      <div className="mb-7">
        <p className="text-sm font-bold text-slate-900">Score distribution</p>
        <p className="mt-1 text-[10px] text-slate-400">Illustrative candidate score ranges</p>
      </div>

      <div className="flex h-4 overflow-hidden rounded-full bg-slate-100">
        {segments.map((segment, i) => (
          <div
            key={segment.label}
            className={`${segment.color} distribution-grow`}
            style={{
              "--segment-width": `${segment.value}%`,
              animationDelay: `${i * 180}ms`,
            }}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {segments.map((segment) => (
          <div key={segment.label} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-sm ${segment.color}`} />
            <div>
              <p className="text-xs font-semibold text-slate-800">{segment.label}</p>
              <p className="text-[10px] text-slate-400">{segment.value}% illustrative</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------
   SKILL RADAR
-------------------------------------------------- */

function SkillRadar() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  const values = [0.86, 0.67, 0.78, 0.58, 0.9];
  const center = 150;
  const radius = 100;

  const getPoint = (value, index) => {
    const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
    return [
      center + Math.cos(angle) * radius * value,
      center + Math.sin(angle) * radius * value,
    ];
  };

  const polygon = values
    .map((value, index) => {
      const [x, y] = getPoint(animated ? value : 0.02, index);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 300 300" className="w-full max-w-[320px]">
        {[0.25, 0.5, 0.75, 1].map((scale) => {
          const pts = values.map((_, i) => {
            const [x, y] = getPoint(scale, i);
            return `${x},${y}`;
          }).join(" ");
          return <polygon key={scale} points={pts} fill="none" stroke="#E5E7EB" strokeWidth="1" />;
        })}

        {values.map((_, i) => {
          const [x, y] = getPoint(1, i);
          return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="#E5E7EB" />;
        })}

        <polygon points={polygon} fill="#6366F1" fillOpacity=".18" stroke="#6366F1" strokeWidth="2.5" className="radar-fill" />

        {values.map((value, i) => {
          const [x, y] = getPoint(animated ? value : 0.02, i);
          return <circle key={i} cx={x} cy={y} r="4" fill="#6366F1" stroke="white" strokeWidth="2" />;
        })}

        {["Technical", "Problem solving", "Communication", "Adaptability", "Domain"].map((label, i) => {
          const [x, y] = getPoint(1.3, i);
          return (
            <text key={label} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="#64748B">
              {label}
            </text>
          );
        })}
      </svg>
      <p className="mt-2 text-[10px] text-slate-400">Illustrative skill profile</p>
    </div>
  );
}

/* --------------------------------------------------
   MAIN PAGE
-------------------------------------------------- */

export default function PerformanceAnalyticsPage() {
  const [activeTab, setActiveTab] = useState("Assessment");

  const tabs = ["Assessment", "Interview", "Overall"];

  return (
    <main className="overflow-hidden bg-white text-slate-900">
        <TopNav/>
      <style jsx global>{`
        @keyframes drawLine {
          from { stroke-dasharray: 1200; stroke-dashoffset: 1200; }
          to { stroke-dasharray: 1200; stroke-dashoffset: 0; }
        }

        @keyframes growBar {
          from { height: 0; }
          to { height: var(--bar-height); }
        }

        @keyframes growSegment {
          from { width: 0; }
          to { width: var(--segment-width); }
        }

        @keyframes fadePoint {
          from { opacity: 0; transform: scale(.4); }
          to { opacity: 1; transform: scale(1); }
        }

        .line-draw {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: drawLine 2.4s cubic-bezier(.22,.61,.36,1) forwards;
        }

        .graph-point {
          opacity: 0;
          transform-origin: center;
          animation: fadePoint .5s ease forwards;
        }

        .bar-grow {
          height: 0;
          animation: growBar 1s cubic-bezier(.2,.7,.2,1) forwards;
        }

        .distribution-grow {
          width: 0;
          animation: growSegment 1s cubic-bezier(.2,.7,.2,1) forwards;
        }

        .gauge-progress {
          transition: stroke-dashoffset 1.7s cubic-bezier(.22,.61,.36,1);
        }

        .radar-fill {
          transition: all 1.5s cubic-bezier(.22,.61,.36,1);
        }

        @media (prefers-reduced-motion: reduce) {
          .line-draw, .graph-point, .bar-grow, .distribution-grow {
            animation: none !important;
            opacity: 1;
          }
          .gauge-progress, .radar-fill {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#EEF0FA]">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(99,102,241,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,.12)_1px,transparent_1px)] [background-size:52px_52px]" />
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-indigo-300/30" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10 lg:pb-32 lg:pt-28">
          <div className="grid items-center gap-16 lg:grid-cols-[.85fr_1.15fr]">
            <div className="max-w-xl">
              <SectionLabel>Performance observatory</SectionLabel>

              <p className="mb-5 font-mono text-[10px] font-bold tracking-[.25em] text-indigo-500">
                DATA / PATTERNS / INSIGHTS
              </p>

              <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-.06em] text-[#11152E] sm:text-6xl lg:text-[76px]">
                See beyond
                <br />
                <span className="text-indigo-600">the score.</span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
                Discover the patterns behind candidate performance. Explore
                assessment results, interview outcomes and skill-level
                insights through meaningful analytics.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="group inline-flex items-center gap-3 rounded-xl bg-[#11152E] px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-indigo-700">
                  Explore Analytics <UpRight />
                </Link>
                <Link href="/platform" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-indigo-700">
                  Explore platform <Arrow />
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-3 border-t border-indigo-200/70 pt-6">
                <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600" />
                <p className="text-xs text-slate-500">
                  One performance picture. Multiple perspectives.
                </p>
              </div>
            </div>

            <div className="relative rounded-[24px] border border-white/80 bg-white p-5 shadow-[0_35px_100px_-35px_rgba(49,46,129,.35)] sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">Analytics dashboard</p>
                  <p className="mt-1 text-[10px] text-slate-400">Illustrative data visualization</p>
                </div>
                <span className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-[10px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Visual preview
                </span>
              </div>

              <div className="grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-5">
                {[
                  ["248", "Candidates"],
                  ["76.8", "Avg. score"],
                  ["192", "Completed"],
                ].map(([value, label]) => (
                  <div key={label} className="px-3">
                    <p className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{value}</p>
                    <p className="mt-1 text-[10px] text-slate-400">{label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <AnimatedLineGraph />
              </div>

              <div className="mt-7 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <ScoreDistribution />
                <CircularGauge value={78} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 sm:py-32">
        <Reveal className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <div>
            <SectionLabel>Beyond individual scores</SectionLabel>
            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">
              A score is a number.{" "}
              <span className="text-slate-400">Performance is a story.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-slate-500">
              Individual results show only one moment in the candidate
              journey. Patterns across assessments, interviews and skill
              observations can reveal a much broader perspective.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-500">
              Performance Analytics brings available evaluation information
              into a structured view, helping teams explore trends and
              understand outcomes.
            </p>
          </div>
        </Reveal>
      </section>

      {/* GRAPH STUDIO */}
      <section className="bg-[#F5F6FC] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Performance graph studio</SectionLabel>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-.05em] text-slate-950 sm:text-5xl">
                Make every data point tell a story.
              </h2>
              <p className="max-w-sm text-sm leading-7 text-slate-500">
                Different visual perspectives help reveal trends, distribution
                and candidate skill patterns.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
            <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <AnimatedLineGraph />
            </Reveal>

            <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <CircularGauge value={84} label="Evaluation overview" />
              <div className="mt-7 border-t border-slate-100 pt-5">
                <p className="text-xs font-bold text-slate-900">Performance dimensions</p>
                <div className="mt-4 space-y-4">
                  {[
                    ["Technical skills", 86],
                    ["Problem solving", 72],
                    ["Communication", 68],
                  ].map(([name, value]) => (
                    <div key={name}>
                      <div className="mb-2 flex justify-between text-[10px]">
                        <span className="text-slate-500">{name}</span>
                        <span className="font-semibold text-slate-800">{value}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <AnimatedBarChart />
            </Reveal>

            <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5">
                <p className="text-sm font-bold text-slate-900">Skill profile</p>
                <p className="mt-1 text-[10px] text-slate-400">Illustrative skill comparison</p>
              </div>
              <SkillRadar />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ANALYTICS DIMENSIONS */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Multiple performance dimensions</SectionLabel>
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">
              Different signals. One clearer picture.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Assessment analytics",
                description: "Understand assessment outcomes, score distributions and candidate performance across available evaluations.",
              },
              {
                number: "02",
                title: "Interview analytics",
                description: "Explore interview-related evaluation outcomes and performance observations across the candidate journey.",
              },
              {
                number: "03",
                title: "Skill-level insights",
                description: "Organize available skill observations to understand strengths and areas that may need further evaluation.",
              },
            ].map((item) => (
              <Reveal key={item.number} className="border-t border-slate-200 pt-7">
                <span className="font-mono text-xs text-indigo-600">{item.number}</span>
                <h3 className="mt-7 text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-500">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PERFORMANCE VIEW */}
      <section className="overflow-hidden bg-[#0B1025] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Explore performance dimensions</SectionLabel>
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">
              One platform. Different performance lenses.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Switch between different evaluation perspectives to explore how
              performance information can be organized.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-5 py-3 text-xs font-semibold transition-all ${
                  activeTab === tab
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                    : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-10 rounded-2xl border border-white/10 bg-white/[.035] p-6 sm:p-10 lg:grid-cols-[.7fr_1.3fr]">
            <div className="flex flex-col justify-center">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-indigo-300">
                {activeTab} view
              </p>
              <h3 className="mt-4 text-3xl font-semibold">
                {activeTab === "Assessment"
                  ? "Assessment performance"
                  : activeTab === "Interview"
                    ? "Interview performance"
                    : "Overall performance"}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                {activeTab === "Assessment"
                  ? "Explore assessment results, candidate score patterns and evaluation outcomes."
                  : activeTab === "Interview"
                    ? "Explore interview-related evaluation information and candidate performance observations."
                    : "Bring multiple evaluation perspectives together for a broader view of candidate performance."}
              </p>
              <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-blue-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                Illustrative visualization
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm font-bold text-slate-900">{activeTab} overview</p>
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-[10px] text-slate-500">VISUAL DATA</span>
              </div>
              <AnimatedBarChart />
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionLabel>From information to insight</SectionLabel>
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">
              The journey behind meaningful analytics.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {[
              ["01", "Collect", "Bring available assessment and interview data together."],
              ["02", "Organize", "Structure results across candidates and evaluation dimensions."],
              ["03", "Visualize", "Explore patterns through charts, trends and comparisons."],
              ["04", "Understand", "Use performance insights to support informed decisions."],
            ].map(([number, title, description], i) => (
              <Reveal key={number} className="relative border-t border-slate-200 pt-7">
                <span className="font-mono text-xs text-indigo-600">{number} / 04</span>
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
                {i !== 3 && (
                  <div className="absolute right-0 top-[-5px] hidden h-2.5 w-2.5 rounded-full bg-indigo-500 md:block" />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5F6FA] py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
          <div>
            <SectionLabel>Questions, answered</SectionLabel>
            <h2 className="text-4xl font-semibold tracking-[-.05em] text-slate-950 sm:text-5xl">
              Understand performance analytics.
            </h2>
          </div>
          <div>
            {[
              ["What is Performance Analytics?", "It is an analytics layer designed to organize and understand candidate performance information across assessment and interview evaluation dimensions."],
              ["What information can be analyzed?", "Depending on available product data, this may include assessment results, interview outcomes, score distributions and skill-level observations."],
              ["Can I compare candidate performance?", "Structured data can support comparisons across relevant candidates, groups and evaluation dimensions where the information is available."],
              ["Are the graphs on this page live product data?", "No. These are illustrative animated visualizations created to demonstrate the page design, not live candidate analytics."],
              ["Does analytics replace candidate evaluation?", "No. Analytics should support the broader candidate evaluation process, not replace human judgement."],
            ].map(([question, answer]) => (
              <details key={question} className="group border-b border-slate-200 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-slate-900">
                  {question}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#090D20] py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(49,46,129,.42),transparent_48%),radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,.22),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <SectionLabel>Make data meaningful</SectionLabel>
          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-.055em] sm:text-6xl">
            Don't just collect data.
            <span className="text-blue-300"> Understand performance.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            Discover how InterCracks brings candidate intelligence,
            assessments and interviews into one connected ecosystem.
          </p>

          <div className="mt-12 grid gap-4 border-b border-white/10 pb-12 sm:grid-cols-2">
            {/* <Link
              href="/contact"
              className="group flex min-h-[158px] items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(99,102,241,.6)] sm:p-9"
            >
              <span className="max-w-[210px] text-xl font-bold leading-tight sm:text-2xl">
                Explore Performance Analytics
              </span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center transition-transform duration-300 group-hover:translate-x-2 sm:h-16 sm:w-16">
                <Arrow className="h-10 w-10 stroke-[2.2] sm:h-12 sm:w-12" />
              </span>
            </Link>

            <Link
              href="/platform"
              className="group flex min-h-[158px] items-center justify-between gap-5 rounded-2xl border border-white/15 bg-white/[.035] p-7 transition-all duration-300 hover:border-blue-400/50 hover:bg-white/[.07] sm:p-9"
            >
              <span className="text-base font-semibold sm:text-lg">Explore InterCracks Platform</span>
              <Arrow className="h-6 w-6 shrink-0 text-slate-400 transition-all group-hover:translate-x-2 group-hover:text-white" />
            </Link> */}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">Performance Analytics · InterCracks</p>
            <Link href="/platform" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white">
              Back to platform <UpRight />
            </Link>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
