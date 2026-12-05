"use client";

import { useEffect, useState } from "react";

const includedFeatures = [
  {
    id: "resume",
    number: "01",
    title: "Resume Intelligence",
    short: "Turn your resume into a career advantage.",
    description:
      "Go beyond a basic resume review. Understand how your experience, skills and projects come together to tell your professional story.",
    features: [
      "AI-powered resume analysis",
      "Skill and experience extraction",
      "Structured candidate profile",
      "Resume-based preparation context",
    ],
    tag: "PREINTEL ENGINE",
    icon: "◈",
  },
  {
    id: "assessment",
    number: "02",
    title: "Technical Assessments",
    short: "Test your knowledge. Find your gaps.",
    description:
      "Challenge your technical knowledge through structured multiple-choice assessments designed to help you understand your preparation level.",
    features: [
      "Role-oriented MCQ assessments",
      "Structured assessment experience",
      "Performance summaries",
      "Topic-wise practice opportunities",
    ],
    tag: "ASSESSMENT ENGINE",
    icon: "⌘",
  },
  {
    id: "interview",
    number: "03",
    title: "AI Interview Engine",
    short: "Practice conversations that challenge you.",
    description:
      "Experience a structured AI-powered interview that uses your profile and preparation context to create a more relevant practice session.",
    features: [
      "AI-powered text interviews",
      "Resume and job-description context",
      "Dynamic follow-up questions",
      "Multi-phase interview flow",
    ],
    tag: "INTERVIEW ENGINE",
    icon: "⌁",
  },
  {
    id: "analytics",
    number: "04",
    title: "Performance Analytics",
    short: "Make every practice session count.",
    description:
      "Review your available assessment and interview results to understand your progress and identify where you can focus next.",
    features: [
      "Assessment performance overview",
      "Interview result insights",
      "Progress tracking",
      "Preparation history",
    ],
    tag: "ANALYTICS ENGINE",
    icon: "↗",
  },
];

const typingLines = [
  "Everything you need to prepare.",
  "Everything you need to improve.",
  "Everything you need to move forward.",
];

function TypewriterText({ text, speed = 48 }) {
  const [displayed, setDisplayed] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setFinished(false);

    let index = 0;

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(interval);
        setFinished(true);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      <span
        className={`ml-1 inline-block h-[0.85em] w-[3px] translate-y-[2px] rounded-full bg-blue-400 ${
          finished ? "animate-pulse" : "animate-pulse"
        }`}
      />
    </span>
  );
}

