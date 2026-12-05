
"use client";

import { useState, React } from "react";
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
import WhatsIncluded from "./included";
const plans = [
  {
    id: "free",
    number: "01",
    name: "Free",
    tagline: "THE FIRST STEP",
    description: "Get familiar with your preparation journey.",
    monthly: 0,
    yearly: 0,
    features: [
      ["Basic platform access", true],
      ["Resume Intelligence preview", true],
      ["Limited MCQ assessments", true],
      ["Limited interview practice", true],
      ["Advanced analytics", false],
      ["Extended AI interviews", false],
    ],
  },
  {
    id: "starter",
    number: "02",
    name: "Starter",
    tagline: "BUILD YOUR FOUNDATION",
    description: "Build the fundamentals that move your career forward.",
    monthly: 299,
    yearly: 239,
    features: [
      ["Resume Intelligence access", true],
      ["Role-focused preparation", true],
      ["Technical MCQ assessments", true],
      ["Text-based AI interviews", true],
      ["Basic performance insights", true],
      ["Advanced analytics", false],
    ],
  },
  {
    id: "pro",
    number: "03",
    name: "Pro",
    tagline: "THE NEXT LEVEL",
    description:
      "A complete preparation experience for candidates serious about their next move.",
    monthly: 699,
    yearly: 559,
    featured: true,
    features: [
      ["Everything in Starter", true],
      ["Extended resume analysis", true],
      ["More technical assessments", true],
      ["Extended AI interview practice", true],
      ["Detailed performance insights", true],
      ["Preparation progress tracking", true],
    ],
  },
//   {
//     id: "career",
//     number: "04",
//     name: "Career Plus",
//     tagline: "THE COMPLETE JOURNEY",
//     description:
//       "An expanded preparation experience for candidates with ambitious goals.",
//     monthly: 1499,
//     yearly: 1199,
//     features: [
//       ["Everything in Pro", true],
//       ["Highest proposed usage allowance", true],
//       ["Expanded assessment access", true],
//       ["Expanded interview practice", true],
//       ["Advanced progress overview", true],
//       ["Priority support (proposed)", true],
//     ],
//   },
];

const comparison = [
  {
    heading: "RESUME INTELLIGENCE",
    rows: [
      ["Resume analysis", "Preview", "Included", "Extended", "Extended"],
      ["Role-focused insights", "—", "Included", "Included", "Included"],
    ],
  },
  {
    heading: "TECHNICAL ASSESSMENTS",
    rows: [
      ["MCQ assessments", "Limited", "Included", "More access", "Expanded"],
      ["Assessment results", "Basic", "Basic", "Detailed", "Detailed"],
    ],
  },
  {
    heading: "AI INTERVIEW ENGINE",
    rows: [
      ["Text-based interviews", "Limited", "Included", "Extended", "Expanded"],
      ["Interview practice", "Limited", "Included", "Extended", "Expanded"],
    ],
  },
  {
    heading: "PERFORMANCE ANALYTICS",
    rows: [
      ["Progress insights", "—", "Basic", "Detailed", "Advanced"],
      ["Preparation overview", "Basic", "Included", "Included", "Included"],
    ],
  },
];

