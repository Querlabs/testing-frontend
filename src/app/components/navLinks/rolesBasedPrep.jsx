
"use client";

import { useState } from "react";
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
const roles = [
  {
    id: "frontend",
    name: "Frontend Developer",
    short: "FE",
    level: "Interface engineering",
    color: "#3985ff",
    description:
      "Build interfaces that are fast, accessible, scalable and intuitive. Understand the engineering decisions behind modern frontend applications.",
    skills: ["JavaScript", "React", "CSS", "State management", "Web performance", "Accessibility"],
    radar: [92, 88, 78, 75, 84, 72],
    focus: [
      ["JavaScript fundamentals", "High", "Conceptual understanding"],
      ["React architecture", "High", "Component design and state"],
      ["Browser fundamentals", "Medium", "Rendering and performance"],
      ["UI problem solving", "High", "Practical reasoning"],
      ["Accessibility", "Medium", "Inclusive interfaces"],
    ],
    questions: [
      "How does React reconciliation work?",
      "How would you optimise a slow rendering interface?",
      "When would you choose Context API over a state library?",
    ],
    scenario: "A page becomes noticeably slower as the number of rendered components grows. How would you investigate it?",
    dimensions: ["JavaScript", "Frameworks", "Architecture", "Performance", "Problem solving", "Communication"],
  },
  {
    id: "backend",
    name: "Backend Developer",
    short: "BE",
    level: "Server engineering",
    color: "#9365e8",
    description:
      "Think beyond endpoints. Understand data flow, service boundaries, API design, reliability and the decisions that make backend systems maintainable.",
    skills: ["API design", "Databases", "Authentication", "Caching", "System design", "Scalability"],
    radar: [85, 94, 90, 80, 82, 76],
    focus: [
      ["API design", "High", "Contracts and versioning"],
      ["Database fundamentals", "High", "Queries and data modelling"],
      ["Authentication", "High", "Identity and access"],
      ["Caching", "Medium", "Performance trade-offs"],
      ["System reliability", "High", "Failure handling"],
    ],
    questions: [
      "How would you design a scalable REST API?",
      "What factors influence database indexing decisions?",
      "How would you handle a failing downstream service?",
    ],
    scenario: "An API response time increases under concurrent traffic. How would you trace the bottleneck?",
    dimensions: ["APIs", "Databases", "Security", "Architecture", "Reliability", "Communication"],
  },
  {
    id: "fullstack",
    name: "Full Stack Developer",
    short: "FS",
    level: "End-to-end engineering",
    color: "#0d9eaa",
    description:
      "Connect the user interface to the services behind it. Prepare to reason across application layers, integration boundaries and complete product workflows.",
    skills: ["Frontend", "Backend", "Database", "Integration", "Deployment", "Architecture"],
    radar: [86, 87, 82, 91, 77, 78],
    focus: [
      ["Frontend development", "High", "UI and application state"],
      ["Backend development", "High", "Services and business logic"],
      ["Database design", "High", "Data relationships"],
      ["Integration", "High", "End-to-end workflows"],
      ["Deployment", "Medium", "Production fundamentals"],
    ],
    questions: [
      "How does a request travel from a browser to a database?",
      "How would you handle authentication across frontend and backend?",
      "How do you structure a full stack application?",
    ],
    scenario: "A user submits a form but the information does not appear in the dashboard. How would you trace the entire flow?",
    dimensions: ["Frontend", "Backend", "Database", "Integration", "Deployment", "Communication"],
  },
  {
    id: "data",
    name: "Data Analyst",
    short: "DA",
    level: "Data and insights",
    color: "#d35a91",
    description:
      "Turn raw information into meaningful conclusions. Prepare to reason about data quality, querying, analysis and communicating findings.",
    skills: ["SQL", "Statistics", "Data cleaning", "Visualisation", "Excel", "Business reasoning"],
    radar: [95, 84, 91, 85, 79, 88],
    focus: [
      ["SQL and querying", "High", "Joins and aggregations"],
      ["Statistics", "High", "Interpreting results"],
      ["Data cleaning", "High", "Quality and consistency"],
      ["Visualisation", "Medium", "Clear communication"],
      ["Business reasoning", "High", "Insight interpretation"],
    ],
    questions: [
      "How would you investigate a sudden drop in conversions?",
      "What is the difference between INNER JOIN and LEFT JOIN?",
      "How would you handle missing or inconsistent data?",
    ],
    scenario: "A report shows a sudden increase in revenue, but transaction volume is unchanged. What would you investigate?",
    dimensions: ["SQL", "Statistics", "Data quality", "Analysis", "Visualisation", "Communication"],
  },
  {
    id: "devops",
    name: "DevOps Engineer",
    short: "DO",
    level: "Infrastructure engineering",
    color: "#d18a32",
    description:
      "Understand how applications move from development to production. Focus on automation, deployment, infrastructure, observability and reliability.",
    skills: ["Linux", "CI/CD", "Cloud", "Containers", "Networking", "Monitoring"],
    radar: [83, 95, 88, 87, 91, 78],
    focus: [
      ["Linux fundamentals", "High", "Processes and permissions"],
      ["CI/CD", "High", "Build and release pipelines"],
      ["Containers", "High", "Deployment environments"],
      ["Networking", "Medium", "Connectivity and routing"],
      ["Monitoring", "High", "Observability and alerts"],
    ],
    questions: [
      "How would you design a CI/CD pipeline?",
      "What happens when a container repeatedly restarts?",
      "How would you investigate a production outage?",
    ],
    scenario: "A deployment succeeds, but the application becomes unavailable in production. How would you troubleshoot it?",
    dimensions: ["Linux", "CI/CD", "Cloud", "Containers", "Networking", "Reliability"],
  },
  {
    id: "software",
    name: "Software Engineer",
    short: "SE",
    level: "Core software engineering",
    color: "#428f79",
    description:
      "Build strong engineering fundamentals. Develop your understanding of problem solving, data structures, software design and maintainable systems.",
    skills: ["DSA", "OOP", "Algorithms", "Design patterns", "Testing", "System design"],
    radar: [92, 88, 91, 85, 84, 81],
    focus: [
      ["Data structures", "High", "Choosing the right structure"],
      ["Algorithms", "High", "Complexity and reasoning"],
      ["OOP and design", "High", "Abstraction and modelling"],
      ["Testing", "Medium", "Correctness and coverage"],
      ["System design", "Medium", "Architecture decisions"],
    ],
    questions: [
      "How do you analyse the time complexity of an algorithm?",
      "What makes a class design maintainable?",
      "How would you approach designing a URL shortener?",
    ],
    scenario: "A solution works for small inputs but fails with large datasets. How would you identify and improve the bottleneck?",
    dimensions: ["DSA", "OOP", "Algorithms", "Design", "Testing", "Communication"],
  },
];

