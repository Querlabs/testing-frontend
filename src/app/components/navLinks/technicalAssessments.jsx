
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
export const metadata = {
  title: "Technical Assessments | InterCracks",
  description:
    "Evaluate technical knowledge through structured MCQ-based assessments. Create assessments, evaluate candidate responses and review performance with InterCracks.",
  openGraph: {
    title: "Technical Assessments | InterCracks",
    description:
      "A smarter way to evaluate technical knowledge through MCQ-based assessments.",
    type: "website",
  },
};

const Arrow = ({ className = "h-4 w-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Check = ({ className = "h-4 w-4" }) => (
  <svg
    className={className}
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

const Plus = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const SectionLabel = ({ children, dark = false }) => (
  <div
    className={`mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] ${
      dark ? "text-blue-300" : "text-violet-700"
    }`}
  >
    <span
      className={`h-1.5 w-1.5 rounded-full ${
        dark ? "bg-blue-400" : "bg-violet-600"
      }`}
    />
    {children}
  </div>
);

const faqs = [
  {
    q: "What types of assessments are currently supported?",
    a: "The current Technical Assessments experience focuses on multiple-choice question (MCQ) based technical assessments.",
  },
  {
    q: "Does InterCracks currently support coding challenges?",
    a: "No. The current assessment experience is focused on MCQ-based testing, rather than coding challenges.",
  },
  {
    q: "How are assessment responses evaluated?",
    a: "MCQ responses can be evaluated against predefined correct answers to support objective scoring.",
  },
  {
    q: "Can technical assessments be used during recruitment?",
    a: "Yes. They can be included as an additional evaluation step in your candidate screening process.",
  },
  {
    q: "How does this connect with AI Interviews?",
    a: "Technical Assessments and the AI Interview Engine are separate evaluation experiences within the InterCracks platform.",
  },
];

function AssessmentPreview() {
  const options = [
    ["A", "filter()"],
    ["B", "map()"],
    ["C", "reduce()"],
    ["D", "forEach()"],
  ];

  return (
    <div className="relative mx-auto w-full max-w-[610px]">
      <div className="absolute -inset-8 rounded-full bg-blue-500/15 blur-[90px]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101B37] shadow-[0_30px_90px_rgba(0,0,0,.4)]">
        {/* Window header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[11px] text-slate-400">
              candidate.assessment
            </span>
          </div>
          <span className="text-[10px] font-medium text-emerald-300">
            ● Active session
          </span>
        </div>

        <div className="grid sm:grid-cols-[145px_1fr]">
          {/* Question navigation */}
          <aside className="border-b border-white/10 bg-white/[0.02] p-4 sm:border-b-0 sm:border-r">
            <p className="mb-4 text-[9px] font-bold tracking-[0.16em] text-slate-500">
              QUESTIONS
            </p>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-3">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex aspect-square items-center justify-center rounded-md text-[10px] font-medium transition-colors ${
                    i < 6
                      ? "bg-blue-500/15 text-blue-300"
                      : i === 6
                        ? "bg-violet-600 text-white shadow-lg shadow-violet-900/40"
                        : "border border-white/10 text-slate-500"
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            <div className="mt-6 hidden border-t border-white/10 pt-4 sm:block">
              <p className="text-[9px] text-slate-500">COMPLETED</p>
              <p className="mt-1 text-xl font-semibold text-white">06/10</p>
              <div className="mt-3 h-1 rounded-full bg-white/10">
                <div className="h-full w-[60%] rounded-full bg-blue-500" />
              </div>
            </div>
          </aside>

          {/* Question area */}
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">
                  Javascript Fundamentals
                </p>
                <h3 className="mt-2 text-sm font-semibold text-white">
                  Question 07 of 10
                </h3>
              </div>

              <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.08] px-3 py-2 text-right">
                <p className="text-[8px] tracking-wider text-amber-300/70">
                  TIME LEFT
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-amber-300">
                  08:42
                </p>
              </div>
            </div>

            <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="progress-fill h-full w-[70%] rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
            </div>

            <div className="mt-7">
              <span className="text-[9px] font-bold uppercase tracking-wider text-violet-300">
                Multiple choice question
              </span>

              <h4 className="mt-3 max-w-md text-base font-semibold leading-7 text-white sm:text-lg">
                Which array method creates a new array by transforming each
                element?
              </h4>
            </div>

            <div className="mt-6 space-y-2.5">
              {options.map(([letter, answer], i) => (
                <div
                  key={letter}
                  style={{ animationDelay: `${i * 100}ms` }}
                  className={`answer-row flex items-center gap-3 rounded-lg border px-3.5 py-3 ${
                    i === 1
                      ? "border-violet-400/60 bg-violet-500/10"
                      : "border-white/[0.08] bg-white/[0.025] hover:border-blue-400/40"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold ${
                      i === 1
                        ? "bg-violet-600 text-white"
                        : "bg-white/[0.06] text-slate-400"
                    }`}
                  >
                    {letter}
                  </span>
                  <span
                    className={`text-xs ${
                      i === 1
                        ? "font-semibold text-white"
                        : "text-slate-400"
                    }`}
                  >
                    {answer}
                  </span>
                  {i === 1 && (
                    <span className="ml-auto text-violet-300">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-[10px] text-slate-500">
                6 answers submitted
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-[11px] font-semibold text-white">
                Next question <Arrow className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Small status strip */}
      <div className="relative mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#172443] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] text-slate-300">
            Responses are being recorded
          </span>
        </div>
        <span className="text-[9px] text-slate-500">Preview interface</span>
      </div>
    </div>
  );
}

function CapabilityRow({ number, title, description, detail }) {
  return (
    <div className="capability-row group grid gap-4 border-b border-slate-200 py-7 sm:grid-cols-[52px_1fr_1fr] sm:items-start">
      <span className="font-mono text-xs text-violet-600">{number}</span>

      <div>
        <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-violet-700">
          {title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400 sm:justify-end sm:pt-1">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        {detail}
      </div>
    </div>
  );
}

export default function TechnicalAssessmentsPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
        <TopNav/>
      <style>{`
        @keyframes rise {
          from { opacity:0; transform:translateY(22px); }
          to { opacity:1; transform:translateY(0); }
        }

        @keyframes progress {
          from { width:0; }
          to { width:70%; }
        }

        @keyframes answerIn {
          from { opacity:0; transform:translateX(10px); }
          to { opacity:1; transform:translateX(0); }
        }

        @keyframes softGlow {
          0%,100% { opacity:.4; }
          50% { opacity:.8; }
        }

        .reveal {
          animation:rise .75s cubic-bezier(.2,.7,.2,1) both;
        }

        .delay-1 { animation-delay:.12s; }
        .delay-2 { animation-delay:.24s; }
        .delay-3 { animation-delay:.36s; }

        .progress-fill {
          animation:progress 1.5s ease-out both;
        }

        .answer-row {
          animation:answerIn .45s ease-out both;
        }

        .hero-glow {
          animation:softGlow 7s ease-in-out infinite;
        }

        .capability-row {
          transition:padding .3s ease, border-color .3s ease;
        }

        .capability-row:hover {
          padding-left:8px;
          border-color:#a5b4fc;
        }

        .step-line {
          background:linear-gradient(90deg,#3b82f6,#6366f1,#8b5cf6);
          transform-origin:left;
          animation:lineIn 1.2s ease-out both;
        }

        @keyframes lineIn {
          from { transform:scaleX(0); }
          to { transform:scaleX(1); }
        }

        html { scroll-behavior:smooth; }

        @media(prefers-reduced-motion:reduce) {
          *,*::before,*::after {
            animation-duration:.01ms !important;
            animation-iteration-count:1 !important;
            scroll-behavior:auto !important;
            transition-duration:.01ms !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#090F25] text-white">
        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(130,150,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(130,150,255,.35) 1px,transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="hero-glow absolute -right-48 top-0 h-[580px] w-[580px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -left-48 bottom-0 h-[400px] w-[400px] rounded-full bg-violet-700/20 blur-[120px]" />

        <div className="relative mx-auto max-w-[1380px] px-6 pb-24 pt-20 sm:px-10 lg:px-16 lg:pb-32 lg:pt-24">
          <div className="mb-16 flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              INTERCRACKS
              <span className="text-slate-600">/</span>
              PLATFORM
            </div>
            <span className="font-mono text-[9px] tracking-widest text-slate-500">
              PRODUCT 02 — ASSESSMENTS
            </span>
          </div>

          <div className="grid items-center gap-16 lg:grid-cols-[.88fr_1.12fr] lg:gap-14">
            <div className="relative z-10">
              <div className="reveal inline-flex items-center gap-2 border border-blue-400/25 bg-blue-400/[0.08] px-3 py-2 text-[9px] font-bold tracking-[0.14em] text-blue-200">
                TECHNICAL KNOWLEDGE EVALUATION
              </div>

              <h1 className="reveal delay-1 mt-8 max-w-xl text-[46px] font-semibold leading-[1.07] tracking-[-0.055em] sm:text-6xl lg:text-[70px]">
                Know more than
                <span className="block bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                  what a resume says.
                </span>
              </h1>

              <p className="reveal delay-2 mt-7 max-w-lg text-sm leading-8 text-slate-400 sm:text-base">
                Give technical knowledge a place in your hiring process.
                Evaluate candidates through structured MCQ-based assessments
                and make more informed screening decisions.
              </p>

              <div className="reveal delay-3 mt-9 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-950/40 transition-all hover:-translate-y-1 hover:shadow-violet-900/40"
                >
                  Explore Assessments
                  <Arrow className="transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/platform/ai-interview"
                  className="inline-flex items-center gap-3 rounded-lg border border-white/15 px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:border-blue-400/50 hover:bg-white/[0.05]"
                >
                  AI Interview Engine
                  <Arrow />
                </Link>
              </div>

              <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/10 pt-6">
                {[
                  ["01", "Create"],
                  ["02", "Evaluate"],
                  ["03", "Review"],
                ].map(([no, label]) => (
                  <div key={no}>
                    <p className="font-mono text-[10px] text-blue-400">{no}</p>
                    <p className="mt-2 text-xs font-medium text-slate-300">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 lg:pl-4">
              <AssessmentPreview />
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1380px] gap-7 px-6 py-9 sm:grid-cols-3 sm:px-10 lg:px-16">
          {[
            ["01", "Structured questions", "A consistent MCQ experience"],
            ["02", "Objective scoring", "Evaluate predefined answers"],
            ["03", "Candidate outcomes", "Review assessment performance"],
          ].map(([no, title, description], i) => (
            <div
              key={no}
              className={`flex gap-4 ${
                i !== 2 ? "sm:border-r sm:border-slate-200" : ""
              }`}
            >
              <span className="font-mono text-xs text-violet-600">{no}</span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1250px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionLabel>WHY TECHNICAL ASSESSMENTS</SectionLabel>
            <p className="mt-8 text-sm font-medium text-slate-400">
              Hiring should go beyond
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              The claims on a
              <span className="block text-violet-700">resume.</span>
            </h2>
            <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-violet-600" />
          </div>

          <div className="lg:pt-12">
            <p className="max-w-2xl text-xl font-medium leading-relaxed tracking-tight text-slate-800 sm:text-2xl">
              A resume tells you what a candidate has worked on. An assessment
              adds another way to understand what they know.
            </p>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-500">
              Candidates bring different experiences, projects and technical
              backgrounds. A structured MCQ-based assessment gives recruiters
              an additional perspective on technical knowledge before moving
              ahead in the hiring process.
            </p>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-6">
              {["Role-relevant knowledge", "Consistent evaluation", "Additional screening signal"].map(
                (item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-600"
                  >
                    <Check className="h-3.5 w-3.5 text-violet-600" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-[#F6F7FC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1250px]">
          <div className="grid gap-8 lg:grid-cols-[1fr_.55fr] lg:items-end">
            <div>
              <SectionLabel>PLATFORM CAPABILITIES</SectionLabel>
              <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Focused tools.
                <span className="block text-violet-700">
                  Clearer evaluation.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              Everything centered around the core assessment journey — from
              preparing questions to reviewing submitted responses.
            </p>
          </div>

          <div className="mt-12 border-t border-slate-200">
            <CapabilityRow
              number="01"
              title="Assessment Creation"
              description="Build technical assessments around the subjects, skills and knowledge areas relevant to each role."
              detail="PREPARE"
            />
            <CapabilityRow
              number="02"
              title="MCQ Question Structure"
              description="Present structured questions with multiple answer choices for a consistent candidate experience."
              detail="ORGANISE"
            />
            <CapabilityRow
              number="03"
              title="Time-Based Testing"
              description="Use time limits to provide a structured assessment environment for candidates."
              detail="FOCUS"
            />
            <CapabilityRow
              number="04"
              title="Automated Scoring"
              description="Evaluate submitted responses against predefined correct answers for objective scoring."
              detail="EVALUATE"
            />
            <CapabilityRow
              number="05"
              title="Candidate Performance"
              description="Review assessment outcomes to understand candidate performance."
              detail="REVIEW"
            />
            <CapabilityRow
              number="06"
              title="Structured Evaluation"
              description="Add an assessment stage to your candidate evaluation workflow."
              detail="SCREEN"
            />
          </div>
        </div>
      </section>

      {/* QUESTION EXPERIENCE */}
      <section className="relative overflow-hidden bg-[#0C1530] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        <div className="absolute -right-48 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute -left-48 bottom-0 h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1250px] items-center gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionLabel dark>THE CANDIDATE EXPERIENCE</SectionLabel>

            <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Less distraction.
              <span className="block text-blue-300">
                More focus on knowledge.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-slate-400">
              The assessment interface should keep the candidate focused on
              answering questions. Clear question presentation, organised
              answer choices and a structured testing flow make the experience
              straightforward.
            </p>

            <div className="mt-10 space-y-0">
              {[
                "Clear question presentation",
                "Multiple answer choices",
                "Structured testing flow",
                "Objective response evaluation",
              ].map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-[10px] text-blue-400">
                    0{i + 1}
                  </span>
                  <span className="text-sm text-slate-200">{item}</span>
                  <Check className="ml-auto h-3.5 w-3.5 text-blue-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-blue-500/10 blur-2xl" />
            <div className="relative rounded-2xl border border-white/10 bg-[#172443] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.16em] text-blue-300">
                    ASSESSMENT PREVIEW
                  </p>
                  <h3 className="mt-2 text-base font-semibold">
                    Database Fundamentals
                  </h3>
                </div>
                <span className="rounded-md border border-white/10 px-3 py-2 text-[9px] text-slate-400">
                  QUESTION 04
                </span>
              </div>

              <div className="mt-7">
                <h4 className="max-w-md text-lg font-semibold leading-8">
                  What is the primary purpose of an index in a database?
                </h4>

                <div className="mt-6 space-y-2.5">
                  {[
                    "Store duplicate records",
                    "Improve data retrieval efficiency",
                    "Remove all constraints",
                    "Replace the database schema",
                  ].map((option, i) => (
                    <div
                      key={option}
                      className={`flex items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors ${
                        i === 1
                          ? "border-blue-400/60 bg-blue-500/10 text-white"
                          : "border-white/10 bg-white/[0.025] text-slate-400 hover:border-blue-400/30"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold ${
                          i === 1
                            ? "bg-blue-600 text-white"
                            : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-xs">{option}</span>
                      {i === 1 && (
                        <Check className="ml-auto h-3.5 w-3.5 text-blue-300" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-[10px] text-slate-500">
                  Illustrative MCQ interface
                </span>
                <span className="text-[10px] font-semibold text-blue-300">
                  Option B selected
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1250px]">
          <SectionLabel>HOW IT WORKS</SectionLabel>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              A straightforward
              <span className="block text-violet-700">assessment journey.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-slate-500">
              Bring technical knowledge assessment into your candidate
              screening workflow through four simple stages.
            </p>
          </div>

          <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="step-line absolute left-0 right-0 top-[19px] hidden h-px lg:block" />

            {[
              ["01", "Create", "Prepare an MCQ assessment around relevant technical knowledge."],
              ["02", "Assign", "Make the assessment available to candidates in your recruitment process."],
              ["03", "Attempt", "Candidates answer questions and submit their responses."],
              ["04", "Evaluate", "Review submitted responses and candidate outcomes."],
            ].map(([number, title, description]) => (
              <div key={number} className="relative">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-violet-200 bg-white font-mono text-xs font-semibold text-violet-700 transition-all duration-300 hover:border-violet-600 hover:bg-violet-600 hover:text-white">
                  {number}
                </div>
                <h3 className="mt-7 text-lg font-semibold">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="bg-[#F6F7FC] px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px] overflow-hidden rounded-2xl bg-[#0D1733] text-white">
          <div className="grid lg:grid-cols-[1fr_.9fr]">
            <div className="p-8 sm:p-12 lg:p-14">
              <SectionLabel dark>THE INTERCRACKS ECOSYSTEM</SectionLabel>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Different ways to evaluate.
                <span className="block text-blue-300">
                  One platform.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-slate-400">
                Technical Assessments help evaluate knowledge through MCQs.
                The AI Interview Engine provides a separate interview-based
                evaluation experience.
              </p>

              <Link
                href="/platform/ai-interview"
                className="mt-9 inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3.5 text-xs font-bold text-[#101B37] transition-all hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore AI Interview Engine
                <Arrow />
              </Link>
            </div>

            <div className="relative flex flex-col justify-center border-t border-white/10 bg-gradient-to-br from-blue-950/60 to-violet-950/60 p-8 sm:p-12 lg:border-l lg:border-t-0">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[90px]" />

              <div className="relative">
                <div className="border border-blue-300/20 bg-blue-500/[0.08] p-5 transition-colors hover:bg-blue-500/[0.13]">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.16em] text-blue-300">
                      EVALUATION 01
                    </span>
                    <span className="text-[9px] text-emerald-300">MCQ</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">
                    Technical Assessments
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">
                    Knowledge-based evaluation through structured questions.
                  </p>
                </div>

                <div className="flex h-12 items-center pl-8">
                  <div className="h-full w-px bg-gradient-to-b from-blue-400 to-violet-400" />
                </div>

                <div className="border border-violet-300/20 bg-violet-500/[0.08] p-5 transition-colors hover:bg-violet-500/[0.13]">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.16em] text-violet-300">
                      EVALUATION 02
                    </span>
                    <span className="text-[9px] text-violet-300">
                      INTERVIEW
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">
                    AI Interview Engine
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">
                    Interview-based candidate evaluation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1250px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <SectionLabel>COMMON QUESTIONS</SectionLabel>

            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Good questions.
              <span className="block text-violet-700">Clear answers.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">
              Learn more about the current Technical Assessments experience
              and how it fits into the InterCracks platform.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-violet-700 transition-colors hover:text-blue-700"
            >
              Talk to our team <Arrow />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                open={i === 0}
                className="group py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                  <span className="text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                    {faq.q}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all group-open:rotate-45 group-open:border-violet-300 group-open:bg-violet-50 group-open:text-violet-700">
                    <Plus />
                  </span>
                </summary>

                <p className="mt-4 max-w-2xl pr-10 text-sm leading-7 text-slate-500">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#090F25] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-28">
        <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[110px]" />
        <div className="absolute -left-32 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-600/15 blur-[100px]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <SectionLabel dark>READY TO EVALUATE DIFFERENTLY?</SectionLabel>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Make technical knowledge
            <span className="block bg-gradient-to-r from-blue-300 to-violet-400 bg-clip-text text-transparent">
              part of your hiring process.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-slate-400">
            Bring structured MCQ-based assessments into your candidate
            evaluation workflow with InterCracks.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-950/40 transition-all hover:-translate-y-1"
            >
              Get Started
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/platform"
              className="inline-flex items-center gap-3 rounded-lg border border-white/15 px-7 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.06]"
            >
              Explore Platform
              <Arrow />
            </Link>
          </div>

          <p className="mt-12 font-mono text-[9px] tracking-[0.2em] text-slate-600">
            INTERCRACKS — BETTER EVALUATION STARTS HERE
          </p>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
