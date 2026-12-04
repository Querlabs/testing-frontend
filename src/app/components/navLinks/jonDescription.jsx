
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
export const metadata = {
  title: "Job Description Intelligence | AI-Powered JD Analysis | InterCracks",
  description:
    "Transform job descriptions into structured role intelligence with PreIntel by InterCracks. Organize skills, responsibilities, qualifications and role requirements.",
  keywords: [
    "Job Description Intelligence",
    "AI Job Description Analysis",
    "JD Analysis",
    "Role Intelligence",
    "PreIntel",
    "InterCracks",
  ],
  openGraph: {
    title: "Job Description Intelligence | InterCracks",
    description:
      "Turn job descriptions into structured role intelligence with PreIntel.",
    type: "website",
  },
};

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

function DocumentIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  );
}

/* -------------------------------------------------------
   HERO: JOB DESCRIPTION WORKSPACE
------------------------------------------------------- */

function JDWorkspace() {
  return (
    <div className="relative mx-auto w-full max-w-[590px]">
      <div className="absolute -inset-10 rounded-full bg-violet-400/15 blur-[90px]" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_35px_100px_-35px_rgba(79,70,229,0.3)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
              <DocumentIcon />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Role Intelligence
              </p>
              <p className="text-[10px] text-slate-400">
                PreIntel processing workspace
              </p>
            </div>
          </div>

          <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">
            JD ANALYSIS
          </span>
        </div>

        <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
          {/* Left: JD document */}
          <div className="border-b border-slate-100 p-5 sm:border-b-0 sm:border-r">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Source document
              </span>
              <span className="text-[10px] text-slate-400">JD_001.pdf</span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
                <DocumentIcon />
              </div>

              <p className="text-sm font-bold text-slate-900">
                Full Stack Developer
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Engineering · Illustrative role
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="h-1.5 w-full rounded-full bg-slate-200" />
                <div className="h-1.5 w-[90%] rounded-full bg-slate-200" />
                <div className="h-1.5 w-[75%] rounded-full bg-slate-200" />
                <div className="h-1.5 w-[95%] rounded-full bg-slate-200" />
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Responsibilities
                  </p>
                  <div className="h-1.5 w-[90%] rounded-full bg-indigo-100" />
                  <div className="mt-2 h-1.5 w-[72%] rounded-full bg-indigo-100" />
                </div>

                <div>
                  <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Requirements
                  </p>
                  <div className="h-1.5 w-[85%] rounded-full bg-violet-100" />
                  <div className="mt-2 h-1.5 w-[65%] rounded-full bg-violet-100" />
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[10px] font-medium text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Source document received
            </div>
          </div>

          {/* Right: extracted intelligence */}
          <div className="bg-slate-50/80 p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                Structured role data
              </span>
              <Spark className="h-4 w-4 text-violet-600" />
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Role title
                </p>
                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800">
                  Full Stack Developer
                </div>
              </div>

              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Technical skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Node.js", "MongoDB", "REST APIs"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1.5 text-[9px] font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Role requirements
                </p>
                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                  {[
                    "Frontend development",
                    "Backend development",
                    "Database knowledge",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-[10px] text-slate-600"
                    >
                      <Check className="h-3 w-3 shrink-0 text-indigo-600" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-violet-100 bg-violet-50 p-3">
                <p className="text-[10px] font-bold text-violet-800">
                  Role intelligence
                </p>
                <p className="mt-1 text-[10px] leading-5 text-slate-600">
                  Requirements and skills organized into structured role
                  context.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3">
          <span className="text-[10px] text-slate-400">
            Illustrative product preview
          </span>
          <span className="text-[10px] font-semibold text-slate-500">
            PREINTEL / ROLE INTELLIGENCE
          </span>
        </div>
      </div>

      <div className="absolute -bottom-7 -right-4 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:block">
        <p className="text-[10px] text-slate-400">Structured output</p>
        <p className="mt-1 text-xs font-bold text-slate-900">
          Role context ready
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   REQUIREMENT BREAKDOWN
------------------------------------------------------- */

function RequirementRow({ number, title, description, tags }) {
  return (
    <div className="group border-t border-slate-200 py-6 transition-colors hover:border-indigo-400">
      <div className="grid gap-4 sm:grid-cols-[45px_1fr]">
        <span className="font-mono text-xs text-indigo-600">{number}</span>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700">
              {title}
            </h3>
            <ArrowUpRight className="h-4 w-4 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-600" />
          </div>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
            {description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   PIPELINE
------------------------------------------------------- */

function PipelineNode({ number, title, description, color }) {
  return (
    <div className="relative z-10 flex gap-5">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${color}`}
      >
        {number}
      </div>
      <div className="pt-1">
        <h3 className="text-sm font-bold text-white">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-7 text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   FAQ
------------------------------------------------------- */

function FAQ({ question, answer }) {
  return (
    <details className="group border-b border-slate-200 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-slate-900 marker:hidden">
        {question}
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all group-open:rotate-45 group-open:border-indigo-200 group-open:text-indigo-700">
          +
        </span>
      </summary>

      <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">
        {answer}
      </p>
    </details>
  );
}

/* =======================================================
   MAIN PAGE
======================================================= */

export default function JobDescriptionIntelligencePage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
        <TopNav/>
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-slate-100 bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-indigo-100/60 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-10 lg:pb-32 lg:pt-28">
          <div className="max-w-xl">
            <SectionLabel>
              Role Intelligence · Powered by PreIntel
            </SectionLabel>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[68px]">
              Every role has a{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                blueprint.
              </span>
              <br />
              Understand it.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
              Go beyond job descriptions. Organize role requirements,
              responsibilities, qualifications and technical skills into
              structured job intelligence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-indigo-700"
              >
                Explore JD Intelligence
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/platform/resume-intelligence"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-200 hover:text-indigo-700"
              >
                Resume Intelligence
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6">
              {[
                "Role requirements",
                "Technical skills",
                "Structured context",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-500"
                >
                  <Check className="h-3.5 w-3.5 text-indigo-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <JDWorkspace />
        </div>

        <div className="relative border-t border-slate-100 bg-slate-50/70">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5 lg:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              From job descriptions to role intelligence
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 sm:gap-7">
              <span>JOB DESCRIPTION</span>
              <span className="text-indigo-500">→</span>
              <span>ROLE ANALYSIS</span>
              <span className="text-indigo-500">→</span>
              <span className="text-indigo-700">PREINTEL</span>
              <span className="text-indigo-500">→</span>
              <span>ROLE CONTEXT</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <div>
            <SectionLabel>The problem with job descriptions</SectionLabel>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-slate-950 sm:text-5xl">
              A job description contains more than just a job title.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-slate-500">
              A role is defined by multiple dimensions: the work someone will
              perform, the skills they need, the technologies they use and
              the experience expected from them.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-500">
              PreIntel is designed to organize these details into structured
              role intelligence, making the job description more useful to
              the systems that depend on it.
            </p>
          </div>
        </div>
      </section>

      {/* ROLE ANATOMY */}
      <section className="border-y border-slate-100 bg-[#F8F9FD] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <SectionLabel>Inside every job description</SectionLabel>

              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
                Break down the role. Understand every dimension.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500 lg:justify-self-end">
              A structured view of the information that defines a role. Each
              dimension contributes to a more complete understanding of what
              the position requires.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
            {/* Left visual */}
            <div className="relative min-h-[370px] overflow-hidden rounded-2xl bg-[#11152F] p-8 text-white sm:p-10">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-600/30 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">
                <div className="mb-12 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-indigo-300">
                    <DocumentIcon />
                  </div>

                  <span className="font-mono text-[10px] tracking-widest text-slate-400">
                    ROLE / 001
                  </span>
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
                  Role anatomy
                </p>

                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">
                  Understand the complete role, not just its title.
                </h3>

                <div className="mt-9 space-y-3">
                  {[
                    ["01", "What needs to be done"],
                    ["02", "What skills are needed"],
                    ["03", "What experience is expected"],
                    ["04", "What the role demands"],
                  ].map(([number, text]) => (
                    <div
                      key={number}
                      className="flex items-center gap-4 border-b border-white/10 pb-3"
                    >
                      <span className="font-mono text-[10px] text-indigo-300">
                        {number}
                      </span>
                      <span className="text-xs font-medium text-slate-200">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right breakdown */}
            <div className="border-b border-slate-200">
              <RequirementRow
                number="01"
                title="Responsibilities"
                description="Understand the actual work associated with the role, its day-to-day activities and the outcomes expected from the candidate."
                tags={[
                  "Core duties",
                  "Ownership",
                  "Expected outcomes",
                ]}
              />

              <RequirementRow
                number="02"
                title="Technical skills"
                description="Identify the technologies, programming languages, tools, frameworks and technical capabilities mentioned in the role."
                tags={[
                  "Languages",
                  "Frameworks",
                  "Tools",
                  "Technologies",
                ]}
              />

              <RequirementRow
                number="03"
                title="Qualifications"
                description="Organize the educational background, certifications and other qualifications specified in the job description."
                tags={[
                  "Education",
                  "Certifications",
                  "Qualifications",
                ]}
              />

              <RequirementRow
                number="04"
                title="Experience requirements"
                description="Understand the experience expectations, relevant professional background and domain exposure described for the position."
                tags={[
                  "Experience",
                  "Domain",
                  "Professional background",
                ]}
              />

              <RequirementRow
                number="05"
                title="Role context"
                description="Bring together the information that describes the position and its expectations into a structured representation of the role."
                tags={[
                  "Role overview",
                  "Requirements",
                  "Context",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* STRUCTURED INTELLIGENCE */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div>
            <SectionLabel>Structured role intelligence</SectionLabel>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Turn unstructured requirements into organized role context.
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-500">
              Job descriptions are written for people to read. PreIntel helps
              organize their information into structured data that can be
              consumed by other parts of the InterCracks ecosystem.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Organized role requirements",
                "Identified technical skills",
                "Structured responsibilities",
                "Relevant role and experience context",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Structured data visualization */}
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-indigo-100/60 blur-[80px]" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0C1228] shadow-[0_30px_90px_-35px_rgba(49,46,129,0.35)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs font-bold text-white">
                    role_intelligence.json
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Illustrative structured output
                  </p>
                </div>

                <span className="rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[9px] font-semibold text-emerald-300">
                  JSON
                </span>
              </div>

              <div className="overflow-x-auto p-6 font-mono text-[11px] leading-7 sm:p-8">
                <p className="text-slate-500">{"{"}</p>

                <div className="pl-4">
                  <p>
                    <span className="text-violet-300">"role_title"</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-emerald-300">
                      "Full Stack Developer"
                    </span>
                    <span className="text-slate-500">,</span>
                  </p>

                  <p>
                    <span className="text-violet-300">"technical_skills"</span>
                    <span className="text-slate-500">: [</span>
                  </p>

                  <div className="pl-5 text-emerald-300">
                    <p>"React.js",</p>
                    <p>"Node.js",</p>
                    <p>"MongoDB",</p>
                    <p>"REST APIs"</p>
                  </div>

                  <p className="text-slate-500">],</p>

                  <p>
                    <span className="text-violet-300">"responsibilities"</span>
                    <span className="text-slate-500">: [</span>
                  </p>

                  <div className="pl-5 text-emerald-300">
                    <p>"Frontend development",</p>
                    <p>"Backend development"</p>
                  </div>

                  <p className="text-slate-500">],</p>

                  <p>
                    <span className="text-violet-300">"qualifications"</span>
                    <span className="text-slate-500">: [...],</span>
                  </p>

                  <p>
                    <span className="text-violet-300">"experience_context"</span>
                    <span className="text-slate-500">: {"{"}</span>
                  </p>

                  <div className="pl-5">
                    <p>
                      <span className="text-violet-300">"relevant_domain"</span>
                      <span className="text-slate-500">: </span>
                      <span className="text-emerald-300">"Software"</span>
                    </p>
                  </div>

                  <p className="text-slate-500">{"}"}</p>
                </div>

                <p className="text-slate-500">{"}"}</p>
              </div>

              <div className="border-t border-white/10 bg-white/[0.025] px-6 py-4">
                <p className="text-[10px] text-slate-400">
                  Structured representation · Example only
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PREINTEL PIPELINE */}
      <section className="relative overflow-hidden bg-[#0B1228] py-24 text-white sm:py-32">
        <div className="absolute -right-32 top-0 h-[450px] w-[450px] rounded-full bg-indigo-600/20 blur-[100px]" />
        <div className="absolute -bottom-48 left-1/4 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionLabel light>Inside the PreIntel workflow</SectionLabel>

              <h2 className="max-w-lg text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                A structured understanding of every role.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-slate-400">
                The JD intelligence layer processes role information and
                organizes the relevant details. That structured information
                can then become part of the wider candidate intelligence
                workflow.
              </p>

              <Link
                href="/platform/resume-intelligence"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition-colors hover:text-white"
              >
                Explore Resume Intelligence
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative space-y-10">
              <div className="absolute bottom-8 left-[23px] top-8 w-px bg-gradient-to-b from-blue-400 via-indigo-400 to-violet-400 opacity-40" />

              <PipelineNode
                number="01"
                title="Job description input"
                description="The role document provides the source information, requirements and expectations."
                color="bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/20"
              />

              <PipelineNode
                number="02"
                title="JD intelligence processing"
                description="PreIntel organizes role details, skills, responsibilities and qualifications."
                color="bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20"
              />

              <PipelineNode
                number="03"
                title="Structured role intelligence"
                description="The processed information is represented as structured role context."
                color="bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/20"
              />

              <PipelineNode
                number="04"
                title="Candidate and interview context"
                description="Role intelligence can be combined with resume intelligence to support downstream context building."
                color="bg-white/10 text-white ring-1 ring-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* RESUME + JD */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Two intelligence layers. One context.</SectionLabel>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Understand both sides of the opportunity.
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500 sm:text-base">
              A candidate brings experience and skills. A job brings
              requirements and expectations. InterCracks brings these
              perspectives together through its intelligence workflow.
            </p>
          </div>

          <div className="relative mt-16 grid gap-4 md:grid-cols-[1fr_150px_1fr] md:items-center">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-8 sm:p-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Candidate side
              </span>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-950">
                Resume Intelligence
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                What does the candidate know? What have they built? What
                experience do they bring?
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Skills", "Experience", "Projects"].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-xs font-medium text-blue-800"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href="/platform/resume-intelligence"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-indigo-700"
              >
                Explore Resume Intelligence
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-sm">
                <Spark className="h-5 w-5" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                PreIntel
              </span>

              <div className="hidden h-px w-12 bg-gradient-to-r from-blue-300 to-violet-300 md:block" />
              <ArrowRight className="h-5 w-5 rotate-90 text-indigo-500 md:hidden" />
            </div>

            <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-8 sm:p-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
                Role side
              </span>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-950">
                JD Intelligence
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                What does the role demand? Which skills are needed? What
                responsibilities come with it?
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Requirements", "Skills", "Responsibilities"].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-violet-100 bg-white px-3 py-2 text-xs font-medium text-violet-800"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-indigo-700"
              >
                Explore JD Intelligence
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-7 max-w-xl rounded-xl border border-slate-200 bg-slate-50 px-6 py-5 text-center">
            <p className="text-xs font-semibold text-slate-700">
              Combined intelligence becomes a foundation for interview context.
            </p>
            <Link
              href="/platform/ai-interview"
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-indigo-700 hover:text-blue-700"
            >
              Discover AI Interview Engine
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <SectionLabel>Questions, answered</SectionLabel>

            <h2 className="text-4xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-5xl">
              Get to know JD Intelligence.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Understand how role intelligence fits into the InterCracks
              platform.
            </p>
          </div>

          <div>
            <FAQ
              question="What is Job Description Intelligence?"
              answer="Job Description Intelligence is the process of organizing information from a job description into structured role data, including skills, responsibilities, qualifications and experience requirements."
            />

            <FAQ
              question="What is PreIntel?"
              answer="PreIntel is the intelligence layer behind resume and job description processing. It organizes document information into structured data for use by downstream systems."
            />

            <FAQ
              question="What information can be understood from a JD?"
              answer="The role title, responsibilities, technical skills, qualifications, experience expectations and other role-related information described in the source document."
            />

            <FAQ
              question="How is JD Intelligence different from Resume Intelligence?"
              answer="Resume Intelligence focuses on the candidate's background and experience. JD Intelligence focuses on the role's requirements and expectations. Both contribute to a more complete context."
            />

            <FAQ
              question="How does JD Intelligence help the AI Interview Engine?"
              answer="Structured role information can be combined with candidate intelligence through the context-building workflow, helping provide relevant role context for an interview session."
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#090D20] py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(49,46,129,0.42),transparent_48%),radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.22),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <SectionLabel light>Understand the role behind the opportunity</SectionLabel>

            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-6xl">
              Better interviews start with{" "}
              <span className="text-blue-300">better role intelligence.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
              Bring job requirements, candidate experience and interview
              context together with the InterCracks intelligence ecosystem.
            </p>
          </div>

          <div className="grid gap-4 border-b border-white/10 pb-12 sm:grid-cols-2">
            {/* <Link
              href="/contact"
              className="group flex min-h-[158px] items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(99,102,241,0.6)] sm:p-9"
            >
              <span className="max-w-[210px] text-xl font-bold leading-tight sm:text-2xl">
                Explore Job Description Intelligence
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
              Job Description Intelligence · Powered by PreIntel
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
