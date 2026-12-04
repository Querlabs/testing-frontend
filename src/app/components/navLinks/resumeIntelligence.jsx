
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
export const metadata = {
  title: "Resume Intelligence | AI-Powered Resume & JD Analysis | InterCracks",
  description:
    "Transform resumes and job descriptions into structured candidate intelligence with PreIntel by InterCracks.",
  keywords: [
    "Resume Intelligence",
    "AI Resume Analysis",
    "JD Intelligence",
    "Candidate Intelligence",
    "PreIntel",
    "InterCracks",
  ],
  openGraph: {
    title: "Resume Intelligence | InterCracks",
    description:
      "Go beyond resume parsing. Build structured candidate intelligence with PreIntel.",
    type: "website",
  },
};

const ArrowUpRight = ({ className = "h-4 w-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const ArrowRight = ({ className = "h-5 w-5" }) => (
  <svg
    className={className}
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

const Spark = ({ className = "h-5 w-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
    <path d="m19 14 1.1 2.2L22 17l-1.9.8L19 20l-1.1-2.2L16 17l1.9-.8L19 14Z" />
  </svg>
);

const SectionLabel = ({ children, light = false }) => (
  <div
    className={`mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] ${
      light ? "text-blue-300" : "text-blue-700"
    }`}
  >
    <span
      className={`h-1.5 w-1.5 rounded-full ${
        light ? "bg-blue-300" : "bg-blue-600"
      }`}
    />
    {children}
  </div>
);

const IntelligencePreview = () => (
  <div className="relative mx-auto w-full max-w-[590px]">
    <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-[75px]" />

    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_35px_100px_-35px_rgba(30,64,175,0.3)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
            <Spark className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">PreIntel</p>
            <p className="text-[10px] text-slate-400">
              Candidate intelligence workspace
            </p>
          </div>
        </div>

        <span className="flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Analysis complete
        </span>
      </div>

      <div className="grid grid-cols-1 gap-0 sm:grid-cols-[1fr_0.9fr]">
        <div className="border-b border-slate-100 p-5 sm:border-b-0 sm:border-r">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-lg font-bold text-blue-700">
              JD
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Candidate Profile
              </p>
              <p className="text-xs text-slate-400">
                Full Stack Developer
              </p>
            </div>
          </div>

          <div className="mb-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Experience</span>
              <span className="text-xs font-semibold text-slate-800">
                3+ Years
              </span>
            </div>
            <div className="h-px bg-slate-100" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Primary domain</span>
              <span className="text-xs font-semibold text-slate-800">
                Software
              </span>
            </div>
            <div className="h-px bg-slate-100" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Profile source</span>
              <span className="text-xs font-semibold text-slate-800">
                Resume
              </span>
            </div>
          </div>

          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Identified skills
          </p>
          <div className="flex flex-wrap gap-2">
            {["React.js", "Node.js", "MongoDB", "REST APIs", "JavaScript"].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[10px] font-medium text-blue-700"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>

        <div className="bg-slate-50/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-800">
              Intelligence output
            </p>
            <span className="rounded-md bg-violet-100 px-2 py-1 text-[9px] font-semibold text-violet-700">
              STRUCTURED DATA
            </span>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 font-mono text-[10px] leading-5">
            <p className="text-slate-400">{"{"}</p>
            <div className="pl-3">
              <p>
                <span className="text-violet-600">"role"</span>
                <span className="text-slate-500">: </span>
                <span className="text-emerald-600">
                  "Full Stack Developer"
                </span>
              </p>
              <p>
                <span className="text-violet-600">"experience"</span>
                <span className="text-slate-500">: </span>
                <span className="text-amber-600">"3+ years"</span>
              </p>
              <p className="text-violet-600">"skills": [</p>
              <div className="pl-3 text-emerald-600">
                <p>"React.js",</p>
                <p>"Node.js",</p>
                <p>"MongoDB"</p>
              </div>
              <p className="text-violet-600">]</p>
            </div>
            <p className="text-slate-400">{"}"}</p>
          </div>

          <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/80 p-3">
            <div className="mb-1 flex items-center gap-2 text-blue-700">
              <Spark className="h-3.5 w-3.5" />
              <span className="text-[10px] font-bold">PreIntel insight</span>
            </div>
            <p className="text-[10px] leading-5 text-slate-600">
              Resume information is organized into structured candidate
              intelligence for downstream interview context.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3">
        <span className="text-[10px] text-slate-400">
          Illustrative product preview
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-600">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          Resume intelligence pipeline
        </span>
      </div>
    </div>

    <div className="absolute -bottom-7 -left-5 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:block">
      <p className="text-[10px] font-medium text-slate-400">
        Intelligence layer
      </p>
      <p className="mt-1 text-xs font-bold text-slate-900">
        Built for AI interviews
      </p>
    </div>
  </div>
);

const PipelineStep = ({ number, title, description, accent }) => (
  <div className="relative flex gap-4">
    <div
      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${accent}`}
    >
      {number}
    </div>
    <div className="pt-1">
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-xs text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  </div>
);

const Capability = ({ number, title, description }) => (
  <div className="group border-t border-slate-200 py-6 transition-colors hover:border-blue-500">
    <div className="flex items-start justify-between gap-5">
      <div className="flex gap-5">
        <span className="pt-1 font-mono text-xs text-blue-600">{number}</span>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
            {title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
            {description}
          </p>
        </div>
      </div>
      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600" />
    </div>
  </div>
);

const FAQ = ({ question, answer }) => (
  <details className="group border-b border-slate-200 py-5">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-slate-900 marker:hidden">
      {question}
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all group-open:rotate-45 group-open:border-blue-200 group-open:text-blue-700">
        +
      </span>
    </summary>
    <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">
      {answer}
    </p>
  </details>
);

export default function ResumeIntelligencePage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
        <TopNav/>
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-slate-100 bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-blue-100/50 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[500px] w-[500px] rounded-full bg-violet-100/40 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-10 lg:pb-32 lg:pt-28">
          <div className="max-w-xl">
            <SectionLabel>Resume Intelligence · Powered by PreIntel</SectionLabel>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[68px]">
              A resume is more than a{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                document.
              </span>
              <br />
              It is intelligence.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
              Turn resumes and job descriptions into structured intelligence.
              Understand candidate experience, identify skills and build the
              context behind better interviews.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700"
              >
                Explore PreIntel
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/platform/ai-interview"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition-all hover:border-blue-200 hover:text-blue-700"
              >
                AI Interview Engine
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6">
              {[
                "Resume understanding",
                "JD intelligence",
                "Structured context",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-500"
                >
                  <Check className="h-3.5 w-3.5 text-blue-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <IntelligencePreview />
        </div>

        <div className="relative border-t border-slate-100 bg-slate-50/70">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5 lg:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              From raw documents to structured intelligence
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 sm:gap-7">
              <span>RESUME</span>
              <span className="text-blue-500">→</span>
              <span>JOB DESCRIPTION</span>
              <span className="text-blue-500">→</span>
              <span className="text-blue-700">PREINTEL</span>
              <span className="text-blue-500">→</span>
              <span>CANDIDATE CONTEXT</span>
            </div>
          </div>
        </div>
      </section>

      {/* POSITIONING */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <div>
            <SectionLabel>The intelligence layer</SectionLabel>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Stop reading documents.{" "}
              <span className="text-slate-400">
                Start understanding candidates.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-slate-500">
              Traditional resumes contain valuable information, but that
              information is spread across different sections, formats and
              descriptions. PreIntel is designed to organize that information
              into structured intelligence that can be used by the InterCracks
              platform.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-500">
              By bringing resume, job description and experience intelligence
              together, the platform can build a more meaningful foundation
              for personalized interview experiences.
            </p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <SectionLabel>What PreIntel understands</SectionLabel>
              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
                Every document has a deeper story.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500 lg:justify-self-end">
              Extract meaningful information from candidate and role
              documents, then organize it into a structured foundation for
              downstream intelligence.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-[#0B1228] p-8 text-white sm:p-10">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

              <div className="relative">
                <div className="mb-14 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-blue-300">
                  <Spark className="h-5 w-5" />
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Powered by PreIntel
                </p>
                <h3 className="mt-4 max-w-sm text-3xl font-semibold leading-tight tracking-tight">
                  Intelligence that goes beyond parsing.
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                  Organize document information into useful context for the
                  next stage of the candidate journey.
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-blue-300">
                  Explore the intelligence layer
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="border-b border-slate-200">
              <Capability
                number="01"
                title="Resume understanding"
                description="Understand candidate profiles through their skills, experience, qualifications, projects and professional background."
              />
              <Capability
                number="02"
                title="Job description intelligence"
                description="Organize role requirements, responsibilities, qualifications, technologies, must-have skills and preferred skills."
              />
              <Capability
                number="03"
                title="Experience context"
                description="Structure relevant experience information so that candidate background can contribute to a more meaningful interview context."
              />
              <Capability
                number="04"
                title="Skill identification"
                description="Identify and organize technical skills, tools, technologies and domain-related information from the available documents."
              />
            </div>
          </div>
        </div>
      </section>

      {/* INPUTS */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <SectionLabel>Two sides of the story</SectionLabel>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Understand the person. Understand the role.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-500">
              Candidate information and job requirements become more useful
              when they are understood together.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-blue-200 hover:shadow-[0_20px_60px_-35px_rgba(37,99,235,0.3)] sm:p-10">
              <div className="mb-12 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                    <path d="M14 3v5h5M9 13h6M9 17h6" />
                  </svg>
                </div>
                <span className="font-mono text-xs text-slate-300">INPUT 01</span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                Resume Intelligence
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-500">
                Understand the candidate&apos;s professional journey, skills,
                experience, projects and qualifications from their resume.
              </p>

              <div className="mt-9 flex flex-wrap gap-2">
                {["Experience", "Skills", "Projects", "Qualifications"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>

              <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700 group-hover:w-full" />
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-violet-200 hover:shadow-[0_20px_60px_-35px_rgba(124,58,237,0.3)] sm:p-10">
              <div className="mb-12 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M4 5h16M4 10h16M4 15h10M4 20h7" />
                    <path d="m17 16 2 2 3-4" />
                  </svg>
                </div>
                <span className="font-mono text-xs text-slate-300">INPUT 02</span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                JD Intelligence
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-500">
                Understand what the role demands through required skills,
                responsibilities, technologies and qualifications.
              </p>

              <div className="mt-9 flex flex-wrap gap-2">
                {[
                  "Requirements",
                  "Responsibilities",
                  "Technologies",
                  "Role context",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700 group-hover:w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="relative overflow-hidden bg-[#0B1228] py-24 text-white sm:py-32">
        <div className="absolute -right-32 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute -bottom-48 left-1/4 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionLabel light>How the intelligence flows</SectionLabel>
              <h2 className="max-w-lg text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                From documents to interview context.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-8 text-slate-400">
                PreIntel forms the intelligence foundation. The structured
                information can then be brought together to help the Interview
                Engine build context for a candidate&apos;s session.
              </p>

              <Link
                href="/platform/ai-interview"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition-colors hover:text-white"
              >
                Discover AI Interview Engine
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative space-y-9">
              <div className="absolute bottom-8 left-[21px] top-8 w-px bg-gradient-to-b from-blue-400 via-indigo-400 to-violet-400 opacity-40" />

              <PipelineStep
                number="01"
                title="Document inputs"
                description="Resume and job description provide the source information."
                accent="bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/20"
              />
              <PipelineStep
                number="02"
                title="PreIntel processing"
                description="Resume and JD intelligence layers organize relevant information."
                accent="bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20"
              />
              <PipelineStep
                number="03"
                title="Context building"
                description="Relevant candidate, role and experience intelligence is brought together."
                accent="bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/20"
              />
              <PipelineStep
                number="04"
                title="AI Interview Engine"
                description="Structured context becomes part of the foundation for a personalized interview session."
                accent="bg-white/10 text-white ring-1 ring-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Part of the InterCracks ecosystem</SectionLabel>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Better interviews begin with better context.
            </h2>
            <p className="mt-6 text-sm leading-7 text-slate-500 sm:text-base">
              Resume Intelligence is one layer of a connected platform
              designed to make candidate preparation more meaningful.
            </p>
          </div>

          <div className="relative mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600">
                  Layer 01
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  PreIntel
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Resume, JD and experience intelligence.
                </p>
              </div>

              <div className="flex justify-center text-blue-500">
                <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">
                  Layer 02
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Context Builder
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Brings relevant intelligence into interview context.
                </p>
              </div>

              <div className="flex justify-center text-indigo-500">
                <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
              </div>

              <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-violet-600">
                  Layer 03
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Interview Engine
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Uses session context for personalized interviews.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <p className="text-xs text-slate-500">
                One connected intelligence workflow.
              </p>
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-indigo-700"
              >
                Explore the platform
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <SectionLabel>Questions, answered</SectionLabel>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Understand the intelligence behind the platform.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Learn how Resume Intelligence fits into the InterCracks
              experience.
            </p>
          </div>

          <div>
            <FAQ
              question="What is Resume Intelligence?"
              answer="Resume Intelligence is the layer that processes and organizes information from a candidate's resume into structured candidate intelligence for use across the InterCracks platform."
            />
            <FAQ
              question="What is PreIntel?"
              answer="PreIntel is the intelligence layer behind resume and job description processing. It helps organize document information into structured data that can be used by downstream systems."
            />
            <FAQ
              question="Does it process job descriptions too?"
              answer="Yes. JD Intelligence is part of the PreIntel workflow and is designed to organize role requirements, skills, responsibilities, qualifications and related information."
            />
            <FAQ
              question="How does it connect with the AI Interview Engine?"
              answer="Resume and JD intelligence can be brought together through the context-building layer to provide relevant information for an interview session."
            />
            <FAQ
              question="Is Resume Intelligence an interview platform by itself?"
              answer="No. It is an intelligence layer within the broader InterCracks ecosystem. The AI Interview Engine uses relevant context to power the interview experience."
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#090D20] py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(49,46,129,0.42),transparent_48%),radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.22),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <SectionLabel light>Build with better intelligence</SectionLabel>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-6xl">
              Make every candidate interaction{" "}
              <span className="text-blue-300">more meaningful.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
              Explore how structured resume and job description intelligence
              connects with the InterCracks AI Interview Engine.
            </p>
          </div>

          <div className="grid gap-4 border-b border-white/10 pb-12 sm:grid-cols-2">
            {/* <Link
              href="/contact"
              className="group flex min-h-[158px] items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(99,102,241,0.6)] sm:p-9"
            >
              <span className="max-w-[190px] text-xl font-bold leading-tight sm:text-2xl">
                Explore Resume Intelligence
              </span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center transition-transform duration-300 group-hover:translate-x-2 sm:h-16 sm:w-16">
                <ArrowRight className="h-10 w-10 stroke-[2.2] sm:h-12 sm:w-12" />
              </span>
            </Link>

            <Link
              href="/platform/ai-interview"
              className="group flex min-h-[158px] items-center justify-between gap-5 rounded-2xl border border-white/15 bg-white/[0.035] p-7 transition-all duration-300 hover:border-blue-400/50 hover:bg-white/[0.07] sm:p-9"
            >
              <span className="text-base font-semibold sm:text-lg">
                AI Interview Engine
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white" />
            </Link> */}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Resume Intelligence · Powered by PreIntel
            </p>
            <Link
              href="/platform"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
            >
              Back to platform
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
