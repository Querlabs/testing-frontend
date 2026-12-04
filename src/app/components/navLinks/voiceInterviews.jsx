
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
export const metadata = {
  title: "AI Voice Interviews | Conversational Interview Practice – InterCracks",
  description:
    "Discover the future of voice-based AI interview practice with InterCracks. Explore conversational interview experiences designed around your resume, job description, technical skills and career goals.",
  keywords: [
    "AI Voice Interviews",
    "Voice Interview Practice",
    "AI Voice Interview Platform",
    "Conversational AI Interview",
    "Mock Voice Interview",
    "AI Interview Preparation",
    "Technical Voice Interview",
    "Interview Communication Practice",
    "AI Interview Simulator",
  ],
  openGraph: {
    title: "AI Voice Interviews | InterCracks",
    description:
      "Explore a more natural approach to AI interview preparation with the InterCracks voice interview experience.",
    url: "/platform/voice-interviews",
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

function MicIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10v2a7 7 0 0 0 14 0v-2" />
      <path d="M12 19v3M8 22h8" />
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

function FeatureCard({ number, icon, title, description }) {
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
   WAVEFORM VISUAL
========================= */

function Waveform({ color = "bg-blue-400", bars = 35 }) {
  const heights = [
    15, 25, 12, 34, 20, 42, 26, 16, 48, 30,
    19, 38, 55, 25, 42, 18, 33, 50, 28, 15,
    40, 58, 24, 36, 18, 47, 30, 52, 20, 39,
    14, 29, 46, 22, 35,
  ];

  return (
    <div className="flex h-14 items-center justify-center gap-[3px]">
      {Array.from({ length: bars }).map((_, index) => (
        <span
          key={index}
          className={`w-[3px] rounded-full ${color}`}
          style={{
            height: `${heights[index % heights.length]}%`,
            opacity: 0.45 + (index % 4) * 0.13,
          }}
        />
      ))}
    </div>
  );
}

/* =========================
   HERO VOICE INTERFACE
========================= */

function VoicePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div className="absolute -inset-8 rounded-full bg-blue-500/15 blur-[90px]" />

      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111D38] shadow-[0_35px_90px_rgba(0,0,0,0.35)]">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <Sparkle className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-white">
                InterCracks AI
              </p>
              <p className="mt-1 text-[9px] text-slate-400">
                Voice interview experience
              </p>
            </div>
          </div>

          <span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-[9px] font-bold text-blue-300">
            IN DEVELOPMENT
          </span>
        </div>

        <div className="p-6 sm:p-8">

          {/* AI visual */}
          <div className="flex flex-col items-center py-5">
            <div className="relative flex h-36 w-36 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-blue-400/10" />
              <div className="absolute inset-3 rounded-full border border-blue-400/20" />
              <div className="absolute inset-6 rounded-full border border-blue-400/20" />

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-white shadow-[0_0_55px_rgba(59,130,246,0.45)]">
                <Sparkle className="h-9 w-9" />
              </div>
            </div>

            <p className="mt-5 text-sm font-bold text-white">
              Meet your AI interviewer
            </p>

            <p className="mt-2 text-[10px] text-slate-400">
              A more natural way to practice interviews
            </p>
          </div>

          {/* Conversation */}
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-widest text-blue-300">
                INTERVIEWER
              </span>
              <span className="text-[9px] text-slate-500">
                Example conversation
              </span>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-200">
              Tell me about a challenging technical project you have
              worked on. What was your role, and how did you approach
              solving the problem?
            </p>

            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-widest text-slate-400">
                CONVERSATIONAL AUDIO CONCEPT
              </p>
              <Waveform color="bg-blue-400" />
            </div>
          </div>

          {/* Mic control illustration */}
          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold text-slate-300">
                Voice interaction concept
              </p>
              <p className="mt-1 text-[9px] text-slate-500">
                Designed for natural conversations
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/15 text-blue-300">
              <MicIcon />
            </div>
          </div>
        </div>
      </div>

      {/* Floating card */}
      <div className="absolute -bottom-7 -left-3 hidden rounded-2xl border border-white/10 bg-white p-4 shadow-[0_15px_45px_rgba(15,23,42,0.18)] sm:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Sparkle />
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-800">
              Context-aware AI
            </p>
            <p className="mt-1 text-[10px] text-slate-500">
              Built around your experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PAGE CONTENT
========================= */

export default function VoiceInterviewsPage() {
  const features = [
    {
      number: "01",
      icon: <MicIcon />,
      title: "Conversational Interview Experience",
      description:
        "Move towards a more natural interview experience where candidates can interact with an AI interviewer through voice-based conversations.",
    },
    {
      number: "02",
      icon: <Sparkle />,
      title: "Context-aware Conversations",
      description:
        "Connect the voice experience with candidate context, resume information and target job requirements for more relevant discussions.",
    },
    {
      number: "03",
      icon: <span className="text-xl">↗</span>,
      title: "Dynamic Follow-up Discussions",
      description:
        "Build on previous answers and explore the reasoning, decisions and technical details behind a candidate's responses.",
    },
    {
      number: "04",
      icon: <span className="text-xl">◈</span>,
      title: "Structured Interview Flow",
      description:
        "Bring voice interactions into the four-stage interview architecture: Starter, Gazer, Main and End.",
    },
    {
      number: "05",
      icon: <span className="text-xl">▤</span>,
      title: "Connected Performance Evaluation",
      description:
        "Connect conversational interview responses with the broader assessment and evaluation workflow.",
    },
    {
      number: "06",
      icon: <span className="text-xl">◎</span>,
      title: "Role-specific Preparation",
      description:
        "Build conversations around the candidate's target role, experience level, resume and job description.",
    },
  ];

  const scenarios = [
    {
      title: "Tell me about yourself",
      description:
        "Practice introducing your background, experience and career journey in a clear and structured way.",
      icon: "01",
    },
    {
      title: "Explain your projects",
      description:
        "Discuss your technical contributions, implementation decisions and challenges from previous projects.",
      icon: "02",
    },
    {
      title: "Solve technical questions",
      description:
        "Prepare to explain technical concepts, problem-solving approaches and the reasoning behind your solutions.",
      icon: "03",
    },
    {
      title: "Handle follow-up questions",
      description:
        "Learn to communicate clearly when an interviewer explores your previous answers in greater depth.",
      icon: "04",
    },
  ];

  const phases = [
    {
      number: "01",
      title: "Starter",
      description:
        "The conversation begins with an introduction and initial questions to establish the interview flow.",
    },
    {
      number: "02",
      title: "Gazer",
      description:
        "The interviewer explores your resume, projects, experience and responsibilities to understand your background.",
    },
    {
      number: "03",
      title: "Main",
      description:
        "The interview moves into deeper technical discussions, role-specific questions and contextual follow-ups.",
    },
    {
      number: "04",
      title: "End",
      description:
        "The interview reaches its conclusion and the session workflow moves towards completion and review.",
    },
  ];

  const faqs = [
    {
      question: "What are AI voice interviews?",
      answer:
        "AI voice interviews are interview practice experiences designed around spoken conversations between a candidate and an AI interviewer. Instead of relying only on written questions and responses, a voice-based experience aims to make interview practice feel more conversational.",
    },
    {
      question: "How are voice interviews different from text-based interviews?",
      answer:
        "Text-based interviews use written questions and typed responses. Voice interviews are designed around spoken interaction, which can provide a different way to practice communicating ideas and explaining technical concepts.",
    },
    {
      question: "Will InterCracks support voice-based interview practice?",
      answer:
        "Voice interviews are part of the InterCracks product roadmap. The platform's current interview engine provides the foundation for a structured interview experience, with a voice interaction layer planned as a future extension.",
    },
    {
      question: "Will the voice interview use my resume?",
      answer:
        "The planned voice experience is intended to connect with the existing interview context, which includes candidate profile information, resume details, experience level and target job description.",
    },
    {
      question: "Can AI voice interviews ask follow-up questions?",
      answer:
        "The InterCracks interview engine is designed around contextual follow-up questions. The planned voice layer will extend this conversational interview architecture to spoken interactions.",
    },
    {
      question: "Are voice interviews useful for technical candidates?",
      answer:
        "Voice-based practice can help technical candidates rehearse how they explain projects, architecture decisions, technical concepts and problem-solving approaches in an interview conversation.",
    },
    {
      question: "Will voice interviews follow the same interview phases?",
      answer:
        "The voice experience is planned around the same four-stage interview architecture: Starter, Gazer, Main and End. This helps maintain consistency between the interview engine and the voice interaction layer.",
    },
    {
      question: "Can freshers use AI voice interviews?",
      answer:
        "The planned experience is intended to support candidates at different career stages. Freshers can benefit from practicing introductions, academic projects, fundamentals and explanations of their technical knowledge.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#14213D]">
        <TopNav/>
      {/* =========================
          HERO
      ========================= */}

      <section className="relative overflow-hidden bg-[#0B1530]">
        <div className="pointer-events-none absolute -left-48 top-0 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:65px_65px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              THE FUTURE OF CONVERSATIONAL INTERVIEWS
            </div>

            <h1 className="max-w-[650px] text-[43px] font-bold leading-[1.1] tracking-[-1.8px] text-white sm:text-5xl lg:text-[64px]">
              Don't just prepare for interviews.
              <span className="block bg-gradient-to-r from-blue-300 via-indigo-300 to-cyan-200 bg-clip-text text-transparent">
                Practice the conversation.
              </span>
            </h1>

            <p className="mt-7 max-w-[570px] text-sm leading-8 text-slate-300 sm:text-base">
              Discover the InterCracks Voice Interview experience —
              a conversational approach to AI-powered interview
              preparation. Built around your resume, target role and
              interview context, it is designed to bring a more natural
              interaction layer to your preparation journey.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-blue-300/20 bg-blue-400/10 px-4 py-3 text-[11px] font-semibold text-blue-200">
              <Sparkle className="h-4 w-4" />
              Voice interaction layer in development
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="group flex items-center gap-3 rounded-xl bg-[#4776FF] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_35px_rgba(59,104,255,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore InterCracks
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/platform/ai-interview"
                className="flex items-center gap-2 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-blue-300/50 hover:bg-white/5"
              >
                AI Interview Engine
                <Arrow />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              {[
                "Natural conversations",
                "Candidate-specific context",
                "Structured interview flow",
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

          <VoicePreview />
        </div>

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
              BEYOND TEXT-BASED PRACTICE
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-[-1px] text-[#14213D] sm:text-4xl lg:text-[48px]">
              Your ideas matter.
              <span className="block text-blue-600">
                So does how you communicate them.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-slate-600 sm:text-base">
              Knowing the right answer is only one part of a successful
              interview. Candidates also need to communicate their
              thinking, explain technical decisions and respond naturally
              when an interviewer asks unexpected questions.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              This is where conversational interview practice becomes
              valuable. Voice-based interactions are intended to make
              preparation feel closer to a spoken interview, helping
              candidates rehearse how they express their knowledge rather
              than only how they write it.
            </p>
          </div>
        </div>
      </section>

      {/* =========================
          WHY VOICE
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="WHY CONVERSATIONAL PRACTICE"
            title="An interview is a conversation, not a question paper."
            description="A more natural practice experience can help candidates prepare for the communication and reasoning involved in real interview discussions."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[24px] border border-slate-200 bg-white p-7 sm:p-9">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-500">
                  ✎
                </div>
                <h3 className="text-lg font-bold text-slate-800">
                  Text-only preparation
                </h3>
              </div>

              <div className="space-y-5">
                {[
                  "Practice mainly through written questions and answers.",
                  "Focus on composing responses rather than speaking them.",
                  "Less emphasis on rehearsing spoken explanations.",
                  "May not fully recreate a conversational interview setting.",
                  "Requires a different preparation approach for verbal communication.",
                ].map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-0.5 text-slate-400">•</span>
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
                  <MicIcon />
                </div>
                <h3 className="text-lg font-bold">
                  Voice-first preparation
                </h3>
              </div>

              <div className="relative space-y-5">
                {[
                  "Designed around spoken interview conversations.",
                  "Practice explaining your ideas aloud.",
                  "Prepare to discuss projects and technical decisions naturally.",
                  "Explore contextual follow-up discussions.",
                  "Connect communication practice with the interview engine.",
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
          FEATURES
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="THE VOICE INTERVIEW EXPERIENCE"
            title="More natural interactions. More meaningful preparation."
            description="The planned voice experience extends the InterCracks interview architecture with a conversational interaction layer."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard
                key={feature.number}
                {...feature}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          AUDIO EXPERIENCE
      ========================= */}

      <section className="overflow-hidden bg-[#0D1730] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1250px] items-center gap-14 lg:grid-cols-2">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
              <MicIcon className="h-5 w-5" />
              A MORE NATURAL INTERACTION
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[48px]">
              From typing answers to
              <span className="text-blue-300">
                {" "}speaking your thoughts.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-300">
              Voice-based interview practice introduces a different way
              to interact with an AI interviewer. Rather than composing
              every response as text, candidates can prepare to express
              their understanding through spoken conversations.
            </p>

            <p className="mt-5 text-sm leading-8 text-slate-300">
              The planned InterCracks voice layer will build on the
              existing interview engine, connecting conversational
              interactions with the candidate's profile, job requirements
              and interview session context.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Practice explaining complex ideas verbally.",
                "Prepare for natural question-and-answer conversations.",
                "Discuss projects and technical decisions.",
                "Connect spoken interactions with interview context.",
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

          {/* Waveform panel */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-9">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-[80px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-blue-300">
                    CONVERSATIONAL INTERACTION
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    A voice-first experience
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                  <MicIcon />
                </div>
              </div>

              <div className="my-10 flex h-36 items-center justify-center rounded-2xl border border-white/10 bg-[#101C39] px-4">
                <Waveform bars={35} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    INPUT
                  </p>
                  <p className="mt-2 text-sm font-bold text-white">
                    Candidate speech
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Spoken responses
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    OUTPUT
                  </p>
                  <p className="mt-2 text-sm font-bold text-white">
                    AI conversation
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Interviewer responses
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-blue-400/20 bg-blue-500/10 p-4">
                <p className="text-[10px] font-bold text-blue-300">
                  DESIGNED TO CONNECT WITH THE INTERVIEW ENGINE
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  The voice layer is planned as an extension of the
                  existing interview session and context architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          INTEGRATION
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="ONE CONNECTED INTERVIEW SYSTEM"
            title="Voice is an interaction layer. Intelligence is the foundation."
            description="The voice experience is planned to work alongside the existing InterCracks AI Interview Engine rather than functioning as a separate, disconnected tool."
          />

          <div className="rounded-[28px] border border-slate-200 bg-[#F7F9FD] p-6 sm:p-10">
            <div className="grid gap-4 md:grid-cols-[1fr_50px_1fr] md:items-center">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <IconBox>
                    <span className="text-xl">▤</span>
                  </IconBox>
                  <div>
                    <p className="text-sm font-bold text-[#17233E]">
                      AI Interview Engine
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Existing interview foundation
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    "Candidate context",
                    "Resume & JD intelligence",
                    "Interview phases",
                    "Question generation",
                    "Evaluation workflow",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-600"
                    >
                      <span className="text-blue-600">
                        <CheckIcon />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <span className="text-xl">+</span>
                </div>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6">
                <div className="flex items-center gap-3">
                  <IconBox>
                    <MicIcon />
                  </IconBox>
                  <div>
                    <p className="text-sm font-bold text-[#17233E]">
                      Voice Interaction Layer
                    </p>
                    <p className="mt-1 text-[10px] text-blue-600">
                      Planned extension
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    "Spoken candidate responses",
                    "AI interviewer audio",
                    "Conversational interaction",
                    "Voice session experience",
                    "Connected interview context",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-600"
                    >
                      <span className="text-blue-600">
                        <CheckIcon />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3 rounded-xl bg-[#111D3B] px-5 py-5 text-center">
              <Sparkle className="shrink-0 text-blue-300" />
              <p className="text-xs font-semibold leading-6 text-white">
                One interview architecture. Multiple ways to interact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          INTERVIEW SCENARIOS
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="PRACTICE REAL INTERVIEW CONVERSATIONS"
            title="Prepare for the questions that shape your interview."
            description="A conversational interview experience can help you rehearse different types of interview discussions and communicate your knowledge more clearly."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {scenarios.map((scenario) => (
              <div
                key={scenario.number || scenario.title}
                className="group flex gap-5 rounded-[22px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#111D3B] text-sm font-black text-blue-300">
                  {scenario.icon}
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#17233E] transition-colors group-hover:text-blue-600">
                    {scenario.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {scenario.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          FOUR INTERVIEW PHASES
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="POWERED BY A STRUCTURED INTERVIEW ENGINE"
            title="The same intelligence behind every conversation."
            description="The planned voice experience follows the four-phase interview architecture of InterCracks, maintaining a structured approach to interview preparation."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase) => (
              <div
                key={phase.number}
                className="group rounded-[22px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-black text-blue-600">
                    {phase.number}
                  </span>

                  <span className="text-2xl font-black text-slate-100">
                    {phase.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#17233E]">
                  {phase.title}
                </h3>

                <p className="mt-3 text-xs leading-7 text-slate-500">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          WHO BENEFITS
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="FOR EVERY CAREER STAGE"
            title="Build confidence in how you communicate your skills."
            description="Spoken interview preparation can be relevant to candidates at different stages of their professional journey."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Students & Freshers",
                tag: "BUILD YOUR FOUNDATION",
                icon: "✦",
                description:
                  "Practice introducing yourself, explaining academic projects and communicating technical fundamentals as you prepare for your first interviews.",
              },
              {
                title: "Working Professionals",
                tag: "COMMUNICATE YOUR EXPERIENCE",
                icon: "↗",
                description:
                  "Prepare to discuss your professional journey, project ownership, implementation choices and the challenges you have handled.",
              },
              {
                title: "Experienced Engineers",
                tag: "DEMONSTRATE YOUR EXPERTISE",
                icon: "⌘",
                description:
                  "Rehearse deeper discussions around system design, engineering trade-offs, architecture and technical leadership.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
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
          HOW IT WILL WORK
      ========================= */}

      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading
            eyebrow="THE PLANNED VOICE WORKFLOW"
            title="A connected journey from your profile to a conversation."
            description="The voice interaction layer is planned to build on the existing candidate onboarding and interview session workflow."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                icon: "♙",
                title: "Set Up Your Profile",
                description:
                  "Provide your target role, experience level and candidate information.",
              },
              {
                number: "02",
                icon: "▤",
                title: "Build Interview Context",
                description:
                  "Use your resume and job description to establish relevant interview context.",
              },
              {
                number: "03",
                icon: "◖",
                title: "Start Voice Practice",
                description:
                  "Interact with the planned voice-enabled interview experience.",
              },
              {
                number: "04",
                icon: "↗",
                title: "Review Your Session",
                description:
                  "Connect the interview conversation with the broader evaluation workflow.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-[22px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl text-blue-600">
                    {step.icon}
                  </div>

                  <span className="text-3xl font-black text-slate-100">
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
          FAQ
      ========================= */}

      <section className="bg-[#F6F8FC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1000px]">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Questions about AI voice interviews?"
            description="Explore how conversational interview practice works and what the InterCracks voice experience is being designed to offer."
          />

          <div className="space-y-3">
            {faqs.map((faq) => (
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
              <MicIcon className="h-7 w-7" />
            </div>

            <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[50px]">
              The future of interview practice is
              <span className="block text-blue-300">
                more conversational.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300">
              Explore the InterCracks AI Interview Engine and discover
              how personalized interview preparation can help you
              approach your next career opportunity with greater
              confidence.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/platform/ai-interview"
                className="group flex items-center gap-3 rounded-xl bg-[#4776FF] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore AI Interview Engine
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/signup"
                className="flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
