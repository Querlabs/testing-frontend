"use client";
import TopNav from "../topnav";
import Footer from "../footer";
import { useState } from "react";
import Link from "next/link";

const problems = [
  {
    number: "01",
    title: "Preparing without knowing where you stand.",
    description:
      "A student can spend months studying data structures, revising concepts, watching tutorials and solving questions. But how much of that preparation is actually translating into interview readiness?",
    insight:
      "Effort alone doesn't tell you whether you're moving in the right direction.",
    icon: "◈",
  },
  {
    number: "02",
    title: "Knowing the answer isn't the same as explaining it.",
    description:
      "Understanding a concept while studying is different from explaining it under interview conditions. Candidates often struggle to communicate their thought process, justify decisions or respond to unexpected follow-up questions.",
    insight:
      "Interviews evaluate how you think and communicate, not just what you remember.",
    icon: "⌁",
  },
  {
    number: "03",
    title: "Practice doesn't always reflect the real experience.",
    description:
      "Solving questions independently can build knowledge, but an interview introduces a different challenge: unfamiliar questions, follow-ups, time pressure and the need to structure your thoughts.",
    insight:
      "There is a gap between practising a subject and practising an interview.",
    icon: "⌘",
  },
  {
    number: "04",
    title: "Feedback is often missing from the journey.",
    description:
      "After completing a practice session, candidates may still be unsure about what went well, what needs improvement and what they should focus on next.",
    insight:
      "Without reflection, it's difficult to turn practice into measurable improvement.",
    icon: "↗",
  },
];

const interviewReasons = [
  {
    number: "01",
    title: "Learn to think out loud",
    description:
      "An interviewer cannot read your mind. Mock interviews help you practise explaining your approach, making your reasoning understandable and communicating decisions clearly.",
  },
  {
    number: "02",
    title: "Get comfortable with follow-up questions",
    description:
      "An interview is rarely a fixed list of questions. Follow-ups explore your understanding, challenge assumptions and take a conversation in unexpected directions.",
  },
  {
    number: "03",
    title: "Discover gaps you didn't notice",
    description:
      "You might understand a concept in isolation but struggle to apply or explain it in a practical discussion. Interview practice can reveal these gaps.",
  },
  {
    number: "04",
    title: "Build confidence through repetition",
    description:
      "The more familiar you become with interview conversations, the less unfamiliar the experience feels. Repeated practice can help you approach interviews with greater composure.",
  },
];

const phases = [
  {
    number: "01",
    title: "Starter",
    label: "Start the conversation",
    description:
      "Begin with introductions and foundational questions. Get comfortable with the interview environment and establish the conversation.",
  },
  {
    number: "02",
    title: "Gazer",
    label: "Understand the candidate",
    description:
      "Bring profile and preparation context into the conversation. Explore relevant experience and begin asking more contextual questions.",
  },
  {
    number: "03",
    title: "Main",
    label: "Explore technical depth",
    description:
      "Move into deeper technical discussions, assess understanding and explore the candidate's reasoning through relevant follow-up questions.",
  },
  {
    number: "04",
    title: "End",
    label: "Close the interview",
    description:
      "Bring the interview conversation to a structured close and complete the session.",
  },
];

const products = [
  {
    number: "01",
    name: "Resume Intelligence",
    subtitle: "Understand the candidate",
    description:
      "A resume contains more than job titles and skill keywords. Our PreIntel layer processes resume and job-description information to create structured context that can support a more relevant interview experience.",
    capabilities: [
      "Resume information processing",
      "Skill and experience extraction",
      "Job-description context",
      "Structured candidate intelligence",
    ],
    route: "/platform/resume-intelligence",
    symbol: "◈",
  },
  {
    number: "02",
    name: "Technical Assessments",
    subtitle: "Evaluate technical knowledge",
    description:
      "Structured multiple-choice assessments give candidates an opportunity to engage with technical questions and review their assessment performance.",
    capabilities: [
      "MCQ-based assessments",
      "Structured question experience",
      "Assessment results",
      "Technical preparation support",
    ],
    route: "/platform/assessments",
    symbol: "⌘",
  },
  {
    number: "03",
    name: "AI Interview Engine",
    subtitle: "Practise the interview experience",
    description:
      "Our AI interview engine uses candidate and job-related context to power structured text-based mock interview conversations, including dynamic follow-up questions.",
    capabilities: [
      "AI-powered text interviews",
      "Resume and JD context",
      "Dynamic follow-up questions",
      "Multi-phase interview flow",
    ],
    route: "/platform/ai-interview",
    symbol: "⌁",
  },
  {
    number: "04",
    name: "Performance Analytics",
    subtitle: "Understand your performance",
    description:
      "Preparation becomes more useful when candidates can review their available assessment and interview results and use those insights to guide their next steps.",
    capabilities: [
      "Assessment performance overview",
      "Interview result insights",
      "Preparation history",
      "Progress visibility",
    ],
    route: "/platform/performance-analytics",
    symbol: "↗",
  },
];