export default function WhatsIncluded() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [headlineIndex, setHeadlineIndex] = useState(0);

  const active = includedFeatures[activeFeature];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % typingLines.length);
    }, 4800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#F5F8FE] px-5 py-24 sm:px-8 lg:py-32">
      {/* Background details */}
      <div className="pointer-events-none absolute -left-40 top-40 h-[450px] w-[450px] rounded-full bg-blue-200/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-indigo-200/20 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            <span className="text-[9px] font-black uppercase tracking-[2px] text-[#24477E]">
              The InterCrack Ecosystem
            </span>
          </div>

          <h2 className="min-h-[110px] text-4xl font-black leading-[1.12] tracking-[-2px] text-[#0B1733] sm:min-h-[130px] sm:text-6xl lg:text-[72px]">
            <TypewriterText
              key={headlineIndex}
              text={typingLines[headlineIndex]}
              speed={42}
            />
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            One connected preparation ecosystem. Four powerful engines.
            Everything designed to help you approach your next opportunity
            with greater confidence.
          </p>
        </div>

        {/* Main interactive experience */}
        <div className="grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_35px_100px_-45px_rgba(15,35,75,0.3)] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left navigation */}
          <div className="relative overflow-hidden bg-[#0B1733] p-6 sm:p-9 lg:p-11">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-blue-400/10" />
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-blue-400/10" />

            <div className="relative">
              <div className="mb-10 flex items-center justify-between">
                <span className="text-[9px] font-black uppercase tracking-[2px] text-blue-300">
                  What's inside
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] font-bold text-slate-400">
                  04 MODULES
                </span>
              </div>

              <div className="space-y-3">
                {includedFeatures.map((feature, index) => {
                  const isActive = activeFeature === index;

                  return (
                    <button
                      key={feature.id}
                      onClick={() => setActiveFeature(index)}
                      className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-blue-400/50 bg-blue-500/15 shadow-[0_12px_35px_-18px_rgba(59,130,246,0.5)]"
                          : "border-white/[0.07] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      {isActive && (
                        <div className="absolute bottom-0 left-0 top-0 w-1 bg-blue-400" />
                      )}

                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl transition-all ${
                            isActive
                              ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                              : "bg-white/[0.07] text-slate-400 group-hover:text-white"
                          }`}
                        >
                          {feature.icon}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span
                              className={`text-[12px] font-extrabold ${
                                isActive ? "text-white" : "text-slate-300"
                              }`}
                            >
                              {feature.title}
                            </span>

                            <span
                              className={`text-[9px] font-black ${
                                isActive ? "text-blue-300" : "text-slate-600"
                              }`}
                            >
                              {feature.number}
                            </span>
                          </div>

                          <p className="text-[10px] leading-5 text-slate-500">
                            {feature.short}
                          </p>
                        </div>

                        <span
                          className={`text-lg transition-all ${
                            isActive
                              ? "translate-x-0 text-blue-300"
                              : "-translate-x-1 text-slate-600 group-hover:translate-x-0"
                          }`}
                        >
                          →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-slate-500">
                    Your preparation ecosystem
                  </span>
                  <span className="text-[10px] font-bold text-blue-300">
                    01 — 04
                  </span>
                </div>

                <div className="mt-4 flex gap-1.5">
                  {includedFeatures.map((feature, index) => (
                    <div
                      key={feature.id}
                      className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                        index <= activeFeature
                          ? "bg-blue-400"
                          : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right content panel */}
          <div className="relative flex min-h-[540px] flex-col justify-between p-7 sm:p-11 lg:p-14">
            <div>
              <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-[9px] font-black tracking-[1.5px] text-blue-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  {active.tag}
                </span>

                <span className="text-[10px] font-bold tracking-widest text-slate-300">
                  INTERCRACK / {active.number}
                </span>
              </div>

              <div key={active.id}>
                <div className="mb-5 text-5xl font-black tracking-[-3px] text-blue-100 sm:text-6xl">
                  {active.number}
                  <span className="text-blue-500">.</span>
                </div>

                <h3 className="max-w-xl text-3xl font-black leading-tight tracking-[-1.5px] text-[#0B1733] sm:text-4xl">
                  {active.title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
                  {active.description}
                </p>

                <div className="mt-10">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[9px] font-black uppercase tracking-[2px] text-slate-400">
                      Included capabilities
                    </span>
                    <span className="text-[9px] font-bold text-blue-600">
                      {active.features.length} FEATURES
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {active.features.map((item, index) => (
                      <div
                        key={item}
                        className="group flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50/60"
                        style={{
                          animationDelay: `${index * 90}ms`,
                        }}
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-black text-blue-700">
                          ✓
                        </span>

                        <span className="text-[11px] font-bold leading-5 text-slate-600 transition-colors group-hover:text-blue-800">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom navigation */}
            <div className="mt-12 flex items-center justify-between border-t border-slate-100 pt-7">
              <div>
                <span className="block text-[9px] font-black uppercase tracking-[1.5px] text-slate-400">
                  Explore the ecosystem
                </span>
                <span className="mt-1 block text-[10px] font-semibold text-slate-600">
                  Select a module to discover more.
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setActiveFeature(
                      (activeFeature - 1 + includedFeatures.length) %
                        includedFeatures.length
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  aria-label="Previous feature"
                >
                  ←
                </button>

                <button
                  onClick={() =>
                    setActiveFeature(
                      (activeFeature + 1) % includedFeatures.length
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1733] text-white transition-all hover:bg-blue-600"
                  aria-label="Next feature"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <span className="text-[10px] font-bold text-slate-400">
            ONE PLATFORM.
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-blue-400 sm:block" />
          <span className="text-[10px] font-bold text-slate-400">
            FOUR CONNECTED ENGINES.
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-blue-400 sm:block" />
          <span className="text-[10px] font-black text-blue-700">
            ONE CAREER JOURNEY.
          </span>
        </div>
      </div>
    </section>
  );
}