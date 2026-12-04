
"use client";

import { useState } from "react";
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";

const Arrow = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const phases = [
  {
    id: "01",
    name: "Starter",
    subtitle: "Set the stage",
    description: "Begin with an introduction and establish the direction of the interview.",
    detail: "Get comfortable with the conversation and establish the initial context.",
    color: "#60A5FA",
  },
  {
    id: "02",
    name: "Gazer",
    subtitle: "Understand context",
    description: "Bring relevant profile and role context into the interview as the session progresses.",
    detail: "Use the candidate and opportunity context to make the next part more relevant.",
    color: "#818CF8",
  },
  {
    id: "03",
    name: "Main",
    subtitle: "Explore in depth",
    description: "Move into the core interview, with questions and follow-ups that build on responses.",
    detail: "Explore technical understanding, experience and the reasoning behind answers.",
    color: "#38BDF8",
  },
  {
    id: "04",
    name: "End",
    subtitle: "Close the session",
    description: "Bring the interview conversation to a natural conclusion.",
    detail: "Complete the session and review the available outcomes.",
    color: "#A5B4FC",
  },
];

const conversations = [
  {
    speaker: "Interviewer",
    type: "question",
    time: "00:24",
    text: "Tell me about a technical project you have worked on recently. What was your contribution?",
  },
  {
    speaker: "You",
    type: "answer",
    time: "00:52",
    text: "I worked on a web application where I handled the frontend architecture and integrated APIs. I focused on keeping the components reusable and managing application state effectively.",
  },
  {
    speaker: "Interviewer",
    type: "followup",
    time: "01:08",
    text: "What made you choose that state management approach? Were there alternatives you considered?",
  },
];

const questionSets = {
  Introduction: [
    "Walk me through your professional background.",
    "What kind of projects have you worked on recently?",
    "What interests you about this opportunity?",
  ],
  Technical: [
    "How would you approach designing a scalable application?",
    "Explain a technical challenge you have solved.",
    "What trade-offs do you consider when selecting a technology?",
  ],
  Experience: [
    "Tell me about a difficult decision you made in a project.",
    "How do you approach debugging an unfamiliar issue?",
    "What would you improve in a project you previously built?",
  ],
};

