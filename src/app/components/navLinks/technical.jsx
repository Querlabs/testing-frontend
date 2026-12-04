
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";

export const metadata = {
  title: "Technical Interview Preparation | InterCrack",
  description:
    "Prepare for technical interviews with structured assessments, contextual AI interview practice and performance insights.",
};

const Arrow = ({ className = "" }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const SectionLabel = ({ children, light = false }) => (
  <div
    className={`flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] ${
      light ? "text-blue-300" : "text-blue-700"
    }`}
  >
    <span className="h-px w-7 bg-current" />
    {children}
  </div>
);

function InterviewHero() {
  return (
    <section className="relative overflow-hidden bg-[#080d1b] text-white">
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.2) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />

      <div className="absolute -right-40 top-10 h-[600px] w-[600px] rounded-full bg-blue-700/20 blur-[130px]" />
      <div className="absolute left-[25%] top-[40%] h-[350px] w-[350px] rounded-full bg-indigo-700/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 pb-24 pt-24 lg:grid-cols-[0.92fr_1.08fr] lg:px-14 lg:pb-32 lg:pt-32">
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200">
              Technical interview preparation
            </span>
          </div>

          <h1 className="mt-9 max-w-[720px] text-[clamp(3.4rem,7vw,6.5rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
            Think
            <br />
            clearly.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
              Answer
            </span>
            <br />
            confidently.
          </h1>

          <p className="mt-9 max-w-[470px] text-[15px] leading-8 text-slate-400">
            Technical interviews test more than what you know. They test how
            you approach problems, explain decisions and connect your
            experience to real-world requirements.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-4 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Start preparing
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/platform/ai-interview"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              Explore AI interviews
              <Arrow />
            </Link>
          </div>

          <div className="mt-16 grid max-w-[460px] grid-cols-3 border-t border-white/10 pt-6">
            {[
              ["01", "Understand"],
              ["02", "Practice"],
              ["03", "Improve"],
            ].map(([number, label]) => (
              <div key={number}>
                <p className="font-mono text-xs text-blue-400">{number}</p>
                <p className="mt-2 text-xs font-medium text-slate-400">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interview room visual */}
        <div className="relative mx-auto w-full max-w-[650px]">
          <div className="absolute -inset-10 rounded-full bg-blue-600/10 blur-[100px]" />

          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0e1729] shadow-[0_40px_120px_rgba(0,0,0,.45)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-400/80" />
                <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
                <span className="h-2 w-2 rounded-full bg-green-400/80" />
                <span className="ml-3 text-[10px] font-medium tracking-wide text-slate-500">
                  INTERVIEW_SESSION / PREVIEW
                </span>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-blue-300">
                Text-based
              </span>
            </div>

            <div className="grid sm:grid-cols-[1fr_155px]">
              <div className="p-5 sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    Interviewer
                  </p>
                  <span className="text-[10px] text-slate-600">01 / 04</span>
                </div>

                <h3 className="mt-6 text-xl font-semibold leading-8 tracking-tight text-white sm:text-2xl">
                  Walk me through a challenging technical problem you solved.
                </h3>

                <p className="mt-4 text-xs leading-6 text-slate-400">
                  Explain the problem, your approach and the reasoning behind
                  your solution.
                </p>

                <div className="mt-9 rounded-xl border border-white/10 bg-[#080f1e] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">
                      Your response
                    </p>
                    <span className="text-[9px] text-slate-600">
                      Sample response
                    </span>
                  </div>
                  <p className="mt-4 text-xs leading-7 text-slate-300">
                    I started by identifying the bottleneck. Then I broke the
                    problem into smaller parts and evaluated possible
                    approaches before implementing the solution...
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    <span className="text-[9px] text-slate-500">
                      Conversation preview
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[9px] text-slate-600">
                    Context-aware follow-up
                  </span>
                  <div className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-[10px] font-semibold text-white">
                    Continue <Arrow />
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 bg-[#0a1221] p-5 sm:border-l sm:border-t-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Session phases
                </p>

                <div className="mt-7 space-y-6">
                  {[
                    ["01", "Starter", "Introduction"],
                    ["02", "Gazer", "Context"],
                    ["03", "Main", "Core interview"],
                    ["04", "End", "Conclusion"],
                  ].map(([n, title, sub], i) => (
                    <div key={n} className="relative flex gap-3">
                      {i !== 3 && (
                        <div className="absolute left-[11px] top-7 h-9 w-px bg-white/10" />
                      )}
                      <span
                        className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold ${
                          i === 2
                            ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,.5)]"
                            : "border border-white/10 bg-white/5 text-slate-500"
                        }`}
                      >
                        {n}
                      </span>
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            i === 2 ? "text-blue-300" : "text-slate-300"
                          }`}
                        >
                          {title}
                        </p>
                        <p className="mt-1 text-[9px] text-slate-600">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-9 border-t border-white/10 pt-5">
                  <p className="text-[9px] uppercase tracking-wider text-slate-600">
                    Session mode
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-300">
                    Contextual practice
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-5 rounded-xl border border-blue-400/20 bg-[#142342] px-5 py-4 shadow-2xl sm:-left-9">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-300">
              The real objective
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Explain your thinking.
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-14">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-600">
            InterCrack / Preparation
          </span>
          <span className="text-xs text-slate-500">
            Preparation is a skill. Build it deliberately.
          </span>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="bg-[#f5f7fb] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel>The challenge</SectionLabel>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.02] tracking-[-0.065em] text-[#101a32] sm:text-6xl">
              Knowing
              <br />
              something
              <br />
              is not the
              <br />
              <span className="text-blue-700">same as</span>
              <br />
              explaining it.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="max-w-[620px] text-lg leading-9 text-slate-600">
              You might understand a concept, have built projects and know the
              fundamentals. But an interview introduces a different challenge:
              communicating that knowledge under questioning.
            </p>

            <div className="mt-12 grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-3">
              {[
                {
                  n: "01",
                  title: "Recall",
                  desc: "Can you bring the right knowledge into the conversation?",
                },
                {
                  n: "02",
                  title: "Reason",
                  desc: "Can you explain why you chose a particular approach?",
                },
                {
                  n: "03",
                  title: "Communicate",
                  desc: "Can you make your thinking easy to understand?",
                },
              ].map((item) => (
                <div key={item.n}>
                  <p className="font-mono text-xs text-blue-700">{item.n}</p>
                  <h3 className="mt-5 text-lg font-semibold text-[#101a32]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PreparationAreas() {
  const areas = [
    {
      number: "01",
      name: "Your technical foundation",
      description:
        "Revisit the technical knowledge relevant to your target role. Use structured MCQ-based assessments to test your understanding.",
      topics: ["Core concepts", "Technical fundamentals", "Knowledge checks"],
      color: "text-blue-300",
      bg: "bg-blue-500",
    },
    {
      number: "02",
      name: "Your project explanations",
      description:
        "Prepare to talk about the work you have done, the problems you encountered and the decisions you made along the way.",
      topics: ["Project walkthroughs", "Problem solving", "Technical decisions"],
      color: "text-violet-300",
      bg: "bg-violet-500",
    },
    {
      number: "03",
      name: "Your interview communication",
      description:
        "Practice answering questions in a contextual AI interview environment and build familiarity with technical conversations.",
      topics: ["Structured answers", "Follow-up questions", "Clear explanations"],
      color: "text-cyan-300",
      bg: "bg-cyan-500",
    },
  ];

  return (
    <section className="overflow-hidden bg-[#0d1425] px-6 py-24 text-white lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel light>What to prepare</SectionLabel>
            <h2 className="mt-7 max-w-[720px] text-4xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-6xl">
              Three dimensions.
              <br />
              <span className="text-slate-500">One stronger candidate.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-sm leading-7 text-slate-400">
            A thoughtful preparation process goes beyond memorising answers.
            Work on the knowledge, reasoning and communication behind them.
          </p>
        </div>

        <div className="mt-20 border-t border-white/10">
          {areas.map((area) => (
            <div
              key={area.number}
              className="group grid gap-8 border-b border-white/10 py-10 transition hover:bg-white/[0.025] sm:grid-cols-[90px_1fr_1fr] sm:gap-12 sm:py-14"
            >
              <div className="flex items-start">
                <span className={`font-mono text-sm ${area.color}`}>
                  / {area.number}
                </span>
              </div>

              <div>
                <h3 className="max-w-[360px] text-2xl font-semibold leading-tight tracking-tight text-white transition group-hover:translate-x-1 sm:text-3xl">
                  {area.name}
                </h3>
              </div>

              <div>
                <p className="max-w-[490px] text-sm leading-7 text-slate-400">
                  {area.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {area.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-slate-400"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InterviewMethod() {
  const phases = [
    {
      n: "01",
      title: "Understand",
      description:
        "Start with your resume, target role and job description to establish relevant interview context.",
    },
    {
      n: "02",
      title: "Think",
      description:
        "Take time to understand the question and structure the reasoning behind your response.",
    },
    {
      n: "03",
      title: "Explain",
      description:
        "Practice communicating your approach through a contextual text-based AI interview session.",
    },
    {
      n: "04",
      title: "Reflect",
      description:
        "Review available outcomes and identify the areas you want to strengthen next.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 lg:px-14 lg:py-32">
      <div className="absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-100/50 blur-[120px]" />

      <div className="relative mx-auto max-w-[1350px]">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionLabel>How preparation works</SectionLabel>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.02] tracking-[-0.065em] text-[#101a32] sm:text-6xl">
              A better
              <br />
              way to
              <br />
              <span className="text-blue-700">show up.</span>
            </h2>
            <p className="mt-7 max-w-[360px] text-sm leading-7 text-slate-500">
              Preparation becomes more useful when you know what each step is
              helping you accomplish.
            </p>
            <Link
              href="/platform/ai-interview"
              className="group mt-9 inline-flex items-center gap-3 text-sm font-bold text-blue-700 hover:text-indigo-700"
            >
              Discover the AI Interview Engine
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute left-[19px] top-6 h-[calc(100%-48px)] w-px bg-gradient-to-b from-blue-500 via-indigo-300 to-slate-200 sm:left-[25px]" />

            <div className="space-y-12">
              {phases.map((phase, i) => (
                <div
                  key={phase.n}
                  className="relative grid grid-cols-[42px_1fr] gap-6 sm:grid-cols-[54px_1fr] sm:gap-9"
                >
                  <div
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white text-[10px] font-bold shadow-sm sm:h-[52px] sm:w-[52px] ${
                      i === 0
                        ? "bg-blue-600 text-white"
                        : "bg-[#eef2ff] text-blue-700"
                    }`}
                  >
                    {phase.n}
                  </div>
                  <div className="border-b border-slate-100 pb-9">
                    <h3 className="text-2xl font-semibold tracking-tight text-[#101a32]">
                      {phase.title}
                    </h3>
                    <p className="mt-3 max-w-[570px] text-sm leading-7 text-slate-500">
                      {phase.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReadinessSection() {
  return (
    <section className="overflow-hidden bg-[#eaf0ff] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto grid max-w-[1350px] items-center gap-16 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SectionLabel>Preparation mindset</SectionLabel>
          <h2 className="mt-8 max-w-[620px] text-4xl font-semibold leading-[1.06] tracking-[-0.06em] text-[#101a32] sm:text-6xl">
            Don't prepare to sound perfect.
            <span className="text-blue-700"> Prepare to think better.</span>
          </h2>
          <p className="mt-7 max-w-[500px] text-sm leading-8 text-slate-600">
            Not every interview question will be familiar. Strong preparation
            is about building the ability to approach unfamiliar problems,
            explain your choices and learn from the experience.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-blue-300/30 blur-[80px]" />

          <div className="relative overflow-hidden rounded-[28px] bg-[#142345] p-8 text-white shadow-2xl sm:p-10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
                A useful reminder
              </span>
              <span className="font-mono text-xs text-slate-500">IC / 01</span>
            </div>

            <div className="mt-14">
              <p className="text-3xl font-semibold leading-[1.18] tracking-tight sm:text-4xl">
                The goal isn't to know every answer.
              </p>
              <p className="mt-5 text-3xl font-semibold leading-[1.18] tracking-tight text-blue-300 sm:text-4xl">
                It's to know how to approach the question.
              </p>
            </div>

            <div className="mt-16 flex items-center justify-between border-t border-white/15 pt-6">
              <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                Think / Explain / Improve
              </span>
              <div className="flex gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-blue-400" />
                <span className="h-1.5 w-3 rounded-full bg-blue-400/40" />
                <span className="h-1.5 w-3 rounded-full bg-blue-400/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#080d1b] px-6 py-28 text-white lg:px-14 lg:py-36">
      <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-blue-700/20 blur-[130px]" />
      <div className="absolute -bottom-52 left-[20%] h-[400px] w-[400px] rounded-full bg-indigo-700/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1350px]">
        <SectionLabel light>Make your next interview count</SectionLabel>

        <div className="mt-9 grid gap-12 lg:grid-cols-[1fr_0.5fr] lg:items-end">
          <h2 className="max-w-[900px] text-5xl font-semibold leading-[0.96] tracking-[-0.07em] sm:text-7xl lg:text-[90px]">
            Your knowledge
            <br />
            deserves a
            <br />
            <span className="text-blue-400">strong answer.</span>
          </h2>

          <div>
            <p className="max-w-[340px] text-sm leading-7 text-slate-400">
              Start building a more deliberate approach to technical interview
              preparation with InterCrack.
            </p>
            <Link
              href="/signup"
              className="group mt-8 inline-flex items-center gap-5 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Start preparing
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
            InterCrack / Technical Interview Preparation
          </span>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-white"
          >
            All solutions <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function TechnicalInterviewPrepPage() {
  return (
    <main className="overflow-hidden bg-white">
      <TopNav/>
      <InterviewHero />
      <ProblemSection />
      <PreparationAreas />
      <InterviewMethod />
      <ReadinessSection />
      <FinalCTA />
      <Footer/>
    </main>
  );
}