const Arrow = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const SectionTag = ({ children }) => (
  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700">
    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
    {children}
  </div>
);

function RoleConsole({ activeRole, onChange }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#273858] bg-[#0b1428] text-white shadow-[0_35px_100px_rgba(10,25,55,.25)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Role configuration / 01
          </span>
        </div>
        <span className="text-[9px] text-blue-300">INTERCRACK LAB</span>
      </div>

      <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
        <div className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <p className="text-[10px] text-slate-500">SELECT A TARGET ROLE</p>
          <div className="mt-5 space-y-2">
            {roles.map((role) => {
              const selected = activeRole.id === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => onChange(role.id)}
                  className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200 ${
                    selected
                      ? "border-blue-400/50 bg-blue-500/10"
                      : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white"
                    style={{ backgroundColor: role.color }}
                  >
                    {role.short}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-xs font-semibold ${selected ? "text-white" : "text-slate-400"}`}>
                      {role.name}
                    </span>
                    <span className="mt-1 block text-[9px] text-slate-600">{role.level}</span>
                  </span>
                  {selected && <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex min-h-[410px] flex-col justify-between overflow-hidden p-6 sm:p-9">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20 blur-[90px]" style={{ backgroundColor: activeRole.color }} />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.18em] text-slate-500">Selected configuration</span>
              <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-slate-400">Role profile</span>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-[62px] w-[62px] items-center justify-center rounded-2xl text-lg font-bold text-white" style={{ backgroundColor: activeRole.color }}>
                {activeRole.short}
              </div>
              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.16em] text-slate-500">Target role</p>
                <h3 key={activeRole.id} className="role-enter mt-1 text-2xl font-semibold tracking-tight text-white">
                  {activeRole.name}
                </h3>
              </div>
            </div>

            <p key={`${activeRole.id}-description`} className="role-enter mt-7 max-w-[460px] text-sm leading-7 text-slate-400">
              {activeRole.description}
            </p>

            <div className="mt-8">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Role skill vocabulary</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeRole.skills.map((skill, i) => (
                  <span key={skill} className="role-chip rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] text-slate-300" style={{ animationDelay: `${i * 70}ms` }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-9 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="text-[9px] text-slate-500">Illustrative role configuration</span>
            <span className="flex items-center gap-2 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Selected
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RadarChart({ values, labels, color }) {
  const center = 150;
  const radius = 104;
  const points = values.map((value, i) => {
    const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
    const r = radius * (value / 100);
    return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
  }).join(" ");

  const rings = [25, 50, 75, 100];

  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[350px] overflow-visible">
      {rings.map((ring) => {
        const pts = values.map((_, i) => {
          const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
          const r = radius * ring / 100;
          return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
        }).join(" ");
        return <polygon key={ring} points={pts} fill="none" stroke="#dce4f1" strokeWidth="1" />;
      })}

      {values.map((_, i) => {
        const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={center + radius * Math.cos(angle)}
            y2={center + radius * Math.sin(angle)}
            stroke="#dce4f1"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={points}
        fill={color}
        fillOpacity=".18"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
        className="radar-shape"
      />

      {values.map((value, i) => {
        const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
        const r = radius * value / 100;
        return (
          <circle
            key={i}
            cx={center + r * Math.cos(angle)}
            cy={center + r * Math.sin(angle)}
            r="4"
            fill={color}
            stroke="white"
            strokeWidth="2"
          />
        );
      })}

      {labels.map((label, i) => {
        const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
        const r = 135;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        return (
          <text
            key={label}
            x={x}
            y={y}
            fill="#64748b"
            fontSize="9"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {label.length > 13 ? label.slice(0, 12) + "…" : label}
          </text>
        );
      })}
    </svg>
  );
}

function CompetencyLab({ role }) {
  return (
    <section className="bg-white px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTag>Competency lab / 02</SectionTag>
            <h2 className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#142345] sm:text-6xl">
              Every role has its own skill geometry.
            </h2>
            <p className="mt-7 max-w-[450px] text-sm leading-8 text-slate-500">
              Explore the different dimensions involved in your selected
              profession. The visualization changes as you switch roles.
            </p>

            <div className="mt-9 flex items-center gap-3 rounded-xl border border-slate-200 p-4">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: role.color }} />
              <div>
                <p className="text-xs font-semibold text-[#142345]">{role.name}</p>
                <p className="mt-1 text-[10px] text-slate-400">Selected competency profile</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-[#f8faff] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-700">Competency radar</p>
                <h3 className="mt-2 text-lg font-semibold text-[#142345]">Role dimensions</h3>
              </div>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-2 text-[9px] text-slate-500">
                Illustrative profile
              </span>
            </div>

            <div key={role.id} className="radar-enter mt-5">
              <RadarChart values={role.radar} labels={role.dimensions} color={role.color} />
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
              {role.dimensions.map((dimension, i) => (
                <div key={dimension} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: role.color, opacity: 1 - i * 0.09 }} />
                  <span className="text-[10px] text-slate-500">{dimension}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[9px] text-slate-400">
              Illustrative visualization only. These values are not candidate scores or an assessment result.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillGapExplorer({ role }) {
  const [checked, setChecked] = useState([]);

  const toggle = (skill) => {
    setChecked((prev) =>
      prev.includes(skill) ? prev.filter((x) => x !== skill) : [...prev, skill]
    );
  };

  return (
    <section className="bg-[#f1f4fa] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionTag>Skill gap explorer / 03</SectionTag>
            <h2 className="mt-7 max-w-[700px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#142345] sm:text-6xl">
              Build a clearer picture of what you need to prepare.
            </h2>
          </div>
          <p className="max-w-[330px] text-sm leading-7 text-slate-500">
            Select the areas you feel confident about. Use the remaining areas
            as prompts for your preparation planning.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-[26px] border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-5 sm:px-8">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-700">Your preparation checklist</p>
              <p className="mt-1 text-sm font-semibold text-[#142345]">{role.name}</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-[#142345] tabular-nums">{checked.length}/{role.focus.length}</p>
              <p className="text-[9px] text-slate-400">Areas marked confident</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_300px]">
            <div className="divide-y divide-slate-100 px-6 sm:px-8">
              {role.focus.map(([name, priority, detail], i) => {
                const selected = checked.includes(name);
                return (
                  <button
                    key={name}
                    onClick={() => toggle(name)}
                    className="group flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${selected ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-200 bg-slate-50 text-slate-300 group-hover:border-blue-300"}`}>
                      {selected ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                      ) : <span className="text-[9px] font-bold">{i + 1}</span>}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-semibold ${selected ? "text-emerald-700" : "text-[#142345]"}`}>{name}</span>
                      <span className="mt-1 block text-[10px] text-slate-400">{detail}</span>
                    </span>

                    <span className={`rounded-full px-3 py-1.5 text-[9px] font-semibold ${priority === "High" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-700"}`}>
                      {priority} priority
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-slate-200 bg-[#f8faff] p-6 sm:p-8 lg:border-l lg:border-t-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">Your self-review</p>
              <div className="mt-7 flex items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full" style={{ background: `conic-gradient(#2563eb ${checked.length / role.focus.length * 100}%, #e2e8f0 0)` }}>
                  <div className="flex h-[116px] w-[116px] flex-col items-center justify-center rounded-full bg-[#f8faff]">
                    <span className="text-3xl font-bold tracking-tight text-[#142345] tabular-nums">{Math.round(checked.length / role.focus.length * 100)}%</span>
                    <span className="mt-1 text-[9px] text-slate-400">Self-marked</span>
                  </div>
                </div>
              </div>

              <p className="mt-7 text-sm font-semibold text-[#142345]">
                {checked.length === role.focus.length
                  ? "All areas marked confident."
                  : checked.length === 0
                    ? "Start with an honest self-review."
                    : "Keep identifying your next focus area."}
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                This is your personal checklist, not an evaluated skill score.
                Marking a skill confident does not replace practice or testing.
              </p>
              <button
                onClick={() => setChecked([])}
                className="mt-5 text-[10px] font-semibold text-blue-700 hover:text-blue-900"
              >
                Reset checklist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuestionAnatomy({ role }) {
  const [expanded, setExpanded] = useState(0);

  const layers = [
    {
      title: "Understand the problem",
      subtitle: "Clarify the requirement",
      description:
        "Identify what is being asked. Establish the constraints, expected behaviour and the actual problem before jumping into a solution.",
      prompt: "What exactly is the problem asking me to solve?",
    },
    {
      title: "Structure your reasoning",
      subtitle: "Build a logical approach",
      description:
        "Break the problem into smaller parts. Consider possible approaches and understand their trade-offs.",
      prompt: "What are the possible ways to approach this?",
    },
    {
      title: "Explain your decision",
      subtitle: "Communicate your thinking",
      description:
        "Describe why you selected an approach, what alternatives you considered and what limitations remain.",
      prompt: "Why is this approach suitable for the given situation?",
    },
    {
      title: "Evaluate the outcome",
      subtitle: "Think beyond the first answer",
      description:
        "Consider edge cases, performance, maintainability and how your solution behaves in different conditions.",
      prompt: "What could fail, and how would I improve it?",
    },
  ];

  return (
    <section className="overflow-hidden bg-[#101b35] px-6 py-24 text-white lg:px-14 lg:py-32">
      <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionTag>Question anatomy / 04</SectionTag>
          <h2 className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl">
            A good answer starts before the first word.
          </h2>
          <p className="mt-7 max-w-[440px] text-sm leading-8 text-slate-300">
            Technical interviews are not only about recalling facts. They
            involve understanding a question, organising your thoughts and
            explaining your decisions.
          </p>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-300">Example scenario · {role.name}</p>
            <p className="mt-4 text-sm leading-7 text-slate-200">{role.scenario}</p>
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Break the question down</p>
            <p className="font-mono text-[10px] text-blue-300">4 LAYERS</p>
          </div>

          <div className="space-y-3">
            {layers.map((layer, i) => {
              const active = expanded === i;
              return (
                <div key={layer.title} className={`overflow-hidden rounded-2xl border transition-all duration-300 ${active ? "border-blue-400/40 bg-blue-500/[0.08]" : "border-white/10 bg-white/[0.025]"}`}>
                  <button onClick={() => setExpanded(active ? -1 : i)} className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
                    <span className={`font-mono text-xs ${active ? "text-blue-300" : "text-slate-600"}`}>0{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-semibold ${active ? "text-white" : "text-slate-300"}`}>{layer.title}</span>
                      <span className="mt-1 block text-[10px] text-slate-500">{layer.subtitle}</span>
                    </span>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-lg transition ${active ? "rotate-45 bg-blue-500 text-white" : "text-slate-400"}`}>+</span>
                  </button>

                  {active && (
                    <div className="question-expand px-5 pb-6 sm:px-6">
                      <p className="max-w-[540px] text-xs leading-7 text-slate-300">{layer.description}</p>
                      <div className="mt-5 rounded-xl border border-blue-300/15 bg-[#080f20] p-4">
                        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">Ask yourself</p>
                        <p className="mt-2 text-xs text-slate-200">{layer.prompt}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function RoleQuestionBank({ role }) {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <SectionTag>Question direction / 05</SectionTag>
            <h2 className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#142345] sm:text-6xl">
              Think in the language of your role.
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-500">
            Explore sample question directions relevant to the selected role.
            These are illustrative examples, not a claim of a fixed question
            bank.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[260px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {role.questions.map((question, i) => (
              <button
                key={question}
                onClick={() => setActive(i)}
                className={`min-w-[220px] rounded-xl border p-4 text-left transition lg:min-w-0 ${active === i ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/15" : "border-slate-200 bg-white text-slate-600 hover:border-blue-300"}`}
              >
                <span className={`font-mono text-[10px] ${active === i ? "text-blue-200" : "text-slate-400"}`}>QUESTION / 0{i + 1}</span>
                <span className="mt-3 block text-xs font-semibold leading-6">{question}</span>
              </button>
            ))}
          </div>

          <div className="relative min-h-[340px] overflow-hidden rounded-[26px] bg-[#f1f4fa] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-200/50 blur-[80px]" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-700">Sample technical question</span>
                <span className="font-mono text-[10px] text-slate-400">0{active + 1} / 03</span>
              </div>
              <h3 key={`${role.id}-${active}`} className="role-enter mt-9 max-w-[760px] text-2xl font-semibold leading-[1.3] tracking-tight text-[#142345] sm:text-4xl">
                {role.questions[active]}
              </h3>
              <div className="mt-12 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3">
                {[
                  ["01", "Understand", "Clarify the requirement"],
                  ["02", "Reason", "Structure the approach"],
                  ["03", "Explain", "Communicate the decision"],
                ].map(([n, title, desc]) => (
                  <div key={n}>
                    <p className="font-mono text-[10px] text-blue-700">{n}</p>
                    <p className="mt-2 text-sm font-semibold text-[#142345]">{title}</p>
                    <p className="mt-1 text-[10px] text-slate-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PreparationRoute({ role }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Understand the role",
      label: "Context",
      description: "Bring your target job description and resume together. Understand the requirements, experience expectations and role context.",
      output: "A clearer picture of the opportunity.",
    },
    {
      title: "Identify focus areas",
      label: "Preparation",
      description: `Review the technical areas relevant to ${role.name}. Decide which fundamentals and concepts deserve more attention.`,
      output: "A focused preparation checklist.",
    },
    {
      title: "Test your understanding",
      label: "Assessment",
      description: "Use MCQ-based technical assessments to check your understanding of relevant concepts and review your results.",
      output: "Assessment outcomes to review.",
    },
    {
      title: "Practice interview conversations",
      label: "Interview",
      description: "Practice text-based AI interviews with context from your profile and target role. Work on how you explain your thinking.",
      output: "Interview practice experience.",
    },
    {
      title: "Review and refine",
      label: "Improvement",
      description: "Review available assessment and interview outcomes. Use the observations to guide your next preparation cycle.",
      output: "A direction for your next attempt.",
    },
  ];

  return (
    <section className="bg-[#eaf0ff] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionTag>Preparation route / 06</SectionTag>
            <h2 className="mt-7 max-w-[720px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#142345] sm:text-6xl">
              A route you can actually follow.
            </h2>
          </div>
          <p className="max-w-[340px] text-sm leading-7 text-slate-500">
            Move through a deliberate preparation sequence. Each stage has a
            clear purpose and a practical next step.
          </p>
        </div>

        <div className="mt-16 rounded-[28px] border border-blue-100 bg-white p-5 shadow-[0_25px_70px_rgba(30,60,120,.06)] sm:p-9">
          <div className="relative mb-12">
            <div className="absolute left-5 right-5 top-5 hidden h-px bg-slate-200 sm:block" />
            <div className="relative grid grid-cols-5 gap-2">
              {steps.map((step, i) => (
                <button
                  key={step.label}
                  onClick={() => setActiveStep(i)}
                  className="group flex flex-col items-center gap-3"
                >
                  <span className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition-all ${activeStep === i ? "scale-110 border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/25" : "border-slate-200 bg-white text-slate-400 group-hover:border-blue-300"}`}>
                    {i + 1}
                  </span>
                  <span className={`hidden text-[9px] font-semibold sm:block ${activeStep === i ? "text-blue-700" : "text-slate-400"}`}>{step.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-10 border-t border-slate-100 pt-8 lg:grid-cols-[1fr_0.7fr]">
            <div key={`${role.id}-${activeStep}`} className="role-enter">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">Stage 0{activeStep + 1} / {steps[activeStep].label}</span>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[#142345] sm:text-4xl">{steps[activeStep].title}</h3>
              <p className="mt-5 max-w-[650px] text-sm leading-8 text-slate-500">{steps[activeStep].description}</p>
              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  className="rounded-full border border-slate-200 px-5 py-3 text-xs font-semibold text-slate-600 transition hover:border-blue-300 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Previous
                </button>
                <button
                  onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="flex items-center gap-2 rounded-full bg-[#142345] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next stage <Arrow size={14} />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#f5f7fc] p-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">Expected outcome</p>
                <p className="mt-4 text-xl font-semibold leading-7 text-[#142345]">{steps[activeStep].output}</p>
              </div>
              <div className="mt-10">
                <div className="flex justify-between text-[9px] text-slate-400">
                  <span>Preparation route</span>
                  <span>{activeStep + 1} of {steps.length}</span>
                </div>
                <div className="mt-3 flex gap-1.5">
                  {steps.map((step, i) => (
                    <span key={step.label} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= activeStep ? "bg-blue-600" : "bg-slate-200"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductEcosystem({ role }) {
  const products = [
    {
      no: "01",
      name: "Resume Intelligence",
      description: "Understand your resume and job description through structured profile and role context.",
      detail: "Profile + job context",
      href: "/platform/resume-intelligence",
      icon: "CV",
    },
    {
      no: "02",
      name: "Technical Assessments",
      description: "Test your technical knowledge through structured multiple-choice assessments.",
      detail: "MCQ-based evaluation",
      href: "/platform/assessments",
      icon: "QA",
    },
    {
      no: "03",
      name: "AI Interview Engine",
      description: "Practice contextual text-based interviews with follow-up questions.",
      detail: "Interview practice",
      href: "/platform/ai-interview",
      icon: "AI",
    },
    {
      no: "04",
      name: "Performance Analytics",
      description: "Review available assessment and interview outcomes to guide your next step.",
      detail: "Performance review",
      href: "/platform/performance-analytics",
      icon: "AN",
    },
  ];

  return (
    <section className="bg-white px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <SectionTag>The InterCrack ecosystem</SectionTag>
        <h2 className="mt-7 max-w-[750px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#142345] sm:text-6xl">
          Different tools. One connected preparation experience.
        </h2>

        <div className="mt-16 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#142345] p-7 text-white sm:p-9">
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-blue-300/15" />
            <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full border border-blue-300/15" />
            <div className="relative">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300">Your selected role</p>
              <h3 className="mt-5 text-3xl font-semibold tracking-tight">{role.name}</h3>
              <p className="mt-4 max-w-[300px] text-xs leading-7 text-slate-300">
                Use your role as the starting context for the different stages of preparation.
              </p>
            </div>
            <div className="relative flex items-center justify-between border-t border-white/15 pt-5">
              <span className="text-[9px] text-slate-400">Role-based workflow</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                <Arrow />
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {products.map((product) => (
              <Link
                href={product.href}
                key={product.no}
                className="group rounded-[22px] border border-slate-200 bg-[#f9faff] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-blue-700">/{product.no}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[10px] font-bold text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    {product.icon}
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-[#142345]">{product.name}</h3>
                <p className="mt-3 text-xs leading-6 text-slate-500">{product.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-[9px] font-semibold text-slate-400">{product.detail}</span>
                  <Arrow size={15} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ role }) {
  return (
    <section className="relative overflow-hidden bg-[#0a1223] px-6 py-28 text-white lg:px-14 lg:py-36">
      <div className="absolute -right-24 -top-32 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-48 left-[15%] h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[110px]" />

      <div className="relative mx-auto max-w-[1350px]">
        <SectionTag>Build your role blueprint</SectionTag>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="font-mono text-xs text-blue-300">YOUR NEXT ROLE / {role.short}</p>
            <h2 className="mt-6 max-w-[850px] text-5xl font-semibold leading-[0.96] tracking-[-0.07em] sm:text-7xl lg:text-[88px]">
              Don't leave
              <br />
              preparation
              <br />
              <span className="text-blue-400">to chance.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-[350px] text-sm leading-7 text-slate-400">
              Start with the role you want. Understand the requirements,
              practice your knowledge and build a more intentional approach
              to your next opportunity.
            </p>
            <Link
              href="/signup"
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Start your preparation
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
            InterCrack / Role-Based Preparation
          </span>
          <Link href="/solutions" className="text-xs font-semibold text-slate-400 hover:text-white">
            Explore all solutions →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function RoleBasedPrepClient() {
  const [selectedRoleId, setSelectedRoleId] = useState("frontend");

  const activeRole = roles.find((role) => role.id === selectedRoleId) || roles[0];

  const handleRoleChange = (id) => {
    setSelectedRoleId(id);
  };

  return (
    <main className="overflow-hidden bg-white">
        <TopNav/>
      <HeroIntro activeRole={activeRole} />
      <section className="bg-[#f5f7fc] px-6 pb-24 lg:px-14 lg:pb-32">
        <div className="mx-auto max-w-[1350px]">
          <div className="-mt-2">
            <RoleConsole activeRole={activeRole} onChange={handleRoleChange} />
          </div>
        </div>
      </section>

      <CompetencyLab role={activeRole} />
      <SkillGapExplorer key={activeRole.id} role={activeRole} />
      <QuestionAnatomy role={activeRole} />
      <RoleQuestionBank role={activeRole} />
      <PreparationRoute role={activeRole} />
      <ProductEcosystem role={activeRole} />
      <FinalCTA role={activeRole} />

      <style jsx global>{`
        @keyframes role-enter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes radar-enter {
          from {
            opacity: 0;
            transform: scale(.86);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes question-expand {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .role-enter {
          animation: role-enter .35s ease both;
        }

        .radar-enter {
          animation: radar-enter .55s ease both;
        }

        .question-expand {
          animation: question-expand .25s ease both;
        }

        .role-chip {
          animation: role-enter .45s ease both;
        }

        .radar-shape {
          transform-origin: 150px 150px;
          transition: all .45s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .role-enter,
          .radar-enter,
          .question-expand,
          .role-chip {
            animation: none !important;
          }

          .radar-shape {
            transition: none !important;
          }
        }
      `}</style>
      <Footer/>
    </main>
  );
}

function HeroIntro({ activeRole }) {
  return (
    <section className="relative overflow-hidden bg-[#f5f7fc] px-6 pb-20 pt-24 lg:px-14 lg:pb-28 lg:pt-32">
      <div className="absolute -right-24 top-0 h-[400px] w-[400px] rounded-full bg-blue-200/30 blur-[120px]" />
      <div className="absolute left-[25%] top-20 h-[250px] w-[250px] rounded-full bg-violet-100/50 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1350px] gap-12 lg:grid-cols-[1fr_0.7fr] lg:items-end">
        <div>
          <SectionTag>Role blueprint lab / 01</SectionTag>
          <h1 className="mt-8 max-w-[800px] text-[clamp(3.5rem,7vw,6.8rem)] font-semibold leading-[0.91] tracking-[-0.075em] text-[#142345]">
            Your role.
            <br />
            Your skills.
            <br />
            <span className="text-blue-700">Your blueprint.</span>
          </h1>
        </div>

        <div className="lg:pb-3">
          <p className="max-w-[470px] text-[15px] leading-8 text-slate-600">
            Every job has its own expectations. Explore the skills, technical
            focus areas and interview thinking associated with your target
            profession — then shape a preparation path around it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#role-console" className="inline-flex items-center gap-3 rounded-full bg-[#142345] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-blue-700">
              Explore role selector <Arrow size={15} />
            </a>
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-[10px] font-semibold text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Interactive experience
            </span>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-[1350px]">
        <div className="grid grid-cols-3 border-y border-slate-200 py-5 sm:grid-cols-4">
          {[
            ["06", "Example role profiles"],
            ["04", "Preparation dimensions"],
            ["01", "Connected ecosystem"],
            ["∞", "Ways to keep improving"],
          ].map(([number, label]) => (
            <div key={label} className="py-2 pr-3">
              <p className="text-2xl font-semibold tracking-tight text-[#142345] sm:text-3xl">{number}</p>
              <p className="mt-1 text-[9px] leading-5 text-slate-500 sm:text-[10px]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="role-console" className="absolute bottom-0" />
    </section>
  );
}