function SectionLabel({ children, light = false }) {
  return (
    <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-[#60A5FA]" : "text-[#315DA8]"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </div>
  );
}

function Waveform({ compact = false }) {
  const bars = Array.from({ length: compact ? 22 : 42 });

  return (
    <div className={`flex items-center justify-center gap-[3px] ${compact ? "h-8" : "h-24"}`} aria-label="Decorative animated conversation waveform">
      {bars.map((_, i) => (
        <span
          key={i}
          className="wave-bar block rounded-full"
          style={{
            height: `${compact ? 8 + ((i * 7) % 15) : 12 + ((i * 13) % 54)}%`,
            animationDelay: `${(i % 11) * -0.13}s`,
            opacity: 0.45 + ((i % 5) * 0.1),
          }}
        />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B1733] px-6 pb-24 pt-24 text-[#f5f3e9] lg:px-14 lg:pb-32 lg:pt-32">
      <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[#60A5FA]/10 blur-[130px]" />
      <div className="absolute bottom-0 left-[15%] h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="absolute inset-0 opacity-[0.12]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "linear-gradient(to bottom, black, transparent)",
      }} />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#60A5FA] shadow-[0_0_12px_#60A5FA]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
              The interview practice studio
            </span>
          </div>

          <h1 className="mt-9 max-w-[740px] text-[clamp(3.7rem,7.5vw,7rem)] font-semibold leading-[0.88] tracking-[-0.085em]">
            Practice
            <br />
            the pause.
            <br />
            <span className="text-[#60A5FA]">Own the</span>
            <br />
            answer.
          </h1>

          <p className="mt-9 max-w-[470px] text-[15px] leading-8 text-white/55">
            Good interviews are conversations, not memorised scripts. Practice
            how you think, explain your experience and respond to questions
            that build on what you say.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-4 rounded-full bg-[#60A5FA] px-7 py-4 text-sm font-bold text-[#0B1733] transition hover:bg-[#93C5FD]"
            >
              Enter the practice studio
              <Arrow />
            </Link>
            <Link
              href="/platform/ai-interview"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-white"
            >
              Explore the engine <Arrow />
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap gap-8 border-t border-white/10 pt-6">
            <div>
              <p className="text-2xl font-semibold tracking-tight">Context</p>
              <p className="mt-1 text-[10px] text-white/40">Your background</p>
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-tight">Dialogue</p>
              <p className="mt-1 text-[10px] text-white/40">Your responses</p>
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-tight">Reflection</p>
              <p className="mt-1 text-[10px] text-white/40">Your progress</p>
            </div>
          </div>
        </div>

        <HeroStudio />
      </div>

      <div className="relative mx-auto mt-24 flex max-w-[1400px] flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
          INTERCRACK / CANDIDATE EXPERIENCE
        </span>
        <span className="text-[10px] text-white/40">
          A space to think before the real conversation.
        </span>
      </div>
    </section>
  );
}

function HeroStudio() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="absolute -inset-12 rounded-full bg-[#60A5FA]/10 blur-[100px]" />

      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#122449] shadow-[0_40px_100px_rgba(0,0,0,.5)]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
              Session preview / 001
            </span>
          </div>
          <span className="rounded-full border border-[#60A5FA]/20 bg-[#60A5FA]/10 px-3 py-1.5 text-[9px] font-semibold text-[#60A5FA]">
            TEXT INTERVIEW
          </span>
        </div>

        <div className="p-5 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                The conversation
              </p>
              <p className="mt-2 text-lg font-semibold text-white">Inside the interview room</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#60A5FA]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M8 10h8M8 14h5m-1 7-4-4H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5l-4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#60A5FA] text-[10px] font-black text-[#0B1733]">AI</div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.06] p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#60A5FA]">Interviewer</p>
                <p className="mt-2 text-xs leading-6 text-white/80">
                  Tell me about a project where you had to make a difficult technical decision.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <div className="max-w-[88%] rounded-2xl rounded-tr-sm border border-[#60A5FA]/20 bg-[#60A5FA]/[0.07] p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#60A5FA]">Your response</p>
                <p className="mt-2 text-xs leading-6 text-white/75">
                  I evaluated a few approaches, considering scalability and how the solution would affect the existing application...
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1E3A70] text-[10px] font-bold text-[#60A5FA]">YOU</div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#60A5FA] text-[10px] font-black text-[#0B1733]">AI</div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.06] p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#60A5FA]">Follow-up question</p>
                <p className="mt-2 text-xs leading-6 text-white/80">
                  What trade-offs did you consider before choosing that approach?
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0A1630] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">
                Conversation activity
              </p>
              <span className="text-[9px] text-[#60A5FA]">Illustrative</span>
            </div>
            <Waveform />
            <div className="flex items-center justify-between text-[9px] text-white/30">
              <span>Question</span>
              <span>Response</span>
              <span>Follow-up</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-7 -left-5 rounded-2xl border border-white/10 bg-[#1B3768] px-5 py-4 shadow-2xl sm:-left-9">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">The practice mindset</p>
        <p className="mt-1 text-sm font-semibold text-white">Think. Then respond.</p>
      </div>
    </div>
  );
}

function PracticeDifference() {
  const items = [
    {
      number: "01",
      title: "Not just question lists",
      desc: "Move beyond reading questions and think through a conversation where your answers can lead to follow-up questions.",
    },
    {
      number: "02",
      title: "Not one-size-fits-all",
      desc: "Use resume, job description and experience context to make the interview session more relevant.",
    },
    {
      number: "03",
      title: "Not memorised scripts",
      desc: "Practice explaining your own decisions, projects and understanding instead of relying on rehearsed lines.",
    },
  ];

  return (
    <section className="bg-[#F1F5FF] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel>Why practice differently</SectionLabel>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.02] tracking-[-0.07em] text-[#10244A] sm:text-6xl">
              Interviews are not
              <span className="text-[#4F46E5]"> memory tests.</span>
            </h2>
            <p className="mt-7 max-w-[420px] text-sm leading-8 text-[#64748B]">
              Knowing the answer is only part of the process. You also need to
              understand the question, organise your thoughts and explain your
              reasoning.
            </p>
          </div>

          <div className="border-t border-[#D8E2F2]">
            {items.map((item) => (
              <div key={item.number} className="grid gap-5 border-b border-[#D8E2F2] py-8 sm:grid-cols-[70px_1fr]">
                <span className="font-mono text-xs text-[#4F6FAF]">/{item.number}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#10244A]">{item.title}</h3>
                  <p className="mt-3 max-w-[570px] text-sm leading-7 text-[#64748B]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ConversationSimulator() {
  const [step, setStep] = useState(0);

  const turns = [
    {
      label: "Opening question",
      speaker: "Interviewer",
      text: "Can you introduce yourself and walk me through your recent experience?",
      response: "I have been working on web applications, mainly focusing on building frontend experiences and integrating backend services.",
      followup: "What kind of technical responsibilities did you handle in those projects?",
      insight: "An opening question establishes your background and helps set the direction of the conversation.",
    },
    {
      label: "Exploring experience",
      speaker: "Interviewer",
      text: "Tell me about a challenging problem you faced while building an application.",
      response: "I first tried to understand where the problem was coming from, then separated the issue into smaller parts before testing possible solutions.",
      followup: "How did you decide which solution was the right one?",
      insight: "A follow-up can explore the reasoning behind an experience rather than simply collecting a project description.",
    },
    {
      label: "Technical reasoning",
      speaker: "Interviewer",
      text: "What trade-offs would you consider when choosing between two technical approaches?",
      response: "I would compare complexity, performance, maintainability and the needs of the application before making a decision.",
      followup: "Can you describe a situation where one of those trade-offs mattered?",
      insight: "Technical reasoning becomes clearer when you connect concepts to decisions and real situations.",
    },
  ];

  const current = turns[step];

  return (
    <section className="overflow-hidden bg-[#0D1B3A] px-6 py-24 text-[#f4f3e9] lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel light>Conversation simulator / 02</SectionLabel>
            <h2 className="mt-7 max-w-[720px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl">
              One answer can open another question.
            </h2>
          </div>
          <p className="max-w-[330px] text-sm leading-7 text-white/45">
            Explore how a practice conversation can move from an opening
            question to experience and technical reasoning.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-[28px] border border-white/10 bg-[#172D55]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-8">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">Sample interview flow</p>
              <p className="mt-1 text-sm font-semibold">Conversation / 0{step + 1}</p>
            </div>
            <div className="flex items-center gap-2">
              {turns.map((turn, i) => (
                <button
                  key={turn.label}
                  onClick={() => setStep(i)}
                  aria-label={`Show ${turn.label}`}
                  className={`h-1.5 rounded-full transition-all ${step === i ? "w-10 bg-[#60A5FA]" : "w-5 bg-white/20 hover:bg-white/40"}`}
                />
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_300px]">
            <div className="p-6 sm:p-10">
              <div key={`${step}-question`} className="sim-enter">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#60A5FA] text-xs font-black text-[#10244A]">AI</div>
                  <div>
                    <p className="text-xs font-semibold">Interviewer</p>
                    <p className="mt-1 text-[9px] text-white/35">{current.label}</p>
                  </div>
                </div>

                <h3 className="mt-7 max-w-[730px] text-2xl font-semibold leading-[1.3] tracking-tight sm:text-4xl">
                  {current.text}
                </h3>

                <div className="mt-9 ml-4 border-l border-[#60A5FA]/50 pl-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">Candidate response · Example</p>
                  <p className="mt-3 max-w-[660px] text-sm leading-8 text-white/65">{current.response}</p>
                </div>

                <div className="mt-9 flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#60A5FA]">↳</div>
                  <div className="flex-1 rounded-2xl border border-[#60A5FA]/20 bg-[#60A5FA]/[0.06] p-5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">Possible follow-up</p>
                    <p className="mt-3 text-sm leading-7 text-white/80">{current.followup}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <span className="text-[9px] text-white/35">Illustrative conversation · Not a live session</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setStep(Math.max(0, step - 1))}
                    disabled={step === 0}
                    className="rounded-full border border-white/15 px-4 py-2.5 text-[10px] font-semibold text-white/65 transition hover:bg-white/10 disabled:opacity-30"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setStep(Math.min(turns.length - 1, step + 1))}
                    disabled={step === turns.length - 1}
                    className="flex items-center gap-2 rounded-full bg-[#60A5FA] px-4 py-2.5 text-[10px] font-bold text-[#10244A] transition hover:bg-[#93C5FD] disabled:opacity-40"
                  >
                    Next question <Arrow size={13} />
                  </button>
                </div>
              </div>
            </div>

            <aside className="border-t border-white/10 bg-[#0A1630] p-6 sm:p-8 lg:border-l lg:border-t-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">Conversation insight</p>
              <div key={`${step}-insight`} className="sim-enter mt-7">
                <span className="font-mono text-4xl text-[#60A5FA]">0{step + 1}</span>
                <h3 className="mt-5 text-xl font-semibold">{current.label}</h3>
                <p className="mt-4 text-xs leading-7 text-white/50">{current.insight}</p>
              </div>
              <div className="mt-12 border-t border-white/10 pt-6">
                <p className="text-[9px] text-white/35">Conversation progression</p>
                <div className="mt-4 flex gap-2">
                  {turns.map((turn, i) => (
                    <span key={turn.label} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-[#60A5FA]" : "bg-white/10"}`} />
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function SessionPhases() {
  const [selected, setSelected] = useState(0);
  const phase = phases[selected];

  return (
    <section className="bg-[#F1F5FF] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel>Session architecture / 03</SectionLabel>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.02] tracking-[-0.07em] text-[#10244A] sm:text-6xl">
              Four phases.
              <br />
              One evolving conversation.
            </h2>
            <p className="mt-7 max-w-[400px] text-sm leading-8 text-[#64748B]">
              InterCrack's interview engine uses a structured four-phase
              session flow. Explore what each phase contributes to the
              interview experience.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#D8E2F2] bg-white p-6 sm:p-9">
            <div className="relative mx-auto flex max-w-[470px] items-center justify-between">
              <div className="absolute left-[12%] right-[12%] top-1/2 h-px bg-[#D8E2F2]" />
              {phases.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(i)}
                  className="relative z-10 flex flex-col items-center gap-3"
                >
                  <span
                    className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border-4 border-white text-xs font-bold transition-all duration-300 ${
                      selected === i ? "scale-110 text-[#10244A] shadow-lg" : "bg-[#E8EEFF] text-[#64748B]"
                    }`}
                    style={selected === i ? { backgroundColor: item.color, boxShadow: `0 0 0 7px ${item.color}33` } : {}}
                  >
                    {item.id}
                  </span>
                  <span className={`text-[10px] font-semibold ${selected === i ? "text-[#10244A]" : "text-[#8492A8]"}`}>{item.name}</span>
                </button>
              ))}
            </div>

            <div key={phase.id} className="phase-enter mt-12 rounded-2xl bg-[#10244A] p-7 text-white sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: phase.color }}>
                  Phase {phase.id}
                </span>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: phase.color }} />
              </div>
              <h3 className="mt-5 text-3xl font-semibold tracking-tight">{phase.name}</h3>
              <p className="mt-2 text-xs text-white/40">{phase.subtitle}</p>
              <p className="mt-7 max-w-[530px] text-sm leading-7 text-white/65">{phase.description}</p>
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/35">Purpose</p>
                <p className="mt-2 text-xs leading-6 text-white/70">{phase.detail}</p>
              </div>
            </div>
            <p className="mt-5 text-center text-[9px] text-[#8492A8]">Select a phase to explore its purpose.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PracticeCategories() {
  const [category, setCategory] = useState("Introduction");
  const [questionIndex, setQuestionIndex] = useState(0);
  const questions = questionSets[category];

  const changeCategory = (value) => {
    setCategory(value);
    setQuestionIndex(0);
  };

  return (
    <section className="bg-white px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel>Practice prompts / 04</SectionLabel>
            <h2 className="mt-7 max-w-[700px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#10244A] sm:text-6xl">
              Explore the questions behind the conversation.
            </h2>
          </div>
          <p className="max-w-[320px] text-sm leading-7 text-[#64748B]">
            Browse example prompts across different interview themes. Use
            them to think about how you would structure your response.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-[270px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {Object.keys(questionSets).map((item, i) => (
              <button
                key={item}
                onClick={() => changeCategory(item)}
                className={`flex min-w-[160px] items-center justify-between rounded-xl border px-5 py-4 text-left text-xs font-semibold transition lg:min-w-0 ${
                  category === item ? "border-[#10244A] bg-[#10244A] text-white" : "border-slate-200 bg-white text-slate-500 hover:border-blue-300"
                }`}
              >
                {item}
                <span className="font-mono text-[9px] opacity-60">0{i + 1}</span>
              </button>
            ))}
          </div>

          <div className="min-h-[320px] rounded-[26px] bg-[#F1F5FF] p-7 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#315DA8]">{category} / Sample prompt</span>
              <span className="font-mono text-[10px] text-[#8492A8]">0{questionIndex + 1} / 03</span>
            </div>

            <h3 key={`${category}-${questionIndex}`} className="sim-enter mt-10 max-w-[780px] text-2xl font-semibold leading-[1.3] tracking-tight text-[#10244A] sm:text-4xl">
              {questions[questionIndex]}
            </h3>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8E2F2] pt-6">
              <p className="max-w-[340px] text-[10px] leading-5 text-[#8492A8]">
                Sample questions for preparation and reflection. Not a live question bank.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setQuestionIndex((questionIndex + 2) % 3)}
                  className="rounded-full border border-[#D8E2F2] px-4 py-3 text-[10px] font-semibold text-[#475569] hover:bg-white"
                >
                  Previous
                </button>
                <button
                  onClick={() => setQuestionIndex((questionIndex + 1) % 3)}
                  className="flex items-center gap-2 rounded-full bg-[#10244A] px-5 py-3 text-[10px] font-semibold text-white hover:bg-[#315DA8]"
                >
                  Next prompt <Arrow size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReflectionSection() {
  const reflections = [
    ["Clarity", "Was your explanation easy to follow?"],
    ["Reasoning", "Did you explain why you chose your approach?"],
    ["Relevance", "Did your response address the actual question?"],
    ["Examples", "Did you support your answer with experience?"],
  ];

  return (
    <section className="overflow-hidden bg-[#EAF1FF] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionLabel>After the answer / 05</SectionLabel>
          <h2 className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#10244A] sm:text-6xl">
            Don't stop when the conversation ends.
          </h2>
          <p className="mt-7 max-w-[460px] text-sm leading-8 text-[#64748B]">
            Reflection is an important part of preparation. Review your
            available interview outcomes and consider what you can improve
            before your next attempt.
          </p>
          <Link
            href="/platform/performance-analytics"
            className="group mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#315DA8] hover:text-[#10244A]"
          >
            Explore Performance Analytics
            <Arrow />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-blue-300/30 blur-[90px]" />
          <div className="relative rounded-[28px] border border-[#D8E2F2] bg-white p-6 shadow-[0_30px_70px_rgba(23,59,122,.08)] sm:p-9">
            <div className="flex items-center justify-between border-b border-[#DCE5F3] pb-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#315DA8]">Personal reflection</p>
                <h3 className="mt-2 text-lg font-semibold text-[#10244A]">Questions to ask yourself</h3>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EEFF] text-[#315DA8]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M8 4h8m-9 3h10m-9 4h8m-8 4h5M5 2h14a2 2 0 0 1 2 2v16l-5-3H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            <div className="mt-4 divide-y divide-[#E5ECF7]">
              {reflections.map(([title, description], i) => (
                <div key={title} className="flex items-start gap-4 py-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EEFF] font-mono text-[10px] font-bold text-[#315DA8]">0{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-[#10244A]">{title}</p>
                    <p className="mt-1 text-xs leading-6 text-[#64748B]">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl bg-[#10244A] p-5 text-white">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">A useful habit</p>
              <p className="mt-2 text-sm font-medium">Every practice session should teach you something.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductConnection() {
  const links = [
    {
      number: "01",
      title: "Resume Intelligence",
      desc: "Structure resume and job description information to establish interview context.",
      href: "/platform/resume-intelligence",
      code: "CONTEXT",
    },
    {
      number: "02",
      title: "AI Interview Engine",
      desc: "Power contextual text-based interview conversations and follow-up questions.",
      href: "/platform/ai-interview",
      code: "CONVERSATION",
    },
    {
      number: "03",
      title: "Performance Analytics",
      desc: "Review available outcomes and use insights to guide further preparation.",
      href: "/platform/performance-analytics",
      code: "REFLECTION",
    },
  ];

  return (
    <section className="bg-[#F7F9FF] px-6 py-24 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1350px]">
        <SectionLabel>The connected experience</SectionLabel>
        <h2 className="mt-7 max-w-[740px] text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#10244A] sm:text-6xl">
          From your profile to the conversation and beyond.
        </h2>

        <div className="relative mt-16 grid gap-5 lg:grid-cols-3">
          {links.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#DCE5F3] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-900/10 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#315DA8]">/{item.number}</span>
                <span className="text-[9px] font-bold tracking-[0.15em] text-[#94A3B8]">{item.code}</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#10244A]">{item.title}</h3>
                <p className="mt-3 text-xs leading-7 text-[#64748B]">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between border-t border-[#E8EEF8] pt-5">
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#315DA8]">Explore product</span>
                <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0B1733] px-6 py-28 text-white lg:px-14 lg:py-36">
      <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-[#60A5FA]/10 blur-[120px]" />
      <div className="absolute bottom-0 left-[20%] h-[250px] w-[250px] rounded-full bg-indigo-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1350px]">
        <SectionLabel light>Take the next turn</SectionLabel>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h2 className="max-w-[900px] text-5xl font-semibold leading-[0.94] tracking-[-0.075em] sm:text-7xl lg:text-[92px]">
            The best
            <br />
            answer is
            <br />
            <span className="text-[#60A5FA]">the one you own.</span>
          </h2>

          <div>
            <p className="max-w-[350px] text-sm leading-7 text-white/50">
              Start practicing with your own experience, your target role and
              a more structured approach to interview conversations.
            </p>
            <Link
              href="/signup"
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#60A5FA] px-7 py-4 text-sm font-bold text-[#10244A] transition hover:bg-[#93C5FD]"
            >
              Start interview practice
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
            INTERCRACK / INTERVIEW PRACTICE
          </span>
          <Link href="/solutions" className="text-xs font-semibold text-white/50 transition hover:text-white">
            Explore all solutions →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function InterviewPracticeClient() {
  return (
    <main className="overflow-hidden bg-white">
      <TopNav/>
      <Hero />
      <PracticeDifference />
      <ConversationSimulator />
      <SessionPhases />
      <PracticeCategories />
      <ReflectionSection />
      <ProductConnection />
      <FinalCTA />

      <style jsx global>{`
        @keyframes wave-motion {
          0%, 100% {
            transform: scaleY(.3);
            opacity: .4;
          }
          50% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @keyframes sim-enter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes phase-enter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .wave-bar {
          width: 3px;
          background: linear-gradient(to top, #4F46E5, #60A5FA);
          transform-origin: center;
          animation: wave-motion 1.15s ease-in-out infinite;
        }

        .sim-enter {
          animation: sim-enter .4s ease both;
        }

        .phase-enter {
          animation: phase-enter .35s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .wave-bar,
          .sim-enter,
          .phase-enter {
            animation: none !important;
          }
        }
      `}</style>
      <Footer/>
    </main>
  );
}
