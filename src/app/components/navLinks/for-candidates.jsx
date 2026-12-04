
import Link from "next/link";
import Footer from "../footer";
import TopNav from "../topnav";

export const metadata = {
  title: "For Candidates | InterCrack",
  description:
    "Build confidence, sharpen your skills and prepare for your next career opportunity with InterCrack.",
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

const SectionTag = ({ children, dark = false }) => (
  <div
    className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] ${
      dark ? "text-blue-300" : "text-blue-700"
    }`}
  >
    <span className="h-[6px] w-[6px] rounded-full bg-current" />
    {children}
  </div>
);

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f7f8fc]">
      <div className="absolute inset-0 opacity-[0.35]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#dce2f0 1px, transparent 1px), linear-gradient(90deg, #dce2f0 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "linear-gradient(to right, transparent, black 45%, black)",
          }}
        />
      </div>

      <div className="absolute -right-40 top-10 h-[550px] w-[550px] rounded-full bg-blue-200/30 blur-[110px]" />
      <div className="absolute right-[15%] top-[25%] h-[300px] w-[300px] rounded-full bg-violet-200/30 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-6 pb-24 pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-32 lg:pt-32">
        <div className="relative z-10">
          <SectionTag>For candidates</SectionTag>

          <h1 className="mt-8 max-w-[760px] text-[clamp(3.5rem,7.2vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-[#111a35]">
            Your next
            <br />
            opportunity
            <br />
            <span className="relative inline-block text-blue-700">
              starts here.
              <svg
                className="absolute -bottom-3 left-0 w-full"
                viewBox="0 0 420 15"
                fill="none"
              >
                <path
                  d="M3 10C100 1 290 1 417 9"
                  stroke="#818cf8"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-9 max-w-[490px] text-[16px] leading-8 text-slate-600">
            A better career move starts long before the interview. Build a
            stronger profile, understand your skills and prepare with purpose.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-4 rounded-full bg-[#172344] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Start your journey
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/platform"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#172344] transition hover:text-blue-700"
            >
              Explore the platform
              <Arrow />
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-5 border-t border-slate-200 pt-6">
            <div className="flex -space-x-2">
              {["A", "S", "R", "M"].map((letter, i) => (
                <div
                  key={letter}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f7f8fc] text-xs font-bold text-white ${
                    ["bg-blue-700", "bg-violet-600", "bg-slate-700", "bg-indigo-500"][i]
                  }`}
                >
                  {letter}
                </div>
              ))}
            </div>
            <p className="text-xs leading-5 text-slate-500">
              A more intentional way to prepare
              <br />
              for your next career move.
            </p>
          </div>
        </div>

        {/* Distinctive career-path visual */}
        <div className="relative mx-auto w-full max-w-[570px]">
          <div className="absolute -inset-8 rounded-[48%] bg-gradient-to-br from-blue-200/50 via-violet-100/40 to-transparent blur-3xl" />

          <div className="relative min-h-[520px]">
            <div className="absolute left-[8%] top-[9%] h-[390px] w-[390px] rounded-full border border-blue-200/80" />
            <div className="absolute left-[16%] top-[17%] h-[325px] w-[325px] rounded-full border border-dashed border-indigo-300/80" />

            <div className="absolute left-[47%] top-[4%] h-[90px] w-[90px] rounded-full bg-[#dce6ff] opacity-80 blur-xl" />

            <div className="absolute left-[27%] top-[24%] flex h-[185px] w-[185px] items-center justify-center rounded-full bg-gradient-to-br from-[#1d4ed8] via-[#4f46e5] to-[#7c3aed] shadow-[0_30px_80px_rgba(79,70,229,0.28)]">
              <div className="text-center text-white">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/10">
                  <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"
                      stroke="white"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-100">
                  Your potential
                </p>
                <p className="mt-1 text-xl font-semibold tracking-tight">
                  Unlocked.
                </p>
              </div>
            </div>

            <div className="absolute right-[3%] top-[12%] rotate-3 rounded-2xl border border-white bg-white p-4 shadow-xl shadow-slate-300/40">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Your growth</p>
                  <p className="text-sm font-bold text-slate-800">Keep improving</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-[13%] left-[0%] -rotate-3 rounded-2xl border border-white bg-white p-4 shadow-xl shadow-slate-300/40">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M8 12l3 3 5-6M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Your preparation</p>
                  <p className="text-sm font-bold text-slate-800">Built with intent</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-[5%] right-[8%] rotate-2 rounded-2xl border border-white bg-[#172344] px-5 py-4 text-white shadow-2xl shadow-blue-950/20">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200">
                The next chapter
              </p>
              <p className="mt-1 text-lg font-semibold">Is yours to write.</p>
            </div>

            <div className="absolute left-[8%] top-[16%] h-3 w-3 rounded-full bg-violet-500 shadow-[0_0_0_8px_rgba(139,92,246,0.12)]" />
            <div className="absolute right-[14%] bottom-[31%] h-2.5 w-2.5 rounded-full bg-blue-600 shadow-[0_0_0_7px_rgba(37,99,235,0.12)]" />
          </div>
        </div>
      </div>

      <div className="relative border-t border-slate-200/80">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 px-6 py-5 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
            A more complete preparation experience
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold text-slate-500">
            <span>01 — Understand</span>
            <span>02 — Prepare</span>
            <span>03 — Practice</span>
            <span>04 — Improve</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const stages = [
    {
      number: "01",
      title: "Know your starting point.",
      description:
        "Bring your resume and target job description together. Understand the experience and skills that matter for the opportunity.",
      label: "Understand",
      color: "bg-blue-600",
      detail: "Resume + job description",
    },
    {
      number: "02",
      title: "Build your preparation.",
      description:
        "Identify what you need to work on. Use structured assessments to test your understanding and strengthen your fundamentals.",
      label: "Prepare",
      color: "bg-indigo-600",
      detail: "Skills + assessments",
    },
    {
      number: "03",
      title: "Practice the real conversation.",
      description:
        "Experience text-based AI interview sessions with questions that can adapt to your responses and interview context.",
      label: "Practice",
      color: "bg-violet-600",
      detail: "AI interview practice",
    },
    {
      number: "04",
      title: "Learn from every attempt.",
      description:
        "Review your available performance insights and use them to decide where your next improvement should happen.",
      label: "Improve",
      color: "bg-slate-800",
      detail: "Performance insights",
    },
  ];

  return (
    <section className="bg-white px-6 py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <SectionTag>Your journey</SectionTag>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.05] tracking-[-0.065em] text-[#172344] sm:text-6xl">
              Progress
              <br />
              is not a
              <br />
              <span className="text-blue-700">one-time</span>
              <br />
              event.
            </h2>
            <p className="mt-7 max-w-[340px] text-sm leading-7 text-slate-500">
              Preparation is a process. Each stage gives you a clearer view of
              where you stand and what to work on next.
            </p>
          </div>

          <div className="relative">
            <div className="absolute bottom-12 left-[23px] top-12 w-px bg-gradient-to-b from-blue-300 via-violet-300 to-slate-200 sm:left-[31px]" />

            <div className="space-y-5">
              {stages.map((stage) => (
                <div
                  key={stage.number}
                  className="group relative grid grid-cols-[48px_1fr] gap-5 rounded-[28px] border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_65px_rgba(25,44,88,0.07)] sm:grid-cols-[64px_1fr] sm:gap-7 sm:p-8"
                >
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-white bg-[#eef2ff] text-xs font-bold text-blue-700 shadow-sm sm:h-16 sm:w-16">
                    {stage.number}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`h-1.5 w-7 rounded-full ${stage.color}`} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        {stage.label}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#172344] sm:text-2xl">
                      {stage.title}
                    </h3>
                    <p className="mt-3 max-w-[560px] text-sm leading-7 text-slate-500">
                      {stage.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-500">
                      <span className={`h-1.5 w-1.5 rounded-full ${stage.color}`} />
                      {stage.detail}
                    </div>
                  </div>

                  <div className="pointer-events-none absolute right-7 top-7 text-slate-200 transition group-hover:text-blue-500">
                    <Arrow />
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

function ResumeSection() {
  return (
    <section className="overflow-hidden bg-[#111c3a] text-white">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-12 lg:py-32">
        <div className="relative">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[90px]" />

          <div className="relative mx-auto max-w-[510px]">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
                    PreIntel
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">Profile intelligence</h3>
                </div>
                <div className="rounded-xl border border-blue-300/20 bg-blue-400/10 px-3 py-2 text-[10px] font-semibold text-blue-200">
                  Illustrative preview
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  ["01", "Experience"],
                  ["02", "Technical skills"],
                  ["03", "Role context"],
                  ["04", "Job requirements"],
                ].map(([number, label]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="text-[10px] font-bold text-blue-300">
                      {number}
                    </span>
                    <p className="mt-4 text-sm font-medium text-white/90">{label}</p>
                    <div className="mt-4 h-1 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                        style={{ width: `${[85, 72, 92, 65][Number(number) - 1]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-blue-300/20 bg-blue-400/[0.08] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-200">
                  Structured context
                </p>
                <div className="mt-4 space-y-3 font-mono text-[11px] text-blue-100/70">
                  <p><span className="text-violet-300">{"{"}</span> profile: structured,</p>
                  <p className="pl-4">skills: extracted,</p>
                  <p className="pl-4">experience: identified,</p>
                  <p className="pl-4">role_context: prepared</p>
                  <p><span className="text-violet-300">{"}"}</span></p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-5 rounded-2xl border border-white/10 bg-[#24345f] px-5 py-4 shadow-xl sm:-right-8">
              <p className="text-[10px] text-blue-200">The objective</p>
              <p className="mt-1 text-sm font-semibold">More than a document.</p>
            </div>
          </div>
        </div>

        <div>
          <SectionTag dark>01 / Resume intelligence</SectionTag>
          <h2 className="mt-8 max-w-[580px] text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl">
            Your resume has a story.
            <span className="text-blue-300"> Make it understood.</span>
          </h2>
          <p className="mt-7 max-w-[490px] text-sm leading-8 text-slate-300">
            A resume is more than a list of previous roles. PreIntel helps
            structure resume and job description information into useful
            context for your preparation.
          </p>

          <div className="mt-10 space-y-5">
            {[
              "Understand relevant skills and experience.",
              "Connect your profile with job requirements.",
              "Create structured context for interview preparation.",
            ].map((item, i) => (
              <div key={item} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-400/15 text-[10px] font-bold text-blue-200">
                  0{i + 1}
                </span>
                <p className="text-sm leading-6 text-slate-300">{item}</p>
              </div>
            ))}
          </div>

          <Link
            href="/platform/resume-intelligence"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:text-blue-300"
          >
            Explore Resume Intelligence
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function AssessmentSection() {
  return (
    <section className="overflow-hidden bg-[#f3f5fb] px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1300px] items-center gap-16 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <SectionTag>02 / Technical assessments</SectionTag>
          <h2 className="mt-8 max-w-[590px] text-4xl font-semibold leading-[1.08] tracking-[-0.06em] text-[#172344] sm:text-6xl">
            Confidence comes from knowing what you know.
          </h2>
          <p className="mt-7 max-w-[480px] text-sm leading-8 text-slate-500">
            Test your knowledge through structured MCQ-based assessments.
            Practice answering questions and get a clearer understanding of
            your assessment performance.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            {["MCQ-based practice", "Objective evaluation", "Performance review"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600"
                >
                  {item}
                </span>
              )
            )}
          </div>

          <Link
            href="/platform/assessments"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-bold text-blue-700 hover:text-indigo-700"
          >
            Explore Technical Assessments
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -inset-10 rounded-full bg-indigo-200/50 blur-[80px]" />
          <div className="relative rotate-1 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(24,39,75,0.10)] sm:p-9">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                  Knowledge check
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#172344]">
                  Sample assessment
                </h3>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-2 text-[10px] font-semibold text-blue-700">
                Illustrative
              </span>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Question 03</span>
                <span>Multiple choice</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[60%] rounded-full bg-blue-600" />
              </div>

              <h4 className="mt-7 text-lg font-semibold leading-7 text-[#172344]">
                Which approach is commonly used to manage application state in
                React?
              </h4>

              <div className="mt-6 space-y-3">
                {[
                  ["A", "Direct DOM manipulation"],
                  ["B", "State hooks"],
                  ["C", "SQL queries"],
                  ["D", "CSS selectors"],
                ].map(([letter, answer], i) => (
                  <div
                    key={letter}
                    className={`flex items-center gap-4 rounded-xl border p-4 ${
                      i === 1
                        ? "border-blue-300 bg-blue-50"
                        : "border-slate-100 bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                        i === 1
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {letter}
                    </span>
                    <span
                      className={`text-sm ${
                        i === 1 ? "font-semibold text-blue-800" : "text-slate-600"
                      }`}
                    >
                      {answer}
                    </span>
                    {i === 1 && (
                      <span className="ml-auto text-[10px] font-bold text-blue-700">
                        SELECTED
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-5 rounded-2xl bg-[#172344] px-5 py-4 text-white shadow-xl">
            <p className="text-[10px] text-blue-200">Practice with purpose</p>
            <p className="mt-1 text-sm font-semibold">One question at a time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InterviewSection() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 lg:px-12 lg:py-32">
      <div className="absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-violet-100/70 blur-[100px]" />

      <div className="relative mx-auto max-w-[1300px]">
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-[30px] border border-slate-200 bg-[#f8f9fd] p-5 shadow-[0_30px_80px_rgba(24,39,75,0.08)] sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-200 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
                    AI interview session
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#172344]">
                    Interview practice
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-[10px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Sample conversation
                </div>
              </div>

              <div className="mt-7 space-y-6">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#172344] text-xs font-bold text-white">
                    AI
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                      Interviewer
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Can you explain a technical challenge you worked on and
                      how you approached it?
                    </p>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 p-4 text-white shadow-lg shadow-blue-600/10">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100">
                      Your response
                    </p>
                    <p className="mt-2 text-sm leading-6">
                      I first broke the problem into smaller parts, then
                      identified the main bottleneck...
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xs font-bold text-blue-700">
                    YOU
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#172344] text-xs font-bold text-white">
                    AI
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                      Follow-up
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      What trade-offs did you consider while choosing that
                      solution?
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-5">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-blue-600 to-violet-500" />
                </div>
                <span className="text-[10px] font-semibold text-slate-400">
                  Session preview
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionTag>03 / AI interview engine</SectionTag>
            <h2 className="mt-8 max-w-[570px] text-4xl font-semibold leading-[1.08] tracking-[-0.06em] text-[#172344] sm:text-6xl">
              Don't just think about the interview.
              <span className="text-violet-700"> Practice it.</span>
            </h2>
            <p className="mt-7 max-w-[490px] text-sm leading-8 text-slate-500">
              Prepare through AI-powered text interview sessions. Questions
              can build on your responses and the context gathered from your
              resume and target role.
            </p>

            <div className="mt-9 border-l-2 border-violet-200 pl-5">
              <p className="text-sm font-semibold text-[#172344]">
                Practice with context, not just random questions.
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                The current interview experience is text-based. Voice
                interviews are in development.
              </p>
            </div>

            <Link
              href="/platform/ai-interview"
              className="group mt-10 inline-flex items-center gap-3 text-sm font-bold text-violet-700 hover:text-blue-700"
            >
              Explore AI Interview Engine
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnalyticsSection() {
  const bars = [38, 57, 44, 76, 60, 89, 72, 96, 68, 84];

  return (
    <section className="overflow-hidden bg-[#edf0fa] px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1300px] items-center gap-16 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SectionTag>04 / Performance analytics</SectionTag>
          <h2 className="mt-8 max-w-[580px] text-4xl font-semibold leading-[1.08] tracking-[-0.06em] text-[#172344] sm:text-6xl">
            Improvement becomes meaningful when you can see it.
          </h2>
          <p className="mt-7 max-w-[470px] text-sm leading-8 text-slate-500">
            Use available performance insights to understand assessment and
            interview outcomes, notice areas that need attention and plan your
            next preparation step.
          </p>
          <Link
            href="/platform/performance-analytics"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-bold text-blue-700 hover:text-indigo-700"
          >
            Explore Performance Analytics
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -inset-10 rounded-full bg-blue-200/50 blur-[90px]" />
          <div className="relative rounded-[30px] border border-white bg-white p-6 shadow-[0_30px_80px_rgba(24,39,75,0.09)] sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                  Performance overview
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#172344]">
                  Your progress, in perspective.
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-2 text-[10px] font-semibold text-slate-500">
                Sample view
              </span>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#f5f7fc] p-5">
                <p className="text-xs text-slate-400">Assessment results</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-[#172344]">
                  Review
                </p>
                <p className="mt-2 text-[10px] text-slate-400">
                  Available assessment outcomes
                </p>
              </div>
              <div className="rounded-2xl bg-[#f5f7fc] p-5">
                <p className="text-xs text-slate-400">Interview sessions</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-[#172344]">
                  Reflect
                </p>
                <p className="mt-2 text-[10px] text-slate-400">
                  Review interview performance
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-100 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-700">
                  Illustrative activity chart
                </p>
                <span className="text-[10px] text-slate-400">Sample data</span>
              </div>
              <div className="mt-7 flex h-[145px] items-end gap-2">
                {bars.map((height, i) => (
                  <div key={i} className="flex h-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-blue-700 to-indigo-400 opacity-80 transition-all duration-500 hover:opacity-100"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[9px] text-slate-400">
                <span>Activity</span>
                <span>Illustrative visualization</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="relative overflow-hidden bg-[#101a36] px-6 py-28 text-white lg:px-12 lg:py-36">
      <div className="absolute -left-32 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-48 right-0 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.55fr]">
          <div>
            <SectionTag dark>The next move</SectionTag>
            <h2 className="mt-8 max-w-[850px] text-5xl font-semibold leading-[0.98] tracking-[-0.07em] sm:text-7xl lg:text-[88px]">
              The opportunity
              <br />
              is out there.
              <br />
              <span className="text-blue-300">Get ready for it.</span>
            </h2>
          </div>

          <div className="pb-2">
            <p className="max-w-[350px] text-sm leading-7 text-slate-300">
              Take a more structured approach to your career preparation.
              Understand your profile, practice your skills and keep moving
              forward.
            </p>
            <Link
              href="/signup"
              className="group mt-8 inline-flex items-center gap-5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#172344] transition hover:bg-blue-100"
            >
              Begin your journey
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            InterCrack / For Candidates
          </p>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-white"
          >
            Explore other solutions
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ForCandidatesPage() {
  return (
    <main className="overflow-hidden bg-white">
        <TopNav/>
      <Hero />
      <Journey />
      <ResumeSection />
      <AssessmentSection />
      <InterviewSection />
      <AnalyticsSection />
      <ClosingSection />
      <Footer/>
    </main>
  );
}
