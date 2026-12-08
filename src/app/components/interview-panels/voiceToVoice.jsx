

"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneOff, Send, Grip, Clock3 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useAssessment } from "@/app/context/assessments.context";

/* =========================================
   INTERVIEW DATA
========================================= */

const interviewer = {
  name: "Intercrack Engine",
  initials: "IE",
  role: "AI Interviewer",
};

const candidate = {
  name: "Tarsem Singh",
  initials: "TS",
};

/* =========================================
   MAIN COMPONENT
========================================= */

export default function LiveAIInterview() {
  const { connectInterview, CurrentQuestion, sendAnswer , startInterviewSession} = useAssessment();

  const searchParams = useSearchParams();
  const interviewId = searchParams.get("session");

  // Answer
  const [answer, setAnswer] = useState("");

  // Timer
  const [seconds, setSeconds] = useState(60 * 60);

  // Interview states
  const [showEndModal, setShowEndModal] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Draggable candidate tile
  const [tilePosition, setTilePosition] = useState({
    x: 0,
    y: 0,
  });

  const [dragging, setDragging] = useState(false);

  const dragStart = useRef({ x: 0, y: 0 });
  const tileStart = useRef({ x: 0, y: 0 });

  /* =========================================
     CONNECT INTERVIEW
  ========================================= */

  useEffect(() => {
    if (!interviewId) return;

    startInterviewSession(interviewId);
  }, [interviewId]);

  /* =========================================
     60 MINUTE TIMER
  ========================================= */

  useEffect(() => {
    if (completed) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [completed]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  /* =========================================
     SEND ANSWER
  ========================================= */

  
  const handleSendAnswer = () => {
      if (!answer.trim()) return;

      const sent = sendAnswer(answer.trim());

      if (sent) {
          setAnswer("");
      }
  };


  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendAnswer();
    }
  };

  /* =========================================
     DRAG TILE
  ========================================= */

  const handlePointerDown = (e) => {
    setDragging(true);

    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
    };

    tileStart.current = {
      ...tilePosition,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;

    setTilePosition({
      x: tileStart.current.x + e.clientX - dragStart.current.x,
      y: tileStart.current.y + e.clientY - dragStart.current.y,
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  /* =========================================
     QUESTION DATA
  ========================================= */

  const questionText =
    typeof CurrentQuestion === "string"
      ? CurrentQuestion
      : CurrentQuestion?.question ||
        CurrentQuestion?.message ||
        "";

  /* =========================================
     COMPLETED SCREEN
  ========================================= */

  if (completed) {
    return (
      <div className="flex h-dvh items-center justify-center bg-[#080d1b] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-2xl text-emerald-400">
            ✓
          </div>

          <h1 className="text-2xl font-semibold">
            Interview Completed
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Your interview session has ended.
          </p>
        </div>
      </div>
    );
  }

  /* =========================================
     MAIN UI
  ========================================= */

  return (
    <main className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#080d1b] text-white">

      {/* =====================================
          ANIMATIONS
      ===================================== */}

      <style jsx>{`
        @keyframes bubbleFloatOne {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(25px, -35px) scale(1.08);
          }
        }

        @keyframes bubbleFloatTwo {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-30px, 25px);
          }
        }

        @keyframes bubbleFloatThree {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-25px);
          }
        }

        .bubble-one {
          animation: bubbleFloatOne 9s ease-in-out infinite;
        }

        .bubble-two {
          animation: bubbleFloatTwo 11s ease-in-out infinite;
        }

        .bubble-three {
          animation: bubbleFloatThree 7s ease-in-out infinite;
        }
      `}</style>

      {/* =====================================
          BACKGROUND BUBBLES
      ===================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="bubble-one absolute left-[12%] top-[18%] h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="bubble-two absolute right-[12%] top-[20%] h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="bubble-three absolute bottom-[12%] left-[42%] h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="bubble-two absolute bottom-[20%] right-[20%] h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />

      </div>

      {/* =====================================
          HEADER
      ===================================== */}

      <header className="relative z-20 flex h-[64px] shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-7">

        {/* Logo / Title */}
        <div>
          <h1 className="text-sm font-semibold tracking-wide sm:text-base">
            Intercracks{" "}
            <span className="text-blue-400">Interview</span>
          </h1>

          <p className="hidden text-[11px] text-slate-400 sm:block">
            Technical Interview Session
          </p>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2">

          <Clock3 className="h-4 w-4 text-blue-300" />

          <span className="font-mono text-sm font-semibold tabular-nums">
            {String(minutes).padStart(2, "0")}:
            {String(remainingSeconds).padStart(2, "0")}
          </span>

          <span className="hidden text-[10px] text-slate-400 sm:inline">
            remaining
          </span>

        </div>

        {/* Connection */}
        <div className="flex items-center gap-2 text-xs text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />

          <span className="hidden sm:inline">
            Connected
          </span>
        </div>

      </header>

      {/* =====================================
          INTERVIEW AREA
      ===================================== */}

      <section className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-3 pt-2">

        {/* =================================
            CANDIDATE FLOATING TILE
        ================================= */}

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate(${tilePosition.x}px, ${tilePosition.y}px)`,
            touchAction: "none",
          }}
          className={`absolute right-5 top-5 z-30 w-[116px] select-none rounded-2xl border border-white/15 bg-[#182239]/90 p-3 shadow-2xl backdrop-blur-xl sm:right-8 sm:top-8 sm:w-[150px] ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >

          <div className="mb-2 flex items-center justify-between">

            <span className="text-[9px] text-slate-400 sm:text-[10px]">
              You
            </span>

            <Grip className="h-3.5 w-3.5 text-slate-500" />

          </div>

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-base font-semibold shadow-lg sm:h-14 sm:w-14 sm:text-lg">
            {candidate.initials}
          </div>

          <p className="mt-2 truncate text-center text-[10px] font-medium sm:text-xs">
            {candidate.name}
          </p>

        </div>

        {/* =================================
            CENTRAL INTERVIEWER
        ================================= */}

        <div className="relative flex w-full max-w-2xl flex-col items-center">

          {/* Circle */}
          <div className="relative flex h-[clamp(170px,30vh,290px)] w-[clamp(170px,30vh,290px)] items-center justify-center">

            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-blue-400/10" />

            <div className="absolute inset-[10px] rounded-full border border-blue-400/15" />

            <div className="absolute inset-[22px] rounded-full border border-indigo-400/20" />

            {/* Glow */}
            <div className="absolute inset-[28px] rounded-full bg-blue-500/20 blur-3xl" />

            {/* Main Avatar */}
            <div className="relative flex h-[68%] w-[68%] items-center justify-center rounded-full border border-blue-300/30 bg-gradient-to-br from-[#263d70] via-[#172b55] to-[#111a35] shadow-[0_0_80px_rgba(59,130,246,0.25)]">

              <div className="absolute inset-2 rounded-full border border-white/10" />

              <span className="text-4xl font-semibold tracking-wide text-white sm:text-5xl">
                {interviewer.initials}
              </span>

            </div>

            {/* Decorative dots */}
            <span className="absolute left-[8%] top-[30%] h-2 w-2 rounded-full bg-blue-300/80 shadow-[0_0_15px_rgba(96,165,250,0.8)]" />

            <span className="absolute right-[8%] top-[55%] h-3 w-3 rounded-full bg-indigo-300/80 shadow-[0_0_18px_rgba(165,180,252,0.8)]" />

            <span className="absolute bottom-[12%] left-[25%] h-2 w-2 rounded-full bg-cyan-300/80" />

          </div>

          {/* Interviewer Name */}
          <div className="mt-1 text-center">

            <h2 className="text-lg font-semibold sm:text-xl">
              {interviewer.name}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {interviewer.role}
            </p>

          </div>

        </div>

        {/* =================================
            CURRENT QUESTION
        ================================= */}

        <div className="relative z-10 mt-5 w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 backdrop-blur-xl sm:mt-6 sm:px-6 sm:py-4">

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">
            Current Question
          </p>

          <p className="max-h-[10vh] overflow-y-auto text-sm leading-relaxed text-slate-100 sm:text-base">
            {questionText || "Waiting for the interview question..."}
          </p>

        </div>

      </section>

      {/* =====================================
          ANSWER INPUT FOOTER
      ===================================== */}

      <footer className="relative z-20 shrink-0 border-t border-white/10 bg-[#0c1425]/95 px-4 py-3 backdrop-blur-xl sm:px-7 sm:py-4">

        <div className="mx-auto flex max-w-3xl items-end gap-2 sm:gap-3">

          {/* Answer input */}
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Type your answer here..."
            className="max-h-24 min-h-[44px] flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
          />

          {/* Send */}
          <button
            onClick={handleSendAnswer}
            disabled={!answer.trim()}
            aria-label="Send answer"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>

          {/* End */}
          <button
            onClick={() => setShowEndModal(true)}
            className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-red-500/15 px-3 text-xs font-semibold text-red-300 transition hover:bg-red-500/25 sm:px-4"
          >
            <PhoneOff className="h-4 w-4" />

            <span className="hidden sm:inline">
              End
            </span>
          </button>

        </div>

        <p className="mx-auto mt-2 max-w-3xl text-[10px] text-slate-500">
          Press Enter to send · Shift + Enter for a new line
        </p>

      </footer>

      {/* =====================================
          END INTERVIEW MODAL
      ===================================== */}

      {showEndModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#151f34] p-6 shadow-2xl">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/15 text-red-400">
              <PhoneOff className="h-5 w-5" />
            </div>

            <h2 className="mt-4 text-lg font-semibold text-white">
              End interview?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Are you sure you want to end this interview session?
            </p>

            <div className="mt-6 flex gap-3">

              <button
                onClick={() => setShowEndModal(false)}
                className="flex-1 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
              >
                Continue
              </button>

              <button
                onClick={() => {
                  setShowEndModal(false);
                  setCompleted(true);
                }}
                className="flex-1 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
              >
                End Interview
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}