const audiences = [
  {
    title: "Students & Fresh Graduates",
    description:
      "Build a foundation, understand your preparation gaps and get familiar with the interview experience before entering the professional world.",
    tags: ["First interviews", "Technical preparation", "Interview confidence"],
  },
  {
    title: "Working Professionals",
    description:
      "Prepare for your next career move with a more structured way to review your experience, assess your knowledge and practise interview conversations.",
    tags: ["Career transitions", "Role preparation", "Mock interviews"],
  },
  {
    title: "Recruiters & Organisations",
    description:
      "Explore structured assessments and AI-powered interview experiences as part of a more organised approach to candidate evaluation.",
    tags: ["Candidate assessment", "Interview workflows", "Hiring support"],
  },
];

function Eyebrow({ children, light = false }) {
  return (
    <div
      className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[2px] ${
        light ? "text-blue-300" : "text-blue-700"
      }`}
    >
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, description, light = false }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>

      <h2
        className={`text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[46px] ${
          light ? "text-white" : "text-[#102044]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------
   HERO
------------------------------------------- */

function Hero() {
  const [typed, setTyped] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0B1733] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(37,99,235,0.19),transparent_42%)]" />

      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(148,163,184,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.3)_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:px-12 lg:pb-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="text-[9px] font-bold uppercase tracking-[1.8px] text-blue-200">
                The thinking behind InterCrack
              </span>
            </div>

            <h1 className="max-w-3xl text-[42px] font-bold leading-[1.12] tracking-[-1.8px] sm:text-6xl lg:text-[64px]">
              Preparation is
              <span className="block text-blue-400">not the destination.</span>
              <span className="block text-white">Readiness is.</span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              You can study for months, solve hundreds of questions and
              understand countless concepts. But when the interview begins,
              do you know how prepared you really are?
            </p>

            <p className="mt-4 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
              InterCrack is being built to bridge that gap — connecting
              preparation, assessment, interview practice and performance
              insights in one AI-powered ecosystem.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 text-[11px] font-bold text-white transition-colors hover:bg-blue-500"
              >
                Explore InterCrack
                <span>→</span>
              </Link>

              <a
                href="#the-problem"
                className="inline-flex items-center gap-2 px-3 py-3.5 text-[11px] font-semibold text-slate-300 transition-colors hover:text-white"
              >
                Why we exist
                <span className="text-blue-400">↓</span>
              </a>
            </div>
          </div>

          {/* Preparation vs readiness visual */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 shadow-2xl backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold text-white">
                    The preparation gap
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    A different way to think about readiness
                  </p>
                </div>
                <span className="rounded-md bg-blue-500/15 px-2.5 py-1.5 text-[9px] font-bold text-blue-300">
                  INTERCRACK
                </span>
              </div>

              <div className="space-y-7 py-8">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">
                      What you have prepared
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Preparation
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "DSA",
                      "Projects",
                      "Core concepts",
                      "Resume",
                      "Technical skills",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-white/[0.05] px-3 py-2 text-[10px] font-medium text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-blue-300">
                    The missing connection
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div className="rounded-xl border border-blue-400/30 bg-blue-500/[0.09] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-lg text-white">
                      ?
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        Where do you actually stand?
                      </p>
                      <p className="mt-1 text-[10px] text-blue-200">
                        Knowledge is one part of readiness.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Can you explain?",
                      "Can you apply?",
                      "Can you respond?",
                      "Can you improve?",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-lg border border-white/10 bg-[#0B1733]/70 px-3 py-3 text-[10px] font-medium text-slate-300"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <p className="text-[10px] leading-6 text-slate-400">
                  InterCrack is designed to connect these different parts of
                  your preparation journey.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between px-1">
              <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-slate-500">
                From preparation
              </span>
              <span className="text-blue-400">→</span>
              <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-slate-300">
                Towards readiness
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   PROBLEM STATEMENT
------------------------------------------- */

function ProblemSection() {
  return (
    <section
      id="the-problem"
      className="bg-white px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="01 / The problem"
          title={
            <>
              Students prepare every day.
              <span className="block text-blue-700">
                But where does that preparation lead?
              </span>
            </>
          }
          description="Think about a student preparing for a software engineering interview. They follow roadmaps, study programming concepts, solve problems, build projects and revise technical subjects. Months of effort go into getting ready. Yet one important question often remains unanswered: how close am I to actually being interview-ready?"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl bg-[#F2F6FD] p-7 sm:p-9">
            <span className="text-[10px] font-bold uppercase tracking-[1.8px] text-blue-700">
              The candidate's journey
            </span>

            <div className="mt-8 space-y-0">
              {[
                ["Study", "Learn concepts and fundamentals"],
                ["Practise", "Solve questions and build projects"],
                ["Revise", "Repeat topics and revisit notes"],
                ["Apply", "Start applying for opportunities"],
                ["Interview", "Face a real interview"],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold ${
                        index === 4
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200 bg-white text-blue-700"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    {index !== 4 && (
                      <div className="h-12 w-px bg-slate-200" />
                    )}
                  </div>

                  <div className="pb-7">
                    <p className="text-sm font-bold text-[#102044]">
                      {title}
                    </p>
                    <p className="mt-1 text-xs leading-6 text-slate-500">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-blue-200 bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-blue-700">
                The unanswered question
              </p>
              <p className="mt-3 text-lg font-bold leading-7 text-[#102044]">
                Am I actually ready for the interview?
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-[#102044] sm:text-3xl">
                The missing link is not always more preparation.
              </h3>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                It is often the absence of a structured way to evaluate that
                preparation. Candidates may know what they have studied but
                have limited opportunities to test how effectively they can
                use that knowledge in an interview setting.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600">
                A person may solve questions comfortably alone, yet struggle
                to explain the approach to another person. They may know the
                definition of a concept but find it difficult to apply it to
                a practical scenario. They may have strong projects on their
                resume but struggle to explain the decisions behind them.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600">
                And without meaningful practice and feedback, it can be
                difficult to identify these gaps before the actual interview.
              </p>
            </div>

            <div className="border-l-[3px] border-blue-600 bg-blue-50/70 px-6 py-5">
              <p className="text-lg font-bold leading-8 text-[#102044]">
                The real challenge is connecting what you know with how you
                perform when it matters.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-2">
          {problems.map((problem) => (
            <div
              key={problem.number}
              className="bg-white p-7 transition-colors hover:bg-[#F8FAFE] sm:p-9"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[1.5px] text-blue-700">
                  {problem.number}
                </span>
                <span className="text-2xl text-blue-600">{problem.icon}</span>
              </div>

              <h3 className="max-w-sm text-xl font-bold leading-snug text-[#102044]">
                {problem.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {problem.description}
              </p>

              <p className="mt-6 border-t border-slate-100 pt-5 text-xs font-semibold leading-6 text-blue-800">
                {problem.insight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   WHY MOCK INTERVIEWS
------------------------------------------- */

function MockInterviewSection() {
  return (
    <section className="overflow-hidden bg-[#F3F6FC] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              eyebrow="02 / Why mock interviews matter"
              title={
                <>
                  Studying prepares you for questions.
                  <span className="block text-blue-700">
                    Interviews prepare you for conversations.
                  </span>
                </>
              }
              description="A real interview is not simply a test of memory. It is a conversation where you need to understand questions, explain your reasoning, respond to follow-ups and communicate your experience."
            />

            <div className="mt-10 rounded-2xl bg-[#102044] p-7 text-white sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-blue-300">
                A different kind of preparation
              </p>

              <p className="mt-5 text-2xl font-bold leading-9 tracking-tight">
                Don't wait for your first real interview to discover what
                interview practice feels like.
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                Mock interviews provide a space to practise the experience,
                recognise areas of difficulty and become more comfortable
                with the interview process.
              </p>
            </div>
          </div>

          <div>
            <div className="mb-7 flex items-center justify-between border-b border-slate-200 pb-5">
              <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-slate-500">
                What interview practice helps develop
              </span>
              <span className="text-[10px] font-bold text-blue-700">
                04 KEY AREAS
              </span>
            </div>

            <div className="space-y-0">
              {interviewReasons.map((item, index) => (
                <div
                  key={item.number}
                  className="group grid grid-cols-[45px_1fr] gap-4 border-b border-slate-200 py-7 first:pt-0 last:border-b-0"
                >
                  <span className="pt-1 text-[11px] font-bold text-blue-700">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-lg font-bold text-[#102044] transition-colors group-hover:text-blue-700">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interview difference */}
        <div className="mt-20 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="grid md:grid-cols-2">
            <div className="p-7 sm:p-10">
              <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-slate-400">
                Independent preparation
              </span>

              <h3 className="mt-5 text-2xl font-bold text-[#102044]">
                Knowing the concept
              </h3>

              <div className="mt-7 space-y-4">
                {[
                  "Reading about a technical concept",
                  "Solving a familiar question",
                  "Revising an existing solution",
                  "Knowing what you want to say",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[10px] text-slate-500">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#102044] p-7 text-white sm:p-10">
              <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-blue-300">
                Interview preparation
              </span>

              <h3 className="mt-5 text-2xl font-bold">
                Demonstrating understanding
              </h3>

              <div className="mt-7 space-y-4">
                {[
                  "Understanding an unfamiliar question",
                  "Explaining your approach clearly",
                  "Responding to follow-up questions",
                  "Justifying decisions and trade-offs",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-200"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 text-[10px] text-blue-300">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 bg-blue-50 px-7 py-5 sm:px-10">
            <p className="text-sm font-semibold leading-7 text-[#102044]">
              Both forms of preparation matter. Mock interviews help connect
              technical knowledge with the communication and reasoning
              expected in an interview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   OUR APPROACH
------------------------------------------- */

function ApproachSection() {
  return (
    <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="03 / Our approach"
          title={
            <>
              Preparation should be
              <span className="text-blue-700"> connected.</span>
            </>
          }
          description="We believe the different stages of career preparation should inform one another. Your profile provides context. Assessments help evaluate technical knowledge. Interviews help practise communication and reasoning. Performance insights help guide the next step."
        />

        <div className="mt-16">
          <div className="grid gap-4 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Build context around the candidate's resume, experience, skills and target role.",
                icon: "◈",
              },
              {
                number: "02",
                title: "Assess",
                description:
                  "Engage with structured technical assessments and review available results.",
                icon: "⌘",
              },
              {
                number: "03",
                title: "Practise",
                description:
                  "Experience contextual AI-powered mock interviews and dynamic conversations.",
                icon: "⌁",
              },
              {
                number: "04",
                title: "Improve",
                description:
                  "Reflect on performance and identify meaningful areas to focus on next.",
                icon: "↗",
              },
            ].map((item, index) => (
              <div
                key={item.number}
                className="relative rounded-xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-blue-700">
                    STEP {item.number}
                  </span>
                  <span className="text-2xl text-blue-600">{item.icon}</span>
                </div>

                <h3 className="mt-12 text-xl font-bold text-[#102044]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                {index !== 3 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-xs text-blue-600 lg:flex">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-xl bg-[#102044] px-7 py-6 text-center sm:px-10">
            <p className="text-sm font-semibold leading-7 text-white">
              A connected preparation experience — where each stage adds
              context to the next.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   INTERCRACK ECOSYSTEM
------------------------------------------- */

function EcosystemSection() {
  return (
    <section className="bg-[#F3F6FC] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="04 / The InterCrack ecosystem"
          title={
            <>
              Four connected engines.
              <span className="block text-blue-700">
                One preparation journey.
              </span>
            </>
          }
          description="InterCrack brings together the key components of a modern career preparation experience. Each product addresses a different part of the journey, while contributing to a more contextual overall experience."
        />

        <div className="mt-16 space-y-5">
          {products.map((product, index) => (
            <div
              key={product.number}
              className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-[0.8fr_1.2fr]"
            >
              <div className="flex flex-col justify-between bg-[#102044] p-7 text-white sm:p-9">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[1.5px] text-blue-300">
                      ENGINE / {product.number}
                    </span>
                    <span className="text-3xl text-blue-400">
                      {product.symbol}
                    </span>
                  </div>

                  <p className="mt-12 text-[9px] font-bold uppercase tracking-[1.6px] text-slate-400">
                    {product.subtitle}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    {product.name}
                  </h3>
                </div>

                <Link
                  href={product.route}
                  className="mt-12 inline-flex w-fit items-center gap-3 text-[11px] font-bold text-blue-300 transition-colors hover:text-white"
                >
                  Explore this product
                  <span className="text-base">→</span>
                </Link>
              </div>

              <div className="p-7 sm:p-9 lg:p-10">
                <p className="max-w-2xl text-sm leading-8 text-slate-600">
                  {product.description}
                </p>

                <div className="mt-8 border-t border-slate-100 pt-6">
                  <p className="mb-4 text-[9px] font-bold uppercase tracking-[1.6px] text-slate-400">
                    Key capabilities
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {product.capabilities.map((capability) => (
                      <div
                        key={capability}
                        className="flex items-start gap-3 text-xs font-semibold leading-6 text-[#263957]"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[9px] text-blue-700">
                          ✓
                        </span>
                        {capability}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   PREINTEL
------------------------------------------- */

function PreIntelSection() {
  return (
    <section className="overflow-hidden bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionTitle
              eyebrow="05 / Intelligence behind the experience"
              title={
                <>
                  Context makes
                  <span className="block text-blue-700">
                    preparation more relevant.
                  </span>
                </>
              }
              description="A candidate is more than a collection of skills on a resume. Their experience, projects, responsibilities and target role all contribute to understanding their professional background."
            />

            <p className="mt-6 text-sm leading-8 text-slate-600">
              This is where PreIntel comes in. It serves as the intelligence
              layer that processes resume and job-description information
              into structured context for the interview experience.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-600">
              Instead of approaching every interview as a completely generic
              conversation, the goal is to make the available candidate and
              role information useful when building interview context.
            </p>

            <Link
              href="/platform/resume-intelligence"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-blue-700 transition-colors hover:text-blue-900"
            >
              Explore Resume Intelligence
              <span>→</span>
            </Link>
          </div>

          {/* Context architecture visual */}
          <div className="rounded-2xl border border-slate-200 bg-[#F7F9FD] p-6 sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#102044]">
                  PreIntel context flow
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Conceptual representation
                </p>
              </div>
              <span className="rounded-md bg-blue-100 px-3 py-1.5 text-[9px] font-bold text-blue-700">
                INTELLIGENCE LAYER
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                ["Resume", "Experience & skills"],
                ["Job description", "Role requirements"],
              ].map(([title, subtitle]) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <span className="text-[10px] font-bold text-blue-700">
                    INPUT
                  </span>
                  <p className="mt-4 text-sm font-bold text-[#102044]">
                    {title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-center py-4">
              <span className="text-lg text-blue-600">↓</span>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#102044]">
                  PreIntel
                </span>
                <span className="text-[9px] font-bold text-blue-700">
                  PROCESSING
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">
                Resume and role information is processed into structured
                interview context.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Skills", "Experience", "Role context", "Profile data"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-md border border-blue-200 bg-white px-2.5 py-1.5 text-[9px] font-semibold text-blue-800"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="flex justify-center py-4">
              <span className="text-lg text-blue-600">↓</span>
            </div>

            <div className="rounded-xl bg-[#102044] p-5 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500 text-lg">
                  ⌁
                </span>
                <div>
                  <p className="text-xs font-bold">AI Interview Engine</p>
                  <p className="mt-1 text-[9px] text-slate-400">
                    Contextual interview experience
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-[9px] leading-5 text-slate-400">
              Simplified product architecture illustration, not a live
              system status screen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   AI INTERVIEW ENGINE DETAILS
------------------------------------------- */

function InterviewEngineSection() {
  const [activePhase, setActivePhase] = useState(0);
  const phase = phases[activePhase];

  return (
    <section className="bg-[#102044] px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              light
              eyebrow="06 / The interview experience"
              title={
                <>
                  Don't just prepare for an interview.
                  <span className="block text-blue-300">
                    Experience one.
                  </span>
                </>
              }
              description="The AI Interview Engine is designed to create structured mock interview conversations using the context available from the candidate's profile and target role."
            />

            <p className="mt-6 text-sm leading-8 text-slate-300">
              A useful mock interview should feel more like a conversation
              than a static questionnaire. Questions can lead to follow-ups,
              and the direction of the conversation can evolve as the
              candidate responds.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-300">
              This is the thinking behind our multi-phase interview flow:
              establish the conversation, understand the candidate, explore
              technical depth and bring the session to a close.
            </p>

            <div className="mt-9 rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-blue-300">
                Current experience
              </span>
              <p className="mt-3 text-sm font-semibold leading-7 text-white">
                AI-powered text-based mock interviews with contextual
                questioning and dynamic follow-ups.
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Voice interview capabilities are under development.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-bold text-white">
                  Interview architecture
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Four structured phases
                </p>
              </div>
              <span className="text-[9px] font-bold tracking-widest text-blue-300">
                04 PHASES
              </span>
            </div>

            <div className="mt-8 grid grid-cols-4 gap-2">
              {phases.map((item, index) => (
                <button
                  key={item.number}
                  onClick={() => setActivePhase(index)}
                  className={`rounded-lg border px-2 py-4 text-center transition-all ${
                    activePhase === index
                      ? "border-blue-400 bg-blue-500 text-white"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-blue-300/40"
                  }`}
                >
                  <span className="block text-[9px] font-bold">
                    {item.number}
                  </span>
                  <span className="mt-2 block text-[10px] font-bold">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 min-h-[220px] rounded-xl border border-blue-300/20 bg-blue-500/[0.08] p-6">
              <span className="text-[9px] font-bold uppercase tracking-[1.6px] text-blue-300">
                Phase {phase.number}
              </span>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {phase.label}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {phase.description}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="text-[9px] font-semibold text-slate-500">
                Select a phase to explore the flow
              </span>

              <button
                onClick={() =>
                  setActivePhase((prev) => (prev + 1) % phases.length)
                }
                className="text-[10px] font-bold text-blue-300 hover:text-white"
              >
                Next phase →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   WHO WE BUILD FOR
------------------------------------------- */

function AudienceSection() {
  return (
    <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="07 / Who we build for"
          title={
            <>
              Every career journey is different.
              <span className="block text-blue-700">
                Preparation should recognise that.
              </span>
            </>
          }
          description="Whether someone is preparing for their first opportunity, planning a career transition or building a more structured hiring process, the need for relevant preparation and better evaluation remains important."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="rounded-xl border border-slate-200 p-7 transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-900/5 sm:p-8"
            >
              <span className="text-[10px] font-bold tracking-[1.5px] text-blue-700">
                0{index + 1} / AUDIENCE
              </span>

              <h3 className="mt-8 text-xl font-bold leading-snug text-[#102044]">
                {audience.title}
              </h3>

              <p className="mt-4 min-h-[120px] text-sm leading-7 text-slate-600">
                {audience.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
                {audience.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#F2F6FC] px-3 py-2 text-[9px] font-semibold text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   MISSION & VISION
------------------------------------------- */

function MissionVisionSection() {
  return (
    <section className="bg-[#F3F6FC] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="08 / Our direction"
          title="What we are working towards."
          description="InterCrack is built around a simple belief: people deserve a clearer and more structured way to understand, practise and improve their interview readiness."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-[#102044] p-8 text-white sm:p-10">
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-blue-300">
              Our mission
            </span>

            <h3 className="mt-9 text-3xl font-bold leading-tight tracking-tight">
              Make career preparation more structured, contextual and
              accessible.
            </h3>

            <p className="mt-6 text-sm leading-8 text-slate-300">
              We aim to connect resume intelligence, technical assessments,
              AI-powered mock interviews and performance insights into one
              coherent preparation experience.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-blue-700">
              Our vision
            </span>

            <h3 className="mt-9 text-3xl font-bold leading-tight tracking-tight text-[#102044]">
              A future where preparation leads to greater clarity and
              confidence.
            </h3>

            <p className="mt-6 text-sm leading-8 text-slate-600">
              We envision a world where candidates have better ways to
              understand their strengths, identify areas for development and
              practise for the opportunities they want to pursue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   FINAL CTA
------------------------------------------- */

function FinalCTA() {
  return (
    <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#0B1733] px-7 py-16 text-center sm:px-12 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Eyebrow light>Start with a clearer direction</Eyebrow>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Your preparation deserves
            <span className="block text-blue-400">
              a better direction.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-slate-300">
            Explore a connected approach to career preparation with
            InterCrack. Understand your profile, assess your knowledge,
            practise interviews and reflect on your progress.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 text-[11px] font-bold text-white transition-colors hover:bg-blue-500"
            >
              Get started
              <span>→</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg border border-white/20 px-7 py-4 text-[11px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------
   PAGE
------------------------------------------- */

export default function AboutClient() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#102044]">
      <TopNav/>
      <Hero />
      <ProblemSection />
      <MockInterviewSection />
      <ApproachSection />
      <EcosystemSection />
      <PreIntelSection />
      <InterviewEngineSection />
      <AudienceSection />
      <MissionVisionSection />
      <FinalCTA />
      <Footer/>
    </main>
  );
}