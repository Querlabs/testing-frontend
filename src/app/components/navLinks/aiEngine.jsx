
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
export const metadata = {
  title: "AI Interview Engine | Practice Realistic Interviews with InterCracks",
  description:
    "Prepare for technical and behavioral interviews with the InterCracks AI Interview Engine. Practice personalized interviews based on your resume, job description, experience and skills.",
  keywords: [
    "AI Interview Engine",
    "AI Interview Practice",
    "AI Mock Interview",
    "Online Interview Preparation",
    "Technical Interview Practice",
    "AI Interview Platform",
    "Resume Based Interview",
    "Job Description Based Interview",
    "Interview Preparation Platform",
    "Personalized Mock Interviews",
  ],
  openGraph: {
    title: "AI Interview Engine | InterCracks",
    description:
      "Experience personalized AI interview practice built around your resume, skills and target job role.",
    url: "/platform/ai-interview",
    siteName: "InterCracks",
    type: "website",
  },
};

/* =========================
   ICONS
========================= */

function Arrow({ className = "" }) {
  return (
    <svg
      className={className}
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function Sparkle({ className = "" }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function IconBox({ children, dark = false }) {
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
        dark
          ? "border border-white/10 bg-white/10 text-blue-300"
          : "border border-blue-100 bg-blue-50 text-blue-600"
      }`}
    >
      {children}
    </div>
  );
}

/* =========================
   REUSABLE COMPONENTS
========================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <div
        className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] ${
          light
            ? "border-white/10 bg-white/5 text-blue-300"
            : "border-blue-100 bg-blue-50 text-blue-600"
        }`}
      >
        <Sparkle className="h-3.5 w-3.5" />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl font-bold leading-tight tracking-[-1px] sm:text-4xl lg:text-[46px] ${
          light ? "text-white" : "text-[#14213D]"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base ${
          light ? "text-slate-300" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function FeatureCard({ icon, title, description, number }) {
  return (
    <div className="group rounded-[22px] border border-slate-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(37,99,235,0.08)]">
      <div className="mb-7 flex items-center justify-between">
        <IconBox>{icon}</IconBox>
        <span className="text-xs font-bold tracking-widest text-slate-300">
          {number}
        </span>
      </div>

      <h3 className="text-lg font-bold text-[#17233E] transition-colors group-hover:text-blue-600">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {description}
      </p>
    </div>
  );
}

/* =========================
   HERO MOCK INTERVIEW UI
========================= */

function InterviewPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div className="absolute -inset-5 rounded-[40px] bg-blue-500/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#111D38] shadow-[0_35px_90px_rgba(0,0,0,0.35)]">
        {/* Window header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              <span className="h-2 w-2 rounded-full bg-green-400" />
            </div>

            <span className="ml-3 text-[10px] font-semibold text-slate-400">
              INTERCRACKS / INTERVIEW SESSION
            </span>
          </div>

          <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-[9px] font-bold text-green-300">
            SESSION ACTIVE
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-300">
                AI INTERVIEWER
              </p>
              <h3 className="mt-2 text-lg font-bold text-white">
                Technical Interview
              </h3>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-right">
              <p className="text-[9px] text-slate-400">SESSION</p>
              <p className="mt-1 text-xs font-bold text-white">MAIN PHASE</p>
            </div>
          </div>

          {/* Phase progress */}
          <div className="mb-7 grid grid-cols-4 gap-2">
            {[
              ["Starter", "bg-blue-500"],
              ["Gazer", "bg-blue-500"],
              ["Main", "bg-blue-500"],
              ["End", "bg-white/10"],
            ].map((phase, i) => (
              <div key={phase[0]}>
                <div
                  className={`mb-2 h-1 rounded-full ${phase[1]}`}
                />
                <p
                  className={`text-[9px] font-semibold ${
                    i === 2 ? "text-blue-300" : "text-slate-500"
                  }`}
                >
                  {phase[0]}
                </p>
              </div>
            ))}
          </div>

          {/* AI message */}
          <div className="rounded-2xl border border-blue-400/20 bg-blue-500/[0.08] p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500 text-white">
                <Sparkle className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[11px] font-bold text-white">
                  AI Interviewer
                </p>
                <p className="text-[9px] text-blue-300">
                  Follow-up question
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-200">
              You mentioned that you designed a scalable backend system.
              Can you walk me through how you handled database consistency
              and managed concurrent requests in that architecture?
            </p>
          </div>

          {/* Candidate response */}
          <div className="ml-auto mt-4 max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 p-4">
            <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
              YOUR RESPONSE
            </p>

            <p className="text-xs leading-6 text-slate-300">
              I used MongoDB transactions for critical operations and
              designed the APIs to handle concurrent requests safely...
            </p>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              <span className="text-[10px] text-slate-400">
                Interview in progress
              </span>
            </div>

            <span className="text-[10px] font-semibold text-blue-300">
              Powered by InterCracks AI
            </span>
          </div>
        </div>
      </div>

      {/* Floating intelligence card */}
      <div className="absolute -bottom-7 -left-3 hidden rounded-2xl border border-white/10 bg-white p-4 shadow-[0_15px_45px_rgba(15,23,42,0.18)] sm:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <CheckIcon />
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Context-aware questions
            </p>
            <p className="mt-1 text-[10px] text-slate-500">
              Personalized interview flow
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PAGE
========================= */

export default function AIInterviewPage() {
  const phases = [
    {
      number: "01",
      name: "Starter",
      label: "BUILD THE FOUNDATION",
      title: "Start with a natural conversation.",
      description:
        "The interview begins with an introduction and initial questions. This stage establishes the flow of the session and helps the candidate get comfortable.",
      points: [
        "Candidate introduction",
        "Initial experience questions",
        "Interview context establishment",
      ],
      color: "blue",
    },
    {
      number: "02",
      name: "Gazer",
      label: "UNDERSTAND YOUR EXPERIENCE",
      title: "Look beyond what is written on your resume.",
      description:
        "The interviewer explores your projects, responsibilities and experience to build a more meaningful understanding of your professional background.",
      points: [
        "Project and experience exploration",
        "Ownership and responsibility questions",
        "Identification of technical discussion areas",
      ],
      color: "indigo",
    },
    {
      number: "03",
      name: "Main",
      label: "EVALUATE YOUR EXPERTISE",
      title: "Go deeper into real technical discussions.",
      description:
        "The main interview focuses on role-specific topics, technical understanding, problem-solving and the ability to explain your decisions.",
      points: [
        "Technical and role-specific questions",
        "Dynamic follow-up questions",
        "Evaluation of responses and reasoning",
      ],
      color: "violet",
    },
    {
      number: "04",
      name: "End",
      label: "COMPLETE YOUR SESSION",
      title: "Bring your interview journey together.",
      description:
        "The final phase brings the interview to a close and completes the session workflow so your performance can be reviewed.",
      points: [
        "Interview closure",
        "Session completion",
        "Preparation for performance review",
      ],
      color: "slate",
    },
  ];

  const faqs = [
    {
      question: "What is an AI Interview Engine?",
      answer:
        "An AI Interview Engine is a system that conducts interview practice sessions using artificial intelligence. The InterCracks AI Interview Engine uses candidate information, resume details, job descriptions and interview context to create personalized interview experiences.",
    },
    {
      question: "How does InterCracks personalize interview questions?",
      answer:
        "InterCracks uses information gathered during candidate onboarding, including the selected role, resume, job description and experience level. This information helps establish the context for relevant interview questions and follow-up discussions.",
    },
    {
      question: "Can the AI interviewer ask follow-up questions?",
      answer:
        "Yes. The interview engine is designed to use the candidate's previous responses and discussion context to ask relevant follow-up questions. This helps explore technical understanding, project ownership and the reasoning behind answers.",
    },
    {
      question: "What are the four phases of an InterCracks interview?",
      answer:
        "The interview experience is organized into four phases: Starter, Gazer, Main and End. Each phase has a distinct purpose, from introducing the conversation and understanding candidate experience to conducting deeper technical discussions and completing the session.",
    },
    {
      question: "Can I practice technical interviews for different roles?",
      answer:
        "The platform is designed around role-specific preparation. Candidates can provide their target role and relevant job description to establish interview context for their preparation.",
    },
    {
      question: "Does the AI Interview Engine use my resume?",
      answer:
        "Resume information is part of the candidate context used to support personalized interview preparation. It helps the interview experience relate to the candidate's projects, skills and professional background.",
    },
    {
      question: "Is the InterCracks AI Interview Engine suitable for freshers?",
      answer:
        "Yes. Candidates can provide their target role, experience level and available profile information to establish an appropriate preparation context. The platform is designed to support different stages of a candidate's career.",
    },
    {
      question: "How is an AI mock interview different from a normal mock interview?",
      answer:
        "A traditional mock interview may follow a fixed set of questions. An AI-powered interview experience can use candidate context and previous responses to guide further questions, making practice more personalized and adaptive.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#14213D]">
        <TopNav/>
      {/* =========================
          HERO
      ========================= */}

      <section className="relative overflow-hidden bg-[#0D1730]">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-48 top-0 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-indigo-500/15 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:65px_65px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28">
          {/* Left */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-blue-300">
              <Sparkle className="h-4 w-4" />
              THE NEXT GENERATION OF INTERVIEW PREPARATION
            </div>

            <h1 className="max-w-[650px] text-[43px] font-bold leading-[1.1] tracking-[-1.8px] text-white sm:text-5xl lg:text-[64px]">
              Interviews should test your
              <span className="block bg-gradient-to-r from-blue-300 via-indigo-300 to-cyan-200 bg-clip-text text-transparent">
                potential, not your preparation.
              </span>
            </h1>

            <p className="mt-7 max-w-[570px] text-sm leading-8 text-slate-300 sm:text-base">
              Meet the InterCracks AI Interview Engine — a personalized
              interview practice experience built around your resume,
              target job description, experience and skills. Go beyond
              fixed questions and prepare for the conversations that
              actually matter.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="group flex items-center gap-3 rounded-xl bg-[#4776FF] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_35px_rgba(59,104,255,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Start Your Interview Practice
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#how-it-works"
                className="flex items-center gap-2 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-blue-300/50 hover:bg-white/5"
              >
                Explore How It Works
                <span>↓</span>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              {[
                "Resume-aware preparation",
                "Role-specific interviews",
                "Dynamic follow-ups",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-[11px] font-medium text-slate-300"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/20 text-blue-300">
                    <CheckIcon />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <InterviewPreview />
        </div>

        {/* Bottom transition */}
        <div className="relative h-12 bg-white [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </section>

      {/* =========================
          INTRODUCTION
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1250px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-[2px] w-7 bg-blue-600" />
              A DIFFERENT WAY TO PREPARE
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-[-1px] text-[#14213D] sm:text-4xl lg:text-[48px]">
              Your resume tells your story.
              <span className="block text-blue-600">
                Your answers should prove it.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Reading interview questions and memorizing answers can help
              you understand concepts, but real interviews demand much
              more. You need to explain your decisions, demonstrate
              technical understanding, discuss your projects and respond
              confidently to unexpected questions.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              InterCracks approaches interview preparation differently.
              Instead of treating every candidate the same, its AI
              Interview Engine uses candidate-specific information to
              establish context and guide a more relevant interview
              conversation.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          PROBLEM / SOLUTION
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="THE INTERVIEW PREPARATION GAP"
            title="Preparing for interviews should be more than memorizing answers."
            description="A candidate's real capability is reflected in how they think, communicate, solve problems and explain their experience."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[24px] border border-slate-200 bg-white p-7 sm:p-9">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-xl text-red-500">
                  ×
                </div>
                <h3 className="text-lg font-bold text-slate-800">
                  Traditional preparation
                </h3>
              </div>

              <div className="space-y-5">
                {[
                  "Generic questions that may not match your target role.",
                  "Fixed question lists with limited exploration.",
                  "Memorized answers without deeper understanding.",
                  "Limited opportunities to practice explaining decisions.",
                  "Difficulty identifying specific knowledge gaps.",
                ].map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-0.5 text-red-400">✕</span>
                    <p className="text-sm leading-6 text-slate-500">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[24px] bg-[#111D3B] p-7 text-white sm:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-[70px]" />

              <div className="relative mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                  <Sparkle />
                </div>
                <h3 className="text-lg font-bold">
                  The InterCracks approach
                </h3>
              </div>

              <div className="relative space-y-5">
                {[
                  "Preparation shaped around your resume and job description.",
                  "Context-driven questions that explore your experience.",
                  "Follow-up discussions based on previous responses.",
                  "Deeper evaluation of technical understanding and reasoning.",
                  "A structured interview journey across four phases.",
                ].map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-0.5 text-blue-300">
                      <CheckIcon />
                    </span>
                    <p className="text-sm leading-6 text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          CORE FEATURES
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="INTELLIGENT INTERVIEW EXPERIENCE"
            title="Not just an AI asking questions. An engine built to understand your preparation needs."
            description="Every part of the interview experience contributes to a more structured and relevant practice session."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              number="01"
              icon={<Sparkle />}
              title="Personalized Interview Context"
              description="Use your target role, experience level, resume and job description to establish a relevant interview context."
            />

            <FeatureCard
              number="02"
              icon={<span className="text-xl">◎</span>}
              title="Resume & Project Exploration"
              description="Explore the projects, responsibilities and skills that form the foundation of your professional experience."
            />

            <FeatureCard
              number="03"
              icon={<span className="text-xl">↗</span>}
              title="Dynamic Follow-up Questions"
              description="Move beyond one-way questioning with follow-ups that explore the candidate's previous answers."
            />

            <FeatureCard
              number="04"
              icon={<span className="text-xl">⌘</span>}
              title="Technical Discussions"
              description="Practice explaining technical concepts, architecture decisions, algorithms and real-world engineering problems."
            />

            <FeatureCard
              number="05"
              icon={<span className="text-xl">◈</span>}
              title="Structured Interview Phases"
              description="Progress through Starter, Gazer, Main and End phases, each designed for a different part of the interview."
            />

            <FeatureCard
              number="06"
              icon={<span className="text-xl">▤</span>}
              title="Performance Evaluation"
              description="Review interview responses and identify areas where your technical knowledge and explanations can improve."
            />
          </div>
        </div>
      </section>

      {/* =========================
          RESUME + JD INTELLIGENCE
      ========================= */}

      <section className="overflow-hidden bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="CONTEXT BEFORE QUESTIONS"
            title="A better interview begins with understanding the candidate."
            description="Relevant interview questions need relevant context. InterCracks brings candidate information and job requirements together to establish a more meaningful preparation experience."
          />

          <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_90px_1fr]">
            <div className="rounded-[24px] border border-slate-200 bg-white p-7 sm:p-9">
              <div className="mb-7 flex items-center justify-between">
                <IconBox>
                  <span className="text-xl">▤</span>
                </IconBox>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-blue-600">
                  CANDIDATE CONTEXT
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#17233E]">
                Resume Intelligence
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Your resume contains more than a list of skills. It provides
                a foundation for understanding your professional journey,
                technical experience and the projects you have worked on.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  "Professional experience",
                  "Technical skills and technologies",
                  "Projects and responsibilities",
                  "Experience level and background",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-blue-600">
                      <CheckIcon />
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-sm">
                <span className="text-2xl">+</span>
              </div>
            </div>

            <div className="rounded-[24px] border border-slate-200 bg-white p-7 sm:p-9">
              <div className="mb-7 flex items-center justify-between">
                <IconBox>
                  <span className="text-xl">◎</span>
                </IconBox>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-indigo-600">
                  ROLE CONTEXT
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#17233E]">
                Job Description Intelligence
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Every job role has different expectations. A job
                description helps establish what a candidate needs to
                prepare for in their target opportunity.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  "Required technical skills",
                  "Role-specific expectations",
                  "Relevant responsibilities",
                  "Important preparation areas",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-blue-600">
                      <CheckIcon />
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[22px] bg-gradient-to-r from-[#111D3B] to-[#243D75] p-7 text-center sm:p-9">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-blue-300">
              <Sparkle />
            </div>

            <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
              One context. A more relevant interview experience.
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              By combining candidate background with target job
              requirements, the interview engine can establish a
              preparation context that is more relevant than a generic
              question bank.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          FOUR PHASES
      ========================= */}

      <section
        id="how-it-works"
        className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="THE FOUR-PHASE INTERVIEW JOURNEY"
            title="A structured interview. A deeper understanding."
            description="The InterCracks AI Interview Engine follows a multi-stage workflow that moves from an initial conversation to deeper technical exploration and session completion."
          />

          <div className="relative">
            <div className="absolute bottom-10 left-[27px] top-10 hidden w-px bg-gradient-to-b from-blue-300 via-indigo-300 to-slate-200 md:block" />

            <div className="space-y-5">
              {phases.map((phase, index) => (
                <div
                  key={phase.name}
                  className="relative grid gap-5 md:grid-cols-[58px_1fr] md:gap-7"
                >
                  <div className="relative z-10 hidden h-[58px] w-[58px] items-center justify-center rounded-2xl border border-blue-100 bg-white text-sm font-black text-blue-600 shadow-sm md:flex">
                    {phase.number}
                  </div>

                  <div className="group grid gap-6 rounded-[24px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-[0_15px_40px_rgba(37,99,235,0.06)] sm:p-8 lg:grid-cols-[1fr_0.85fr]">
                    <div>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="text-[10px] font-extrabold tracking-[0.17em] text-blue-600">
                          {phase.label}
                        </span>
                        <span className="h-px w-8 bg-blue-200" />
                        <span className="text-[10px] font-bold text-slate-300">
                          PHASE {phase.number}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold leading-tight tracking-tight text-[#17233E]">
                        {phase.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-slate-500">
                        {phase.description}
                      </p>
                    </div>

                    <div className="flex flex-col justify-center rounded-2xl bg-[#F6F8FC] p-5">
                      <p className="mb-4 text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
                        WHAT HAPPENS
                      </p>

                      <div className="space-y-3">
                        {phase.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-center gap-3"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                              <CheckIcon />
                            </span>
                            <span className="text-xs font-medium leading-5 text-slate-600">
                              {point}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          DYNAMIC FOLLOW UPS
      ========================= */}

      <section className="overflow-hidden bg-[#101B35] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1250px] items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
              <Sparkle />
              BEYOND THE FIRST ANSWER
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[48px]">
              The most valuable question might come
              <span className="text-blue-300"> after your answer.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-300">
              Real technical interviews rarely stop at the first response.
              Interviewers often ask why you selected a particular
              approach, what alternatives you considered and how your
              solution would behave under different conditions.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-300">
              InterCracks is designed to carry forward relevant
              conversation context and explore a candidate's responses
              through follow-up questions. This creates an opportunity to
              practice explaining the thinking behind your answers.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Explore the reasoning behind technical decisions.",
                "Discuss alternative approaches and trade-offs.",
                "Investigate project ownership and implementation details.",
                "Go deeper into concepts mentioned in previous answers.",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <span className="mt-0.5 text-blue-300">
                    <CheckIcon />
                  </span>
                  <p className="text-sm text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation illustration */}
          <div className="relative rounded-[26px] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-blue-300">
                  CONTEXTUAL CONVERSATION
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">
                  One answer. Deeper exploration.
                </h3>
              </div>
              <Sparkle className="text-blue-300" />
            </div>

            <div className="space-y-4">
              <div className="max-w-[95%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.07] p-4">
                <p className="mb-2 text-[9px] font-bold text-blue-300">
                  INTERVIEWER
                </p>
                <p className="text-xs leading-6 text-slate-200">
                  How did you manage database performance in your
                  application?
                </p>
              </div>

              <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-blue-600/20 p-4">
                <p className="mb-2 text-[9px] font-bold text-blue-300">
                  CANDIDATE
                </p>
                <p className="text-xs leading-6 text-slate-200">
                  I used indexing and caching to improve query performance.
                </p>
              </div>

              <div className="max-w-[95%] rounded-2xl rounded-tl-sm border border-blue-400/20 bg-blue-500/10 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkle className="h-4 w-4 text-blue-300" />
                  <p className="text-[9px] font-bold text-blue-300">
                    CONTEXTUAL FOLLOW-UP
                  </p>
                </div>
                <p className="text-xs leading-6 text-white">
                  What would happen if the cached data became outdated?
                  How would you maintain consistency between the cache
                  and your database?
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <p className="text-[10px] text-slate-400">
                Exploring the reasoning behind every answer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          EVALUATION
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1250px] items-center gap-12 lg:grid-cols-2">
          <div className="relative rounded-[26px] border border-slate-200 bg-[#F7F9FD] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-widest text-blue-600">
                  INTERVIEW REVIEW
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#17233E]">
                  Performance Overview
                </h3>
              </div>

              <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                <span className="text-xl">▤</span>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              {[
                ["Technical Understanding", "Review"],
                ["Problem Solving", "Review"],
                ["Communication", "Review"],
                ["System Design", "Review"],
              ].map((item, index) => (
                <div
                  key={item[0]}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold text-slate-700">
                      {item[0]}
                    </p>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-[9px] font-bold text-blue-600">
                      {item[1]}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-400"
                      style={{
                        width: `${[78, 64, 85, 58][index]}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[9px] leading-5 text-slate-400">
              Illustrative interface preview. Actual evaluation depends
              on the interview session and assessment criteria.
            </p>
          </div>

          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-[2px] w-7 bg-blue-600" />
              UNDERSTAND YOUR PERFORMANCE
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#14213D] sm:text-4xl lg:text-[48px]">
              Practice is important.
              <span className="block text-blue-600">
                Knowing what to improve is essential.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-500">
              Interview preparation becomes more meaningful when you can
              review how you performed. InterCracks is designed to
              evaluate interview responses against relevant assessment
              areas and help candidates understand their performance.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              Rather than focusing only on whether an answer sounds
              correct, a structured evaluation can help examine the
              candidate's technical understanding, explanation and
              approach to solving problems.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                "Identify knowledge gaps",
                "Review technical responses",
                "Understand improvement areas",
                "Prepare more strategically",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 text-blue-600">
                    <CheckIcon />
                  </span>
                  <p className="text-xs font-semibold leading-5 text-slate-600">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          HOW IT WORKS
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="YOUR JOURNEY WITH INTERCRACKS"
            title="From your profile to your next interview practice session."
            description="A structured journey that brings your candidate information, interview context and practice experience together."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Create Your Profile",
                description:
                  "Sign up and provide your target role, experience level and relevant candidate information.",
                icon: "♙",
              },
              {
                number: "02",
                title: "Add Resume & JD",
                description:
                  "Provide your resume and target job description to establish your preparation context.",
                icon: "▤",
              },
              {
                number: "03",
                title: "Start Interview",
                description:
                  "Begin a personalized interview session with a structured AI-driven conversation.",
                icon: "✦",
              },
              {
                number: "04",
                title: "Review & Improve",
                description:
                  "Explore your interview performance and identify areas for further preparation.",
                icon: "↗",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative rounded-[22px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl text-blue-600">
                    {step.icon}
                  </div>
                  <span className="text-3xl font-black tracking-tight text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-base font-bold text-[#17233E]">
                  {step.title}
                </h3>

                <p className="mt-3 text-xs leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          WHO IS IT FOR
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="PREPARATION FOR EVERY CAREER STAGE"
            title="Designed for candidates who want to move forward."
            description="Whether you are preparing for your first technical interview or looking for your next professional opportunity, structured interview practice can help you prepare with greater clarity."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Students & Freshers",
                description:
                  "Build interview confidence, explain your academic projects and practice fundamental technical concepts before entering the job market.",
                tag: "START YOUR CAREER",
                icon: "✦",
              },
              {
                title: "Working Professionals",
                description:
                  "Explore your professional experience, discuss real-world implementations and prepare for opportunities that match your next career goal.",
                tag: "LEVEL UP YOUR CAREER",
                icon: "↗",
              },
              {
                title: "Experienced Engineers",
                description:
                  "Go deeper into architecture, technical decisions, system design and the engineering challenges you have handled throughout your career.",
                tag: "DEMONSTRATE EXPERTISE",
                icon: "⌘",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-[24px] border border-slate-200 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <IconBox>
                  <span className="text-xl">{item.icon}</span>
                </IconBox>

                <p className="mt-7 text-[9px] font-extrabold tracking-[0.16em] text-blue-600">
                  {item.tag}
                </p>

                <h3 className="mt-3 text-xl font-bold text-[#17233E]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          FAQ
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1000px]">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Everything you need to know about AI interview practice."
            description="Learn how the InterCracks AI Interview Engine works and how personalized interview preparation can support your career goals."
          />

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 open:border-blue-200 open:shadow-sm sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-bold text-[#17233E] marker:hidden">
                  <span>{faq.question}</span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 max-w-3xl border-t border-slate-100 pt-4 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          FINAL CTA
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-[#101B35] px-7 py-16 text-center sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -left-32 -top-40 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-blue-300">
              <Sparkle className="h-7 w-7" />
            </div>

            <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[50px]">
              Your next interview is an opportunity.
              <span className="block text-blue-300">
                Prepare like it matters.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300">
              Start building the confidence to explain your experience,
              demonstrate your skills and approach your next interview
              with a better preparation strategy.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/signup"
                className="group flex items-center gap-3 rounded-xl bg-[#4776FF] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Start Preparing Today
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/pricing"
                className="flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    <Footer/>
    </main>
  );
}