const faqs = [
  {
    question: "Which plan is right for me?",
    answer:
      "Free is a good place to start. Starter is designed for structured preparation, Pro is for candidates who want a more complete interview preparation experience, and Career Plus is the proposed expanded plan.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "The intended subscription experience will support moving between plans. Final upgrade, downgrade and billing rules will be confirmed before launch.",
  },
  {
    question: "Does InterCrack support coding assessments?",
    answer:
      "The current Technical Assessments experience is based on MCQ assessments. Coding challenges are not currently part of the supported assessment experience.",
  },
  {
    question: "Are voice interviews available?",
    answer:
      "Voice Interviews are in development. The current AI Interview Engine experience is text-based, so voice functionality is not included in these proposed plans.",
  },
  {
    question: "Can I start without paying?",
    answer:
      "Yes. The proposed Free plan provides access to selected platform capabilities so you can explore InterCrack before choosing a paid plan.",
  },
  {
    question: "Are these final subscription prices?",
    answer:
      "No. These are indicative prices for planning and design purposes. Final pricing, usage limits and subscription terms will be confirmed after reviewing platform costs and the business model.",
  },
];

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ included = true }) {
  return (
    <span
      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
        included
          ? "bg-emerald-50 text-emerald-600"
          : "bg-slate-100 text-slate-400"
      }`}
    >
      {included ? (
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none">
          <path
            d="m4 10 4 4 8-8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <span className="text-xs">−</span>
      )}
    </span>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M7 7l10 10M17 7 7 17"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionNumber({ children, light = false }) {
  return (
    <div
      className={`flex items-center gap-3 text-[10px] font-extrabold tracking-[2px] ${
        light ? "text-blue-300" : "text-blue-600"
      }`}
    >
      <span>{children}</span>
      <span
        className={`h-px w-10 ${light ? "bg-blue-300/50" : "bg-blue-600/40"}`}
      />
    </div>
  );
}

function PlanCard({ plan, annual, active, onSelect }) {
  const price = annual ? plan.yearly : plan.monthly;
  const saving = plan.monthly
    ? Math.round((1 - plan.yearly / plan.monthly) * 100)
    : 0;

  return (
    <button
      onClick={onSelect}
      className={`group relative flex w-full flex-col overflow-hidden rounded-xl border p-6 text-left transition-all duration-300 sm:p-7 ${
        active
          ? "border-blue-500 bg-[#10244b] text-white shadow-2xl shadow-blue-950/20 ring-1 ring-blue-500"
          : "border-slate-200 bg-white text-slate-900 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
      }`}
    >
      {plan.featured && (
        <div className="absolute right-0 top-0 rounded-bl-lg bg-blue-600 px-4 py-2 text-[9px] font-extrabold tracking-widest text-white">
          RECOMMENDED
        </div>
      )}

      <div className="flex items-center justify-between">
        <span
          className={`text-[10px] font-extrabold tracking-[1.5px] ${
            active ? "text-blue-300" : "text-blue-600"
          }`}
        >
          {plan.number} / {plan.tagline}
        </span>
        <span
          className={`text-xs font-bold ${
            active ? "text-blue-300" : "text-slate-300"
          }`}
        >
          ↗
        </span>
      </div>

      <h3
        className={`mt-7 font-[Manrope,sans-serif] text-3xl font-extrabold tracking-tight sm:text-4xl ${
          active ? "text-white" : "text-[#132342]"
        }`}
      >
        {plan.name}
      </h3>

      <p
        className={`mt-3 min-h-12 text-xs leading-6 ${
          active ? "text-blue-100/65" : "text-slate-500"
        }`}
      >
        {plan.description}
      </p>

      <div className="mt-8 flex items-baseline gap-1">
        <span
          className={`text-lg font-bold ${
            active ? "text-blue-200" : "text-slate-500"
          }`}
        >
          ₹
        </span>
        <strong
          className={`font-[Manrope,sans-serif] text-5xl font-extrabold tracking-tighter ${
            active ? "text-white" : "text-[#132342]"
          }`}
        >
          {price.toLocaleString("en-IN")}
        </strong>
        <span
          className={`ml-1 text-[10px] ${
            active ? "text-blue-100/60" : "text-slate-400"
          }`}
        >
          {price === 0 ? "forever" : "/ month"}
        </span>
      </div>

      <div
        className={`mt-3 min-h-7 text-[10px] ${
          active ? "text-blue-100/60" : "text-slate-400"
        }`}
      >
        {plan.monthly === 0 ? (
          "No payment required"
        ) : annual ? (
          <span>
            <span className="mr-2 rounded bg-emerald-100 px-2 py-1 font-extrabold text-emerald-700">
              SAVE {saving}%
            </span>
            ₹{(price * 12).toLocaleString("en-IN")} billed yearly
          </span>
        ) : (
          "Flexible monthly billing"
        )}
      </div>

      <div
        className={`mt-7 flex items-center justify-between rounded-lg px-4 py-3.5 text-xs font-bold transition-all ${
          active
            ? "bg-blue-600 text-white group-hover:bg-blue-500"
            : "bg-slate-100 text-[#1c4b9b] group-hover:bg-blue-50"
        }`}
      >
        {active ? "Selected plan" : `Explore ${plan.name}`}
        <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>

      <div
        className={`my-6 h-px ${
          active ? "bg-white/15" : "bg-slate-100"
        }`}
      />

      <div
        className={`mb-4 text-[9px] font-extrabold tracking-[1.5px] ${
          active ? "text-blue-200" : "text-slate-400"
        }`}
      >
        PLAN HIGHLIGHTS
      </div>

      <div className="space-y-3.5">
        {plan.features.map(([feature, included]) => (
          <div key={feature} className="flex items-start gap-3">
            <CheckIcon included={included} />
            <span
              className={`text-[11px] leading-5 ${
                active
                  ? included
                    ? "text-blue-50"
                    : "text-blue-100/35"
                  : included
                    ? "text-slate-600"
                    : "text-slate-300"
              }`}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      {active && (
        <div className="absolute -bottom-20 -right-20 h-52 w-52 rounded-full bg-blue-500/15 blur-3xl" />
      )}
    </button>
  );
}

function SelectedPlanPanel({ plan, annual }) {
  const price = annual ? plan.yearly : plan.monthly;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#0c1936] p-7 text-white sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[90px]" />

      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionNumber light>YOUR SELECTED PLAN</SectionNumber>
          <span className="rounded-full border border-blue-300/30 px-3 py-1.5 text-[9px] font-bold tracking-wider text-blue-200">
            {plan.name.toUpperCase()}
          </span>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h3 className="font-[Manrope,sans-serif] text-4xl font-extrabold tracking-tight sm:text-5xl">
              {plan.name}
            </h3>
            <p className="mt-3 max-w-md text-xs leading-6 text-blue-100/60">
              {plan.description}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <div className="flex items-baseline gap-1">
              <span className="text-lg text-blue-200">₹</span>
              <strong className="font-[Manrope,sans-serif] text-5xl font-extrabold tracking-tight">
                {price.toLocaleString("en-IN")}
              </strong>
            </div>
            <p className="mt-1 text-[10px] text-blue-100/50">
              {price === 0 ? "Forever" : annual ? "Per month · Billed yearly" : "Per month"}
            </p>
          </div>
        </div>

        <div className="my-8 h-px bg-white/15" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {plan.features
            .filter((feature) => feature[1])
            .map(([feature]) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-xs text-blue-50"
              >
                <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-500/20 text-blue-300">
                  ✓
                </span>
                {feature}
              </div>
            ))}
        </div>

        <Link
          href="/signup"
          className="group mt-9 inline-flex items-center gap-6 rounded-lg bg-white px-6 py-4 text-xs font-extrabold text-blue-900 transition-all hover:-translate-y-1 hover:bg-blue-50"
        >
          Continue with {plan.name}
          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

function ComparisonTable() {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_24px_80px_-35px_rgba(15,35,75,0.22)]">
      {/* Top accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#10244b] via-blue-500 to-indigo-500" />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="bg-[#0B1733]">
              <th className="w-[40%] px-7 py-8">
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] font-black uppercase tracking-[2.5px] text-blue-300">
                    Plan breakdown
                  </span>
                  <span className="text-lg font-extrabold tracking-tight text-white">
                    Compare capabilities
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    Find the right level for your journey.
                  </span>
                </div>
              </th>

              {[
                {
                  name: "FREE",
                  description: "Get started",
                  color: "text-slate-300",
                },
                {
                  name: "STARTER",
                  description: "Build momentum",
                  color: "text-slate-300",
                },
                {
                  name: "PRO",
                  description: "Go all in",
                  color: "text-white",
                  featured: true,
                },
              ].map((plan) => (
                <th
                  key={plan.name}
                  className={`relative w-[20%] px-5 py-7 text-center ${
                    plan.featured
                      ? "bg-gradient-to-b from-blue-600 to-blue-700"
                      : "bg-[#10244b]"
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute inset-x-0 top-0 h-1 bg-cyan-300" />
                  )}

                  {plan.featured && (
                    <span className="mb-3 inline-flex rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[8px] font-black uppercase tracking-[1.5px] text-white">
                      Recommended
                    </span>
                  )}

                  <div className="mt-1 text-[12px] font-black tracking-[2px] text-white">
                    {plan.name}
                  </div>

                  <div
                    className={`mt-2 text-[9px] font-medium ${
                      plan.featured ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {plan.description}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {comparison.map((section, sectionIndex) => (
              <div key={section.heading}>
                {/* Category divider */}
                <tr>
                  <td
                    colSpan={4}
                    className="border-y border-slate-100 bg-[#F5F8FE] px-7 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-5 w-1 rounded-full bg-blue-600" />
                      <span className="text-[9px] font-black uppercase tracking-[2px] text-[#173466]">
                        {section.heading}
                      </span>
                      <span className="h-px flex-1 bg-slate-200" />
                      <span className="text-[9px] font-semibold text-slate-400">
                        {String(sectionIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </td>
                </tr>

                {section.rows.map((row, rowIndex) => (
                  <tr
                    key={row[0]}
                    className="group border-b border-slate-100 last:border-b-0 transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-7 py-[19px]">
                      <span className="text-[11px] font-bold tracking-[-0.1px] text-slate-700 transition-colors group-hover:text-blue-800">
                        {row[0]}
                      </span>
                    </td>

                    {row.slice(1, 4).map((cell, index) => {
                      const isPro = index === 2;

                      return (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`px-5 py-[19px] text-center ${
                            isPro
                              ? "bg-blue-50/60 group-hover:bg-blue-100/60"
                              : ""
                          }`}
                        >
                          <div className="flex items-center justify-center">
                            {typeof cell === "string" &&
                            ["✓", "✔", "Yes", "Included"].includes(cell) ? (
                              <span
                                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-black ${
                                  isPro
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                    : "bg-emerald-50 text-emerald-600"
                                }`}
                              >
                                ✓
                              </span>
                            ) : typeof cell === "string" &&
                              ["✕", "×", "No", "Not included"].includes(cell) ? (
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[12px] font-bold text-slate-400">
                                —
                              </span>
                            ) : (
                              <span
                                className={`text-[10px] ${
                                  isPro
                                    ? "font-extrabold text-blue-700"
                                    : "font-semibold text-slate-500"
                                }`}
                              >
                                {cell}
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </div>
            ))}
          </tbody>

          {/* Footer */}
          <tfoot>
            <tr className="bg-[#F8FAFE]">
              <td className="px-7 py-5">
                <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-slate-400">
                  Choose your next step
                </span>
              </td>

              {["FREE", "STARTER", "PRO"].map((plan, index) => (
                <td
                  key={plan}
                  className={`px-4 py-5 text-center ${
                    index === 2 ? "bg-blue-50" : ""
                  }`}
                >
                  <span
                    className={`text-[9px] font-black uppercase tracking-[1px] ${
                      index === 2 ? "text-blue-700" : "text-slate-500"
                    }`}
                  >
                    {index === 2 ? "Unlock your potential" : "Explore plan"}
                  </span>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Bottom detail */}
      <div className="flex flex-col gap-2 border-t border-slate-100 bg-white px-7 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[9px] font-medium text-slate-400">
          All plans are designed to help you prepare with confidence.
        </p>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-[9px] font-bold text-slate-500">
            Transparent plan comparison
          </span>
        </div>
      </div>
    </div>
  );
}

function FeatureJourney() {
  const features = [
    {
      number: "01",
      title: "Understand",
      subtitle: "Resume Intelligence",
      description:
        "Bring your resume and target role into focus before you begin preparing.",
      href: "/platform/resume-intelligence",
    },
    {
      number: "02",
      title: "Strengthen",
      subtitle: "Technical Assessments",
      description:
        "Work on technical knowledge through structured MCQ assessments.",
      href: "/platform/assessments",
    },
    {
      number: "03",
      title: "Practice",
      subtitle: "AI Interview Engine",
      description:
        "Build interview confidence through text-based interview conversations.",
      href: "/platform/ai-interview",
    },
    {
      number: "04",
      title: "Review",
      subtitle: "Performance Analytics",
      description:
        "Explore available insights and review your preparation progress.",
      href: "/platform/performance-analytics",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-2">
      {features.map((item) => (
        <Link
          href={item.href}
          key={item.number}
          className="group relative flex min-h-64 flex-col justify-between overflow-hidden bg-[#0c1936] p-7 transition-colors duration-300 hover:bg-[#142c58] sm:p-9"
        >
          <div className="flex items-center justify-between">
            <span className="font-[Manrope,sans-serif] text-5xl font-extrabold tracking-tighter text-blue-300/30 transition-all duration-300 group-hover:text-blue-300">
              {item.number}
            </span>
            <Arrow className="h-5 w-5 text-blue-300 transition-all duration-300 group-hover:translate-x-2" />
          </div>

          <div className="relative mt-10">
            <p className="text-[9px] font-extrabold tracking-[1.5px] text-blue-300">
              {item.subtitle}
            </p>
            <h3 className="mt-2 font-[Manrope,sans-serif] text-3xl font-extrabold text-white">
              {item.title}
            </h3>
            <p className="mt-3 max-w-sm text-xs leading-6 text-blue-100/60">
              {item.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function FAQItem({ item, index, active, onClick }) {
  return (
    <div className="border-b border-slate-200">
      <button
        onClick={onClick}
        aria-expanded={active}
        className="group flex w-full items-center gap-5 py-6 text-left"
      >
        <span className="text-[10px] font-extrabold text-blue-600">
          {String(index + 1).padStart(2, "0")}
        </span>

        <strong className="flex-1 text-sm font-bold text-slate-800 transition-colors group-hover:text-blue-700">
          {item.question}
        </strong>

        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
            active
              ? "rotate-45 border-blue-600 bg-blue-600 text-white"
              : "border-slate-200 text-slate-500 group-hover:border-blue-300"
          }`}
        >
          <CrossIcon />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ${
          active ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pl-9 pr-10 text-xs leading-7 text-slate-500">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PricingClient() {
  const [annual, setAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [activeFaq, setActiveFaq] = useState(0);

  const currentPlan = plans.find((plan) => plan.id === selectedPlan);

  return (
    <main className="overflow-hidden bg-white font-[DM_Sans,sans-serif] text-slate-900">
      {/* HERO */}
      <TopNav/>
      <section className="relative overflow-hidden bg-[#0b1733] px-5 pb-24 pt-6 text-white sm:px-10 sm:pb-8 sm:pt-8">
        <div className="pointer-events-none absolute -right-40 -top-60 h-[650px] w-[650px] rounded-full border border-blue-300/10 shadow-[0_0_0_70px_rgba(96,165,250,0.035),0_0_0_140px_rgba(96,165,250,0.025)]" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full bg-gradient-to-t from-blue-950/40 to-transparent" />

        <div className="relative mx-auto max-w-[1400px]">
          {/* <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionNumber light>INTERCRACK / PLANS & PRICING</SectionNumber>
            <span className="text-[9px] font-bold tracking-[1.5px] text-blue-200/50">
              YOUR NEXT MOVE STARTS HERE
            </span>
          </div> */}

          <div className="mt-20 grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-1 text-[9px] font-extrabold tracking-widest text-blue-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
                PREPARE FOR WHAT'S NEXT
              </div>

              <h1 className="font-[Manrope,sans-serif] text-6xl font-extrabold leading-[0.98] tracking-[-4px] sm:text-7xl lg:text-[100px]">
                Your future.
                <br />
                <span className="text-blue-400">Your move.</span>
              </h1>

              <p className="mt-8 max-w-xl text-sm leading-8 text-blue-100/65 sm:text-base">
                The right preparation can change your next opportunity.
                Choose how you want to build your skills, practice interviews
                and move your career forward.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#pricing-plans"
                  className="group inline-flex items-center gap-5 rounded-lg bg-blue-600 px-6 py-4 text-xs font-extrabold text-white shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-500"
                >
                  Explore plans
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href="#plan-comparison"
                  className="text-xs font-bold text-blue-100/70 transition-colors hover:text-white"
                >
                  Compare features ↓
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="text-[9px] font-extrabold tracking-[1.5px] text-blue-200">
                    THE INTERCRACK EXPERIENCE
                  </span>
                  <span className="text-[10px] text-blue-200/50">IC / 001</span>
                </div>

                <div className="mt-9">
                  <span className="text-[10px] font-bold tracking-widest text-blue-200/60">
                    YOUR PREPARATION JOURNEY
                  </span>

                  <div className="mt-5 flex items-center justify-between">
                    {["01", "02", "03", "04"].map((number, index) => (
                      <div key={number} className="flex flex-1 flex-col items-center">
                        <div
                          className={`grid h-11 w-11 place-items-center rounded-full border text-xs font-extrabold transition-all duration-500 ${
                            index === 2
                              ? "border-blue-400 bg-blue-600 text-white shadow-lg shadow-blue-600/40"
                              : "border-white/20 bg-white/5 text-blue-100/70"
                          }`}
                        >
                          {number}
                        </div>
                        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full ${
                              index < 2 ? "w-full bg-blue-400" : "w-0"
                            }`}
                          />
                        </div>
                        <span className="mt-2 text-[8px] font-bold text-blue-100/50">
                          {["RESUME", "SKILLS", "PRACTICE", "GROW"][index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 rounded-xl border border-blue-300/20 bg-blue-500/10 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold tracking-widest text-blue-200">
                      ONE CONNECTED PLATFORM
                    </span>
                    <span className="text-blue-300">✳</span>
                  </div>
                  <p className="mt-3 font-[Manrope,sans-serif] text-2xl font-extrabold text-white">
                    Prepare with purpose.
                  </p>
                  <p className="mt-2 text-[10px] leading-5 text-blue-100/60">
                    Resume intelligence, technical assessments and interview
                    practice in one place.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-[9px] font-bold tracking-widest text-blue-100/40">
                  <span>BUILD / PRACTICE / PROGRESS</span>
                  <span>INTERCRACK</span>
                </div>
              </div>

              <div className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full border border-blue-300/20" />
              <div className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-full border border-blue-300/10" />
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/15 pt-8 sm:grid-cols-4">
            {[
              ["01", "UNDERSTAND"],
              ["02", "STRENGTHEN"],
              ["03", "PRACTICE"],
              ["04", "PROGRESS"],
            ].map(([number, label]) => (
              <div key={number} className="flex items-center gap-3">
                <span className="font-[Manrope,sans-serif] text-xl font-extrabold text-blue-400">
                  {number}
                </span>
                <span className="text-[9px] font-extrabold tracking-widest text-blue-100/50">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING INTRO */}
      <section
        id="pricing-plans"
        className="px-5 pb-16 pt-24 sm:px-10 sm:pt-28"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionNumber>01 / FIND YOUR PLAN</SectionNumber>
              <h2 className="mt-6 font-[Manrope,sans-serif] text-5xl font-extrabold leading-none tracking-[-2.5px] text-[#12213f] sm:text-6xl">
                Choose your
                <br />
                <span className="text-blue-600">next level.</span>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-sm leading-7 text-slate-500">
                Different goals. Different journeys. One platform designed
                around the way candidates prepare.
              </p>

              <div className="mt-6 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  onClick={() => setAnnual(false)}
                  className={`rounded-md px-5 py-3 text-[10px] font-extrabold transition-all ${
                    !annual
                      ? "bg-[#12213f] text-white shadow-md"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  MONTHLY
                </button>
                <button
                  onClick={() => setAnnual(true)}
                  className={`rounded-md px-5 py-3 text-[10px] font-extrabold transition-all ${
                    annual
                      ? "bg-[#12213f] text-white shadow-md"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  YEARLY <span className="ml-1 text-emerald-500">-20%</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                annual={annual}
                active={selectedPlan === plan.id}
                onSelect={() => setSelectedPlan(plan.id)}
              />
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 border-y border-slate-200 py-7 sm:grid-cols-3">
            {[
              ["01", "Start with Free", "Explore before committing."],
              ["02", "Choose your pace", "Pick a plan for your goals."],
              ["03", "Move when ready", "Your journey can evolve."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex items-center gap-4">
                <span className="font-[Manrope,sans-serif] text-2xl font-extrabold text-blue-600/40">
                  {number}
                </span>
                <div>
                  <h3 className="text-xs font-extrabold text-slate-800">
                    {title}
                  </h3>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SELECTED PLAN */}
          <div className="mt-14">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <SectionNumber>YOUR PLAN / LIVE PREVIEW</SectionNumber>
              <span className="text-[9px] font-bold tracking-widest text-slate-400">
                CHANGE THE SELECTION ABOVE
              </span>
            </div>
            <SelectedPlanPanel plan={currentPlan} annual={annual} />
          </div>
        </div>
      </section>

      <WhatsIncluded/>

      {/* DARK PRODUCT EXPERIENCE */}
      <section className="relative overflow-hidden bg-[#0b1733] px-5 py-24 text-white sm:px-10 sm:py-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-blue-600/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <SectionNumber light>02 / WHAT YOU GET</SectionNumber>

              <h2 className="mt-7 font-[Manrope,sans-serif] text-5xl font-extrabold leading-[1.05] tracking-[-2.5px] sm:text-6xl">
                More than
                <br />
                an interview.
                <br />
                <span className="text-blue-400">A preparation system.</span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-8 text-blue-100/60">
                Your career preparation involves more than one activity.
                Explore the different capabilities that come together
                through InterCrack.
              </p>

              <Link
                href="/platform"
                className="group mt-9 inline-flex items-center gap-5 border-b border-blue-300/50 pb-3 text-xs font-extrabold text-blue-200 transition-all hover:gap-7"
              >
                EXPLORE THE PLATFORM
                <Arrow className="h-4 w-4" />
              </Link>
            </div>

            <FeatureJourney />
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section
        id="plan-comparison"
        className="bg-[#f5f8fd] px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionNumber>03 / THE DETAILS</SectionNumber>
              <h2 className="mt-6 font-[Manrope,sans-serif] text-5xl font-extrabold leading-none tracking-[-2.5px] text-[#12213f] sm:text-6xl">
                Every detail.
                <br />
                <span className="text-blue-600">Every difference.</span>
              </h2>
            </div>

            <p className="max-w-sm text-xs leading-7 text-slate-500">
              Compare the proposed capabilities across each subscription
              level and choose the experience that fits your preparation.
            </p>
          </div>

          {/* <div className="mt-14">
            <ComparisonTable />
          </div> */}

          <p className="mt-5 text-[10px] leading-6 text-slate-400">
            Plan features and access levels shown here are proposed and will
            need to be confirmed against actual subscription entitlements.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-28">
          <div>
            <SectionNumber>04 / QUESTIONS</SectionNumber>

            <h2 className="mt-7 font-[Manrope,sans-serif] text-5xl font-extrabold leading-[1.05] tracking-[-2.5px] text-[#12213f] sm:text-6xl">
              Before you
              <br />
              <span className="text-blue-600">make the move.</span>
            </h2>

            <p className="mt-7 max-w-sm text-sm leading-7 text-slate-500">
              Everything you should know before choosing your InterCrack
              preparation plan.
            </p>

            <div className="mt-10 rounded-xl bg-[#10244b] p-6 text-white">
              <span className="text-[9px] font-extrabold tracking-[1.5px] text-blue-300">
                STILL HAVE QUESTIONS?
              </span>
              <p className="mt-3 text-sm font-bold">
                Let's find the right direction.
              </p>
              <Link
                href="/contact"
                className="group mt-5 inline-flex items-center gap-4 text-xs font-extrabold text-blue-300"
              >
                CONTACT OUR TEAM
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="border-t border-slate-200">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                index={index}
                active={activeFaq === index}
                onClick={() =>
                  setActiveFaq(activeFaq === index ? -1 : index)
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-blue-600 px-5 py-24 text-white sm:px-10 sm:py-32">
        <div className="pointer-events-none absolute -right-32 -top-64 h-[650px] w-[650px] rounded-full border border-white/15 shadow-[0_0_0_70px_rgba(255,255,255,0.04),0_0_0_140px_rgba(255,255,255,0.025)]" />

        <div className="relative mx-auto max-w-[1400px]">
          <SectionNumber light>YOUR NEXT CHAPTER</SectionNumber>

          <div className="mt-12 grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <h2 className="font-[Manrope,sans-serif] text-6xl font-extrabold leading-[0.98] tracking-[-4px] sm:text-7xl lg:text-[96px]">
                Make your
                <br />
                next move.
              </h2>

              <p className="mt-8 max-w-xl text-sm leading-8 text-blue-100">
                Start with where you are. Build the skills you need. Prepare
                for the opportunities you want.
              </p>
            </div>

            <div className="lg:pb-2">
              <Link
                href="/signup"
                className="group flex items-center justify-between gap-10 rounded-xl bg-white px-6 py-6 text-sm font-extrabold text-blue-900 shadow-2xl shadow-blue-950/20 transition-all hover:-translate-y-1 hover:bg-blue-50"
              >
                START YOUR JOURNEY
                <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>

              <p className="mt-4 text-center text-[9px] font-bold tracking-widest text-blue-100/70">
                BEGIN WITH THE FREE PLAN
              </p>
            </div>
          </div>

          <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/25 pt-7 text-[9px] font-bold tracking-[1.5px] text-blue-100/65 sm:flex-row">
            <span>INTERCRACK / PLANS & PRICING</span>
            <span>BUILD. PRACTICE. PROGRESS.</span>
          </div>

          <p className="mt-7 max-w-4xl text-[9px] leading-6 text-blue-100/50">
            Pricing, plan inclusions, usage allowances and billing terms shown
            on this page are proposed examples for product planning. They are
            not final commercial offers. Actual limits, availability, taxes,
            renewal terms and subscription functionality must be confirmed
            before launch.
          </p>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
