

// "use client";

// import { useEffect, useRef, useState } from "react";
// import { PhoneOff, Send, Grip, Clock3, Clock, Mic , MessageSquare, ShieldCheck, AlertCircle, X, MicOff, ArrowRight} from "lucide-react";
// import { useSearchParams } from "next/navigation";
// import { useAssessment } from "@/app/context/assessments.context";

// /* =========================================
//    INTERVIEW DATA
// ========================================= */

// const interviewer = {
//   name: "Intercrack Engine",
//   initials: "IE",
//   role: "AI Interviewer",
// };

// const candidate = {
//   name: "Tarsem Singh",
//   initials: "TS",
// };

// function InterviewGuidelinesModal({
//   onClose,
//   onStart,
//   loading = false,
//   audio,
//   closePopup
// }) {
//   const [allowAudio, setAllowAudio] = useState(false);
//   const [acceptedTerms, setAcceptedTerms] = useState(false);

//   const guidelines = [
//     {
//       icon: Clock,
//       title: "Be On Time",
//       description:
//         "Your interview session will begin as soon as you click Start Interview.",
//     },
//     {
//       icon: Mic,
//       title: "Microphone Access",
//       description:
//         "Allow microphone access if you want to participate in voice-based interview interactions.",
//     },
//     {
//       icon: MessageSquare,
//       title: "Answer Naturally",
//       description:
//         "Listen carefully to each question and provide clear, honest, and structured answers.",
//     },
//     {
//       icon: ShieldCheck,
//       title: "Maintain Integrity",
//       description:
//         "Avoid external assistance and answer independently to get an accurate assessment.",
//     },
//     {
//       icon: AlertCircle,
//       title: "Stay Focused",
//       description:
//         "Avoid refreshing or closing the interview tab during your active session.",
//     },
//   ];

//   const handleAudioToggle = async () => {
//     if (allowAudio) {
//           setAllowAudio(false);
//           return;
//       }

//       const unlocked = await audio();

//       if (unlocked) {
//           setAllowAudio(true);
//       }
//   };

//   return (
//     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">

//       <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

//         {/* Header */}
//         <div className="relative border-b border-slate-100 px-6 py-5 sm:px-7">
//           <button
//             type="button"
//             onClick={closePopup}
//             disabled={loading}
//             className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
//           >
//             <X size={18} />
//           </button>

//           <div className="flex items-center gap-3">
//             <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
//               <ShieldCheck size={25} />
//             </div>

//             <div>
//               <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-600">
//                 INTERVIEW PREPARATION
//               </p>

//               <h2 className="mt-1 text-xl font-bold text-slate-900">
//                 Before You Begin
//               </h2>
//             </div>
//           </div>

//           <p className="mt-4 pr-4 text-sm leading-6 text-slate-500">
//             Please review the following guidelines before starting your
//             interview session.
//           </p>
//         </div>

//         {/* Body */}
//         <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:px-7">

//           {/* Guidelines */}
//           <div>
//             <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
//               Interview Guidelines
//             </h3>

//             <div className="space-y-3">
//               {guidelines.map((item, index) => {
//                 const Icon = item.icon;

//                 return (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
//                   >
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                       <Icon size={18} />
//                     </div>

//                     <div>
//                       <h4 className="text-sm font-bold text-slate-800">
//                         {item.title}
//                       </h4>

//                       <p className="mt-1 text-xs leading-5 text-slate-500">
//                         {item.description}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Audio Permission */}
//           <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
//             <div className="flex items-center justify-between gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
//                   {allowAudio ? (
//                     <Mic size={20} />
//                   ) : (
//                     <MicOff size={20} />
//                   )}
//                 </div>

//                 <div>
//                   <h4 className="text-sm font-bold text-slate-800">
//                     Allow Audio Access
//                   </h4>

//                   <p className="mt-1 text-xs text-slate-500">
//                     Enable microphone for voice interaction
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 role="switch"
//                 aria-checked={allowAudio}
//                 aria-label="Allow audio access"
//                 onClick={handleAudioToggle}
//                 className={`relative h-7 w-12 shrink-0 rounded-full transition ${
//                   allowAudio ? "bg-blue-600" : "bg-slate-300"
//                 }`}
//               >
//                 <span
//                   className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
//                     allowAudio ? "left-6" : "left-1"
//                   }`}
//                 />
//               </button>
//             </div>

//             <p className="mt-3 text-[11px] leading-5 text-slate-500">
//               You may be asked by your browser to grant microphone permission.
//               This setting indicates your preference; it does not itself grant
//               browser permission.
//             </p>
//           </div>

//           {/* Terms & Conditions */}
//           <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-blue-200">
//             <input
//               type="checkbox"
//               checked={acceptedTerms}
//               onChange={(e) => setAcceptedTerms(e.target.checked)}
//               className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
//             />

//             <span className="text-xs leading-5 text-slate-600">
//               I have read and agree to the{" "}
//               <a
//                 href="/terms-and-conditions"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="font-bold text-blue-600 hover:underline"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 Terms & Conditions
//               </a>{" "}
//               and understand the interview guidelines.
//             </span>
//           </label>
//         </div>

//         {/* Footer */}
//         <div className="border-t border-slate-100 bg-white px-6 py-5 sm:px-7">
//           <button
//             type="button"
//             disabled={!acceptedTerms || loading}
//             onClick={
//               closePopup
//             }
//             className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
//           >
//             {loading ? (
//               "Preparing Interview..."
//             ) : (
//               <>
//                 Start Interview
//                 <ArrowRight size={17} />
//               </>
//             )}
//           </button>

//           <p className="mt-3 text-center text-[10px] text-slate-400">
//             Make sure you are ready before starting your session.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* =========================================
//    MAIN COMPONENT
// ========================================= */

// export default function LiveAIInterview() {
//   const { connectInterview, CurrentQuestion, sendAnswer , startInterviewSession, desclaimer,unlockAudio, closeDesclaimer} = useAssessment();

//   const searchParams = useSearchParams();
//   const interviewId = searchParams.get("session");

//   // Answer
//   const [answer, setAnswer] = useState("");

//   // Timer
//   const [seconds, setSeconds] = useState(60 * 60);

//   // Interview states
//   const [showEndModal, setShowEndModal] = useState(false);
//   const [completed, setCompleted] = useState(false);

//   // Draggable candidate tile
//   const [tilePosition, setTilePosition] = useState({
//     x: 0,
//     y: 0,
//   });

//   const [dragging, setDragging] = useState(false);

//   const dragStart = useRef({ x: 0, y: 0 });
//   const tileStart = useRef({ x: 0, y: 0 });

//   /* =========================================
//      CONNECT INTERVIEW
//   ========================================= */

//   useEffect(() => {
//     if (!interviewId) return;

//     startInterviewSession(interviewId);
//   }, [interviewId]);

//   /* =========================================
//      60 MINUTE TIMER
//   ========================================= */

//   useEffect(() => {
//     if (completed) return;

//     const timer = setInterval(() => {
//       setSeconds((prev) => {
//         if (prev <= 0) {
//           clearInterval(timer);
//           return 0;
//         }

//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [completed]);

//   const minutes = Math.floor(seconds / 60);
//   const remainingSeconds = seconds % 60;

//   /* =========================================
//      SEND ANSWER
//   ========================================= */

  
//   const handleSendAnswer = () => {
//       if (!answer.trim()) return;

//       const sent = sendAnswer(answer.trim());

//       if (sent) {
//           setAnswer("");
//       }
//   };


//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSendAnswer();
//     }
//   };

//   /* =========================================
//      DRAG TILE
//   ========================================= */

//   const handlePointerDown = (e) => {
//     setDragging(true);

//     dragStart.current = {
//       x: e.clientX,
//       y: e.clientY,
//     };

//     tileStart.current = {
//       ...tilePosition,
//     };

//     e.currentTarget.setPointerCapture(e.pointerId);
//   };

//   const handlePointerMove = (e) => {
//     if (!dragging) return;

//     setTilePosition({
//       x: tileStart.current.x + e.clientX - dragStart.current.x,
//       y: tileStart.current.y + e.clientY - dragStart.current.y,
//     });
//   };

//   const handlePointerUp = () => {
//     setDragging(false);
//   };

//   /* =========================================
//      QUESTION DATA
//   ========================================= */

//   const questionText =
//     typeof CurrentQuestion === "string"
//       ? CurrentQuestion
//       : CurrentQuestion?.question ||
//         CurrentQuestion?.message ||
//         "";

//   /* =========================================
//      COMPLETED SCREEN
//   ========================================= */

//   if (completed) {
//     return (
//       <div className="flex h-dvh items-center justify-center bg-[#080d1b] text-white">
//         <div className="text-center">
//           <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-2xl text-emerald-400">
//             ✓
//           </div>

//           <h1 className="text-2xl font-semibold">
//             Interview Completed
//           </h1>

//           <p className="mt-2 text-sm text-slate-400">
//             Your interview session has ended.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   /* =========================================
//      MAIN UI
//   ========================================= */

//   return (
//     <main className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#080d1b] text-white">
//       {desclaimer &&
//         <InterviewGuidelinesModal audio={unlockAudio} closePopup={closeDesclaimer}/>
//       }
//       {/* =====================================
//           ANIMATIONS
//       ===================================== */}

//       <style jsx>{`
//         @keyframes bubbleFloatOne {
//           0%, 100% {
//             transform: translate(0, 0) scale(1);
//           }
//           50% {
//             transform: translate(25px, -35px) scale(1.08);
//           }
//         }

//         @keyframes bubbleFloatTwo {
//           0%, 100% {
//             transform: translate(0, 0);
//           }
//           50% {
//             transform: translate(-30px, 25px);
//           }
//         }

//         @keyframes bubbleFloatThree {
//           0%, 100% {
//             transform: translateY(0);
//           }
//           50% {
//             transform: translateY(-25px);
//           }
//         }

//         .bubble-one {
//           animation: bubbleFloatOne 9s ease-in-out infinite;
//         }

//         .bubble-two {
//           animation: bubbleFloatTwo 11s ease-in-out infinite;
//         }

//         .bubble-three {
//           animation: bubbleFloatThree 7s ease-in-out infinite;
//         }
//       `}</style>

//       {/* =====================================
//           BACKGROUND BUBBLES
//       ===================================== */}

//       <div className="pointer-events-none absolute inset-0 overflow-hidden">

//         <div className="bubble-one absolute left-[12%] top-[18%] h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

//         <div className="bubble-two absolute right-[12%] top-[20%] h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

//         <div className="bubble-three absolute bottom-[12%] left-[42%] h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

//         <div className="bubble-two absolute bottom-[20%] right-[20%] h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />

//       </div>

//       {/* =====================================
//           HEADER
//       ===================================== */}

//       <header className="relative z-20 flex h-[64px] shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-7">

//         {/* Logo / Title */}
//         <div>
//           <h1 className="text-sm font-semibold tracking-wide sm:text-base">
//             Intercracks{" "}
//             <span className="text-blue-400">Interview</span>
//           </h1>

//           <p className="hidden text-[11px] text-slate-400 sm:block">
//             Technical Interview Session
//           </p>
//         </div>

//         {/* Timer */}
//         <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2">

//           <Clock3 className="h-4 w-4 text-blue-300" />

//           <span className="font-mono text-sm font-semibold tabular-nums">
//             {String(minutes).padStart(2, "0")}:
//             {String(remainingSeconds).padStart(2, "0")}
//           </span>

//           <span className="hidden text-[10px] text-slate-400 sm:inline">
//             remaining
//           </span>

//         </div>

//         {/* Connection */}
//         <div className="flex items-center gap-2 text-xs text-emerald-400">
//           <span className="h-2 w-2 rounded-full bg-emerald-400" />

//           <span className="hidden sm:inline">
//             Connected
//           </span>
//         </div>

//       </header>

//       {/* =====================================
//           INTERVIEW AREA
//       ===================================== */}

//       <section className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-3 pt-2">

//         {/* =================================
//             CANDIDATE FLOATING TILE
//         ================================= */}

//         <div
//           onPointerDown={handlePointerDown}
//           onPointerMove={handlePointerMove}
//           onPointerUp={handlePointerUp}
//           onPointerCancel={handlePointerUp}
//           style={{
//             transform: `translate(${tilePosition.x}px, ${tilePosition.y}px)`,
//             touchAction: "none",
//           }}
//           className={`absolute right-5 top-5 z-30 w-[116px] select-none rounded-2xl border border-white/15 bg-[#182239]/90 p-3 shadow-2xl backdrop-blur-xl sm:right-8 sm:top-8 sm:w-[150px] ${
//             dragging ? "cursor-grabbing" : "cursor-grab"
//           }`}
//         >

//           <div className="mb-2 flex items-center justify-between">

//             <span className="text-[9px] text-slate-400 sm:text-[10px]">
//               You
//             </span>

//             <Grip className="h-3.5 w-3.5 text-slate-500" />

//           </div>

//           <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-base font-semibold shadow-lg sm:h-14 sm:w-14 sm:text-lg">
//             {candidate.initials}
//           </div>

//           <p className="mt-2 truncate text-center text-[10px] font-medium sm:text-xs">
//             {candidate.name}
//           </p>

//         </div>

//         {/* =================================
//             CENTRAL INTERVIEWER
//         ================================= */}

//         <div className="relative flex w-full max-w-2xl flex-col items-center">

//           {/* Circle */}
//           <div className="relative flex h-[clamp(170px,30vh,290px)] w-[clamp(170px,30vh,290px)] items-center justify-center">

//             {/* Outer rings */}
//             <div className="absolute inset-0 rounded-full border border-blue-400/10" />

//             <div className="absolute inset-[10px] rounded-full border border-blue-400/15" />

//             <div className="absolute inset-[22px] rounded-full border border-indigo-400/20" />

//             {/* Glow */}
//             <div className="absolute inset-[28px] rounded-full bg-blue-500/20 blur-3xl" />

//             {/* Main Avatar */}
//             <div className="relative flex h-[68%] w-[68%] items-center justify-center rounded-full border border-blue-300/30 bg-gradient-to-br from-[#263d70] via-[#172b55] to-[#111a35] shadow-[0_0_80px_rgba(59,130,246,0.25)]">

//               <div className="absolute inset-2 rounded-full border border-white/10" />

//               <span className="text-4xl font-semibold tracking-wide text-white sm:text-5xl">
//                 {interviewer.initials}
//               </span>

//             </div>

//             {/* Decorative dots */}
//             <span className="absolute left-[8%] top-[30%] h-2 w-2 rounded-full bg-blue-300/80 shadow-[0_0_15px_rgba(96,165,250,0.8)]" />

//             <span className="absolute right-[8%] top-[55%] h-3 w-3 rounded-full bg-indigo-300/80 shadow-[0_0_18px_rgba(165,180,252,0.8)]" />

//             <span className="absolute bottom-[12%] left-[25%] h-2 w-2 rounded-full bg-cyan-300/80" />

//           </div>

//           {/* Interviewer Name */}
//           <div className="mt-1 text-center">

//             <h2 className="text-lg font-semibold sm:text-xl">
//               {interviewer.name}
//             </h2>

//             <p className="mt-1 text-xs text-slate-400">
//               {interviewer.role}
//             </p>

//           </div>

//         </div>

//         {/* =================================
//             CURRENT QUESTION
//         ================================= */}

//         <div className="relative z-10 mt-5 w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 backdrop-blur-xl sm:mt-6 sm:px-6 sm:py-4">

//           <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">
//             Current Question
//           </p>

//           <p className="max-h-[10vh] overflow-y-auto text-sm leading-relaxed text-slate-100 sm:text-base">
//             {questionText || "Waiting for the interview question..."}
//           </p>

//         </div>

//       </section>

//       {/* =====================================
//           ANSWER INPUT FOOTER
//       ===================================== */}

//       <footer className="relative z-20 shrink-0 border-t border-white/10 bg-[#0c1425]/95 px-4 py-3 backdrop-blur-xl sm:px-7 sm:py-4">

//         <div className="mx-auto flex max-w-3xl items-end gap-2 sm:gap-3">

//           {/* Answer input */}
//           <textarea
//             value={answer}
//             onChange={(e) => setAnswer(e.target.value)}
//             onKeyDown={handleKeyDown}
//             rows={1}
//             placeholder="Type your answer here..."
//             className="max-h-24 min-h-[44px] flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
//           />

//           {/* Send */}
//           <button
//             onClick={handleSendAnswer}
//             disabled={!answer.trim()}
//             aria-label="Send answer"
//             className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <Send className="h-4 w-4" />
//           </button>

//           {/* End */}
//           <button
//             onClick={() => setShowEndModal(true)}
//             className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-red-500/15 px-3 text-xs font-semibold text-red-300 transition hover:bg-red-500/25 sm:px-4"
//           >
//             <PhoneOff className="h-4 w-4" />

//             <span className="hidden sm:inline">
//               End
//             </span>
//           </button>

//         </div>

//         <p className="mx-auto mt-2 max-w-3xl text-[10px] text-slate-500">
//           Press Enter to send · Shift + Enter for a new line
//         </p>

//       </footer>

//       {/* =====================================
//           END INTERVIEW MODAL
//       ===================================== */}

//       {showEndModal && (

//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

//           <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#151f34] p-6 shadow-2xl">

//             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/15 text-red-400">
//               <PhoneOff className="h-5 w-5" />
//             </div>

//             <h2 className="mt-4 text-lg font-semibold text-white">
//               End interview?
//             </h2>

//             <p className="mt-2 text-sm leading-6 text-slate-400">
//               Are you sure you want to end this interview session?
//             </p>

//             <div className="mt-6 flex gap-3">

//               <button
//                 onClick={() => setShowEndModal(false)}
//                 className="flex-1 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
//               >
//                 Continue
//               </button>

//               <button
//                 onClick={() => {
//                   setShowEndModal(false);
//                   setCompleted(true);
//                 }}
//                 className="flex-1 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
//               >
//                 End Interview
//               </button>

//             </div>

//           </div>

//         </div>

//       )}

//     </main>
//   );
// }


// "use client";

// import { useEffect, useRef, useState } from "react";
// import {
//   PhoneOff,
//   Send,
//   Grip,
//   Clock3,
//   Clock,
//   Mic,
//   MessageSquare,
//   ShieldCheck,
//   AlertCircle,
//   X,
//   MicOff,
//   ArrowRight,
// } from "lucide-react";
// import { useSearchParams } from "next/navigation";
// import { useAssessment } from "@/app/context/assessments.context";

// /* =========================================
//    INTERVIEW DATA
// ========================================= */

// const interviewer = {
//   name: "Intercrack Engine",
//   initials: "IE",
//   role: "AI Interviewer",
// };

// const candidate = {
//   name: "Tarsem Singh",
//   initials: "TS",
// };

// /* =========================================
//    INTERVIEW GUIDELINES MODAL
// ========================================= */

// function InterviewGuidelinesModal({
//   onClose,
//   onStart,
//   loading = false,
//   audio,
//   closePopup,
// }) {
//   const [allowAudio, setAllowAudio] = useState(false);
//   const [acceptedTerms, setAcceptedTerms] = useState(false);

//   const guidelines = [
//     {
//       icon: Clock,
//       title: "Be On Time",
//       description:
//         "Your interview session will begin as soon as you click Start Interview.",
//     },
//     {
//       icon: Mic,
//       title: "Microphone Access",
//       description:
//         "Allow microphone access if you want to participate in voice-based interview interactions.",
//     },
//     {
//       icon: MessageSquare,
//       title: "Answer Naturally",
//       description:
//         "Listen carefully to each question and provide clear, honest, and structured answers.",
//     },
//     {
//       icon: ShieldCheck,
//       title: "Maintain Integrity",
//       description:
//         "Avoid external assistance and answer independently to get an accurate assessment.",
//     },
//     {
//       icon: AlertCircle,
//       title: "Stay Focused",
//       description:
//         "Avoid refreshing or closing the interview tab during your active session.",
//     },
//   ];

//   const handleAudioToggle = async () => {
//     if (allowAudio) {
//       setAllowAudio(false);
//       return;
//     }

//     const unlocked = await audio();

//     if (unlocked) {
//       setAllowAudio(true);
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
//       <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

//         {/* Header */}
//         <div className="relative border-b border-slate-100 px-6 py-5 sm:px-7">
//           <button
//             type="button"
//             onClick={closePopup}
//             disabled={loading}
//             className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
//           >
//             <X size={18} />
//           </button>

//           <div className="flex items-center gap-3">
//             <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
//               <ShieldCheck size={25} />
//             </div>

//             <div>
//               <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-600">
//                 INTERVIEW PREPARATION
//               </p>

//               <h2 className="mt-1 text-xl font-bold text-slate-900">
//                 Before You Begin
//               </h2>
//             </div>
//           </div>

//           <p className="mt-4 pr-4 text-sm leading-6 text-slate-500">
//             Please review the following guidelines before starting your
//             interview session.
//           </p>
//         </div>

//         {/* Body */}
//         <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:px-7">

//           {/* Guidelines */}
//           <div>
//             <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
//               Interview Guidelines
//             </h3>

//             <div className="space-y-3">
//               {guidelines.map((item, index) => {
//                 const Icon = item.icon;

//                 return (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
//                   >
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
//                       <Icon size={18} />
//                     </div>

//                     <div>
//                       <h4 className="text-sm font-bold text-slate-800">
//                         {item.title}
//                       </h4>

//                       <p className="mt-1 text-xs leading-5 text-slate-500">
//                         {item.description}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Audio Permission */}
//           <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
//             <div className="flex items-center justify-between gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
//                   {allowAudio ? (
//                     <Mic size={20} />
//                   ) : (
//                     <MicOff size={20} />
//                   )}
//                 </div>

//                 <div>
//                   <h4 className="text-sm font-bold text-slate-800">
//                     Allow Audio Access
//                   </h4>

//                   <p className="mt-1 text-xs text-slate-500">
//                     Enable microphone for voice interaction
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 role="switch"
//                 aria-checked={allowAudio}
//                 aria-label="Allow audio access"
//                 onClick={handleAudioToggle}
//                 className={`relative h-7 w-12 shrink-0 rounded-full transition ${
//                   allowAudio ? "bg-blue-600" : "bg-slate-300"
//                 }`}
//               >
//                 <span
//                   className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
//                     allowAudio ? "left-6" : "left-1"
//                   }`}
//                 />
//               </button>
//             </div>

//             <p className="mt-3 text-[11px] leading-5 text-slate-500">
//               You may be asked by your browser to grant microphone permission.
//               This setting indicates your preference; it does not itself grant
//               browser permission.
//             </p>
//           </div>

//           {/* Terms & Conditions */}
//           <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-blue-200">
//             <input
//               type="checkbox"
//               checked={acceptedTerms}
//               onChange={(e) => setAcceptedTerms(e.target.checked)}
//               className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
//             />

//             <span className="text-xs leading-5 text-slate-600">
//               I have read and agree to the{" "}
//               <a
//                 href="/terms-and-conditions"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="font-bold text-blue-600 hover:underline"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 Terms & Conditions
//               </a>{" "}
//               and understand the interview guidelines.
//             </span>
//           </label>
//         </div>

//         {/* Footer */}
//         <div className="border-t border-slate-100 bg-white px-6 py-5 sm:px-7">
//           <button
//             type="button"
//             disabled={!acceptedTerms || loading}
//             onClick={closePopup}
//             className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
//           >
//             {loading ? (
//               "Preparing Interview..."
//             ) : (
//               <>
//                 Start Interview
//                 <ArrowRight size={17} />
//               </>
//             )}
//           </button>

//           <p className="mt-3 text-center text-[10px] text-slate-400">
//             Make sure you are ready before starting your session.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* =========================================
//    AUDIO-REACTIVE INTERVIEWER ORB
// ========================================= */

// function InterviewerOrb({
//   isSpeaking,
//   analyser,
//   initials = "TS",
// }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");
//     const size = 360;
//     const center = size / 2;

//     canvas.width = size;
//     canvas.height = size;

//     let animationFrame;
//     let smoothVolume = 0;

//     const frequencyData = analyser
//       ? new Uint8Array(analyser.frequencyBinCount)
//       : null;

//     const draw = () => {
//       ctx.clearRect(0, 0, size, size);

//       if (analyser && frequencyData) {
//         analyser.getByteFrequencyData(frequencyData);

//         const total = frequencyData.reduce((sum, value) => sum + value, 0);
//         const volume = total / frequencyData.length / 255;

//         smoothVolume += (volume - smoothVolume) * 0.15;
//       } else {
//         smoothVolume += ((isSpeaking ? 0.3 : 0.04) - smoothVolume) * 0.08;
//       }

//       const energy = isSpeaking ? smoothVolume : 0.025;
//       const pulse = 1 + energy * 0.35;

//       // Ambient glow
//       const glow = ctx.createRadialGradient(
//         center, center, 45,
//         center, center, 170
//       );

//       glow.addColorStop(0, `rgba(59, 130, 246, ${0.15 + energy})`);
//       glow.addColorStop(0.55, "rgba(79, 70, 229, 0.07)");
//       glow.addColorStop(1, "rgba(79, 70, 229, 0)");

//       ctx.fillStyle = glow;
//       ctx.fillRect(0, 0, size, size);

//       // Outer rotating ring
//       ctx.save();
//       ctx.translate(center, center);
//       ctx.rotate(Date.now() * 0.00015);

//       ctx.beginPath();
//       ctx.arc(0, 0, 139, 0, Math.PI * 2);
//       ctx.strokeStyle = "rgba(96, 165, 250, 0.22)";
//       ctx.lineWidth = 1.5;
//       ctx.stroke();

//       for (let i = 0; i < 48; i++) {
//         const angle = (i / 48) * Math.PI * 2;
//         const inner = 132;
//         const outer = 138 + (isSpeaking ? energy * 20 : 0);

//         ctx.beginPath();
//         ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
//         ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);

//         ctx.strokeStyle = "rgba(96, 165, 250, 0.45)";
//         ctx.lineWidth = 1.5;
//         ctx.stroke();
//       }

//       ctx.restore();

//       // Audio reactive waveform
//       for (let i = 0; i < 72; i++) {
//         const angle = (i / 72) * Math.PI * 2;

//         const frequency = frequencyData
//           ? frequencyData[Math.floor(i / 72 * frequencyData.length)] / 255
//           : energy;

//         const barLength = 5 + frequency * 32;
//         const innerRadius = 115;

//         ctx.beginPath();
//         ctx.moveTo(
//           center + Math.cos(angle) * innerRadius,
//           center + Math.sin(angle) * innerRadius
//         );

//         ctx.lineTo(
//           center + Math.cos(angle) * (innerRadius + barLength),
//           center + Math.sin(angle) * (innerRadius + barLength)
//         );

//         ctx.strokeStyle = `rgba(96, 165, 250, ${0.35 + frequency})`;
//         ctx.lineWidth = 2;
//         ctx.lineCap = "round";
//         ctx.stroke();
//       }

//       // Inner orb shadow
//       ctx.save();
//       ctx.translate(center, center);
//       ctx.scale(pulse, pulse);

//       ctx.shadowBlur = 35 + energy * 45;
//       ctx.shadowColor = "rgba(59, 130, 246, 0.65)";

//       const orbGradient = ctx.createRadialGradient(
//         -25, -35, 5,
//         0, 0, 100
//       );

//       orbGradient.addColorStop(0, "#60A5FA");
//       orbGradient.addColorStop(0.45, "#315FEA");
//       orbGradient.addColorStop(1, "#171D4B");

//       ctx.beginPath();
//       ctx.arc(0, 0, 94, 0, Math.PI * 2);
//       ctx.fillStyle = orbGradient;
//       ctx.fill();

//       ctx.shadowBlur = 0;

//       // Glass highlight
//       const highlight = ctx.createRadialGradient(
//         -32, -42, 2,
//         -25, -35, 55
//       );

//       highlight.addColorStop(0, "rgba(255,255,255,0.55)");
//       highlight.addColorStop(1, "rgba(255,255,255,0)");

//       ctx.beginPath();
//       ctx.arc(-25, -35, 55, 0, Math.PI * 2);
//       ctx.fillStyle = highlight;
//       ctx.fill();

//       // Initials
//       ctx.font = "700 43px Arial";
//       ctx.textAlign = "center";
//       ctx.textBaseline = "middle";
//       ctx.fillStyle = "#FFFFFF";
//       ctx.shadowColor = "rgba(255,255,255,0.3)";
//       ctx.shadowBlur = 12;
//       ctx.fillText(initials, 0, 3);

//       ctx.restore();

//       animationFrame = requestAnimationFrame(draw);
//     };

//     draw();

//     return () => cancelAnimationFrame(animationFrame);
//   }, [isSpeaking, analyser, initials]);

//   return (
//     <div className="relative flex items-center justify-center">
//       <canvas
//         ref={canvasRef}
//         className="h-[340px] w-[340px] max-w-full"
//       />
//     </div>
//   );
// }
// /* =========================================
//    MAIN COMPONENT
// ========================================= */

// export default function LiveAIInterview() {
//   const {
//     connectInterview,
//     CurrentQuestion,
//     sendAnswer,
//     startInterviewSession,
//     desclaimer,
//     unlockAudio,
//     closeDesclaimer,
//     isInterviewerSpeaking,
//     audioAnalyser,
//   } = useAssessment();

//   const searchParams = useSearchParams();
//   const interviewId = searchParams.get("session");

//   // Answer
//   const [answer, setAnswer] = useState("");

//   // Timer
//   const [seconds, setSeconds] = useState(60 * 60);

//   // Interview states
//   const [showEndModal, setShowEndModal] = useState(false);
//   const [completed, setCompleted] = useState(false);

//   // Draggable candidate tile
//   const [tilePosition, setTilePosition] = useState({
//     x: 0,
//     y: 0,
//   });

//   const [dragging, setDragging] = useState(false);

//   const dragStart = useRef({ x: 0, y: 0 });
//   const tileStart = useRef({ x: 0, y: 0 });

//   /* =========================================
//      CONNECT INTERVIEW
//   ========================================= */

//   useEffect(() => {
//     if (!interviewId) return;

//     startInterviewSession(interviewId);
//   }, [interviewId]);

//   /* =========================================
//      60 MINUTE TIMER
//   ========================================= */

//   useEffect(() => {
//     if (completed) return;

//     const timer = setInterval(() => {
//       setSeconds((prev) => {
//         if (prev <= 0) {
//           clearInterval(timer);
//           return 0;
//         }

//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [completed]);

//   const minutes = Math.floor(seconds / 60);
//   const remainingSeconds = seconds % 60;

//   /* =========================================
//      SEND ANSWER
//   ========================================= */

//   const handleSendAnswer = () => {
//     if (!answer.trim()) return;

//     const sent = sendAnswer(answer.trim());

//     if (sent) {
//       setAnswer("");
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSendAnswer();
//     }
//   };

//   /* =========================================
//      DRAG TILE
//   ========================================= */

//   const handlePointerDown = (e) => {
//     setDragging(true);

//     dragStart.current = {
//       x: e.clientX,
//       y: e.clientY,
//     };

//     tileStart.current = {
//       ...tilePosition,
//     };

//     e.currentTarget.setPointerCapture(e.pointerId);
//   };

//   const handlePointerMove = (e) => {
//     if (!dragging) return;

//     setTilePosition({
//       x: tileStart.current.x + e.clientX - dragStart.current.x,
//       y: tileStart.current.y + e.clientY - dragStart.current.y,
//     });
//   };

//   const handlePointerUp = () => {
//     setDragging(false);
//   };

//   /* =========================================
//      QUESTION DATA
//   ========================================= */

//   const questionText =
//     typeof CurrentQuestion === "string"
//       ? CurrentQuestion
//       : CurrentQuestion?.question ||
//         CurrentQuestion?.message ||
//         "";

//   /* =========================================
//      COMPLETED SCREEN
//   ========================================= */

//   if (completed) {
//     return (
//       <div className="flex h-dvh items-center justify-center bg-[#080d1b] text-white">
//         <div className="text-center">
//           <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-2xl text-emerald-400">
//             ✓
//           </div>

//           <h1 className="text-2xl font-semibold">
//             Interview Completed
//           </h1>

//           <p className="mt-2 text-sm text-slate-400">
//             Your interview session has ended.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   /* =========================================
//      MAIN UI
//   ========================================= */

//   return (
//     <main className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#080d1b] text-white">

//       {desclaimer && (
//         <InterviewGuidelinesModal
//           audio={unlockAudio}
//           closePopup={closeDesclaimer}
//         />
//       )}

//       {/* =====================================
//           BACKGROUND ANIMATIONS
//       ===================================== */}

//       <style jsx>{`
//         @keyframes bubbleFloatOne {
//           0%, 100% {
//             transform: translate(0, 0) scale(1);
//           }

//           50% {
//             transform: translate(25px, -35px) scale(1.08);
//           }
//         }

//         @keyframes bubbleFloatTwo {
//           0%, 100% {
//             transform: translate(0, 0);
//           }

//           50% {
//             transform: translate(-30px, 25px);
//           }
//         }

//         @keyframes bubbleFloatThree {
//           0%, 100% {
//             transform: translateY(0);
//           }

//           50% {
//             transform: translateY(-25px);
//           }
//         }

//         .bubble-one {
//           animation: bubbleFloatOne 9s ease-in-out infinite;
//         }

//         .bubble-two {
//           animation: bubbleFloatTwo 11s ease-in-out infinite;
//         }

//         .bubble-three {
//           animation: bubbleFloatThree 7s ease-in-out infinite;
//         }
//       `}</style>

//       {/* =====================================
//           BACKGROUND BUBBLES
//       ===================================== */}

//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="bubble-one absolute left-[12%] top-[18%] h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

//         <div className="bubble-two absolute right-[12%] top-[20%] h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

//         <div className="bubble-three absolute bottom-[12%] left-[42%] h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

//         <div className="bubble-two absolute bottom-[20%] right-[20%] h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />
//       </div>

//       {/* =====================================
//           HEADER
//       ===================================== */}

//       <header className="relative z-20 flex h-[64px] shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-7">

//         {/* Logo / Title */}
//         <div>
//           <h1 className="text-sm font-semibold tracking-wide sm:text-base">
//             Intercracks{" "}
//             <span className="text-blue-400">Interview</span>
//           </h1>

//           <p className="hidden text-[11px] text-slate-400 sm:block">
//             Technical Interview Session
//           </p>
//         </div>

//         {/* Timer */}
//         <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2">
//           <Clock3 className="h-4 w-4 text-blue-300" />

//           <span className="font-mono text-sm font-semibold tabular-nums">
//             {String(minutes).padStart(2, "0")}:
//             {String(remainingSeconds).padStart(2, "0")}
//           </span>

//           <span className="hidden text-[10px] text-slate-400 sm:inline">
//             remaining
//           </span>
//         </div>

//         {/* Connection */}
//         <div className="flex items-center gap-2 text-xs text-emerald-400">
//           <span className="h-2 w-2 rounded-full bg-emerald-400" />

//           <span className="hidden sm:inline">
//             Connected
//           </span>
//         </div>
//       </header>

//       {/* =====================================
//           INTERVIEW AREA
//       ===================================== */}

//       <section className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-3 pt-2">

//         {/* =================================
//             CANDIDATE FLOATING TILE
//         ================================= */}

//         <div
//           onPointerDown={handlePointerDown}
//           onPointerMove={handlePointerMove}
//           onPointerUp={handlePointerUp}
//           onPointerCancel={handlePointerUp}
//           style={{
//             transform: `translate(${tilePosition.x}px, ${tilePosition.y}px)`,
//             touchAction: "none",
//           }}
//           className={`absolute right-5 top-5 z-30 w-[116px] select-none rounded-2xl border border-white/15 bg-[#182239]/90 p-3 shadow-2xl backdrop-blur-xl sm:right-8 sm:top-8 sm:w-[150px] ${
//             dragging ? "cursor-grabbing" : "cursor-grab"
//           }`}
//         >
//           <div className="mb-2 flex items-center justify-between">
//             <span className="text-[9px] text-slate-400 sm:text-[10px]">
//               You
//             </span>

//             <Grip className="h-3.5 w-3.5 text-slate-500" />
//           </div>

//           <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-base font-semibold shadow-lg sm:h-14 sm:w-14 sm:text-lg">
//             {candidate.initials}
//           </div>

//           <p className="mt-2 truncate text-center text-[10px] font-medium sm:text-xs">
//             {candidate.name}
//           </p>
//         </div>

//         {/* =================================
//             CENTRAL INTERVIEWER
//         ================================= */}

//         <div className="relative flex w-full max-w-2xl flex-col items-center">

//           {/* Audio Reactive AI Orb */}
//           <InterviewerOrb
//             isSpeaking={isInterviewerSpeaking}
//             analyser={audioAnalyser}
//             initials="TS"
//           />

//           {/* Interviewer Name */}
//           <div className="mt-1 text-center">
//             <h2 className="text-lg font-semibold sm:text-xl">
//               {interviewer.name}
//             </h2>

//             <p className="mt-1 text-xs text-slate-400">
//               {interviewer.role}
//             </p>

//             <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-blue-300">
//               {isInterviewerSpeaking ? "Speaking..." : "Listening"}
//             </p>
//           </div>
//         </div>

//         {/* =================================
//             CURRENT QUESTION
//         ================================= */}

//         <div className="relative z-10 mt-5 w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 backdrop-blur-xl sm:mt-6 sm:px-6 sm:py-4">
//           <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">
//             Current Question
//           </p>

//           <p className="max-h-[10vh] overflow-y-auto text-sm leading-relaxed text-slate-100 sm:text-base">
//             {questionText || "Waiting for the interview question..."}
//           </p>
//         </div>
//       </section>

//       {/* =====================================
//           ANSWER INPUT FOOTER
//       ===================================== */}

//       <footer className="relative z-20 shrink-0 border-t border-white/10 bg-[#0c1425]/95 px-4 py-3 backdrop-blur-xl sm:px-7 sm:py-4">
//         <div className="mx-auto flex max-w-3xl items-end gap-2 sm:gap-3">

//           {/* Answer input */}
//           <textarea
//             value={answer}
//             onChange={(e) => setAnswer(e.target.value)}
//             onKeyDown={handleKeyDown}
//             rows={1}
//             placeholder="Type your answer here..."
//             className="max-h-24 min-h-[44px] flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50"
//           />

//           {/* Send */}
//           <button
//             onClick={handleSendAnswer}
//             disabled={!answer.trim()}
//             aria-label="Send answer"
//             className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <Send className="h-4 w-4" />
//           </button>

//           {/* End */}
//           <button
//             onClick={() => setShowEndModal(true)}
//             className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-red-500/15 px-3 text-xs font-semibold text-red-300 transition hover:bg-red-500/25 sm:px-4"
//           >
//             <PhoneOff className="h-4 w-4" />

//             <span className="hidden sm:inline">
//               End
//             </span>
//           </button>
//         </div>

//         <p className="mx-auto mt-2 max-w-3xl text-[10px] text-slate-500">
//           Press Enter to send · Shift + Enter for a new line
//         </p>
//       </footer>

//       {/* =====================================
//           END INTERVIEW MODAL
//       ===================================== */}

//       {showEndModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
//           <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#151f34] p-6 shadow-2xl">

//             <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500/15 text-red-400">
//               <PhoneOff className="h-5 w-5" />
//             </div>

//             <h2 className="mt-4 text-lg font-semibold text-white">
//               End interview?
//             </h2>

//             <p className="mt-2 text-sm leading-6 text-slate-400">
//               Are you sure you want to end this interview session?
//             </p>

//             <div className="mt-6 flex gap-3">
//               <button
//                 onClick={() => setShowEndModal(false)}
//                 className="flex-1 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
//               >
//                 Continue
//               </button>

//               <button
//                 onClick={() => {
//                   setShowEndModal(false);
//                   setCompleted(true);
//                 }}
//                 className="flex-1 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
//               >
//                 End Interview
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }



"use client";

import { useEffect, useRef, useState } from "react";
import {
  PhoneOff,
  Send,
  Clock3,
  Clock,
  Mic,
  MicOff,
  MessageSquare,
  ShieldCheck,
  AlertCircle,
  X,
  ArrowRight,
  AudioLines,
  Sparkles,
  CheckCircle2,
  Grip,
  NotebookPen,
  Plus,
  Trash2,
  Pencil,
  Save,
  Radio,
  Activity,
  FileText,
  CircleDot,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useAssessment } from "@/app/context/assessments.context";

/* =====================================================
   INTERVIEW DATA
===================================================== */

const interviewer = {
  name: "Intercrack Engine",
  initials: "IE",
  role: "AI Interviewer",
};

const candidate = {
  name: "Tarsem Singh",
  initials: "TS",
  role: "Candidate",
};

/* =====================================================
   INTERVIEW GUIDELINES MODAL
===================================================== */

function InterviewGuidelinesModal({
  audio,
  closePopup,
}) {
  const [allowAudio, setAllowAudio] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const guidelines = [
    {
      icon: Clock,
      title: "Be On Time",
      description:
        "Your interview session will begin as soon as you click Start Interview.",
    },
    {
      icon: Mic,
      title: "Microphone Access",
      description:
        "Allow microphone access for voice-based interview interactions.",
    },
    {
      icon: MessageSquare,
      title: "Answer Naturally",
      description:
        "Listen carefully and provide clear, honest and structured answers.",
    },
    {
      icon: ShieldCheck,
      title: "Maintain Integrity",
      description:
        "Avoid external assistance and answer independently.",
    },
    {
      icon: AlertCircle,
      title: "Stay Focused",
      description:
        "Avoid refreshing or closing the interview tab during your session.",
    },
  ];

  const handleAudioToggle = async () => {
    if (allowAudio) {
      setAllowAudio(false);
      return;
    }

    const unlocked = await audio();

    if (unlocked) {
      setAllowAudio(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-md sm:p-5">
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

        <div className="relative border-b border-slate-100 px-6 py-5">
          <button
            type="button"
            onClick={closePopup}
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <ShieldCheck size={25} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-600">
                INTERVIEW PREPARATION
              </p>

              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Before You Begin
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Please review the following guidelines before starting your
            interview session.
          </p>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Interview Guidelines
            </h3>

            <div className="space-y-3">
              {guidelines.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3.5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                      <Icon size={18} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-800">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
                  {allowAudio ? <Mic size={20} /> : <MicOff size={20} />}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-800">
                    Allow Audio Access
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Enable audio for voice interaction
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={allowAudio}
                onClick={handleAudioToggle}
                className={`relative h-7 w-12 rounded-full transition ${
                  allowAudio ? "bg-blue-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    allowAudio ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-slate-500">
              Your browser may ask you to grant microphone permission.
            </p>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-blue-600"
            />

            <span className="text-xs leading-5 text-slate-600">
              I have read and agree to the{" "}
              <a
                href="/terms-and-conditions"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-600 hover:underline"
              >
                Terms & Conditions
              </a>{" "}
              and understand the interview guidelines.
            </span>
          </label>
        </div>

        <div className="border-t border-slate-100 px-6 py-5">
          <button
            type="button"
            disabled={!acceptedTerms}
            onClick={closePopup}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Start Interview
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   AUDIO REACTIVE INTERVIEWER
===================================================== */

function InterviewerOrb({
  isSpeaking,
  analyser,
  initials = "IE",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 360;
    const center = size / 2;

    canvas.width = size;
    canvas.height = size;

    let animationFrame;
    let smoothVolume = 0;
    let rotation = 0;

    const frequencyData = analyser
      ? new Uint8Array(analyser.frequencyBinCount)
      : null;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      let volume = 0;

      if (analyser && frequencyData) {
        analyser.getByteFrequencyData(frequencyData);

        const total = frequencyData.reduce(
          (sum, value) => sum + value,
          0
        );

        volume = total / frequencyData.length / 255;
      }

      smoothVolume += (volume - smoothVolume) * 0.18;

      const energy = isSpeaking ? smoothVolume : 0.025;

      rotation += isSpeaking ? 0.004 : 0.0008;

      const pulse = 1 + energy * 0.12;

      /* Background glow */

      const glow = ctx.createRadialGradient(
        center,
        center,
        20,
        center,
        center,
        175
      );

      glow.addColorStop(
        0,
        `rgba(59,130,246,${0.16 + energy * 0.55})`
      );

      glow.addColorStop(0.65, "rgba(37,99,235,0.06)");
      glow.addColorStop(1, "rgba(37,99,235,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      /* Rotating outer ring */

      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(rotation);

      ctx.beginPath();
      ctx.arc(0, 0, 157, 0, Math.PI * 2);
      ctx.setLineDash([3, 9]);
      ctx.strokeStyle = "rgba(96,165,250,0.4)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.setLineDash([]);

      for (let i = 0; i < 36; i++) {
        const angle = (i / 36) * Math.PI * 2;

        ctx.beginPath();
        ctx.moveTo(
          Math.cos(angle) * 146,
          Math.sin(angle) * 146
        );

        ctx.lineTo(
          Math.cos(angle) * 153,
          Math.sin(angle) * 153
        );

        ctx.strokeStyle = "rgba(147,197,253,0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.restore();

      /* Inner rings */

      ctx.beginPath();
      ctx.arc(center, center, 125, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(96,165,250,0.25)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      /* Audio reactive spectrum */

      for (let i = 0; i < 112; i++) {
        const angle = (i / 112) * Math.PI * 2;

        const frequencyIndex = frequencyData
          ? Math.floor((i / 112) * frequencyData.length)
          : 0;

        const frequency = frequencyData
          ? frequencyData[frequencyIndex] / 255
          : 0;

        const barLength = 5 + frequency * 30;

        const innerRadius = 129;
        const outerRadius = innerRadius + barLength;

        ctx.beginPath();

        ctx.moveTo(
          center + Math.cos(angle) * innerRadius,
          center + Math.sin(angle) * innerRadius
        );

        ctx.lineTo(
          center + Math.cos(angle) * outerRadius,
          center + Math.sin(angle) * outerRadius
        );

        ctx.strokeStyle = `rgba(96,165,250,${0.3 + frequency * 0.7})`;
        ctx.lineWidth = 2.5;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      /* Main orb */

      ctx.save();
      ctx.translate(center, center);
      ctx.scale(pulse, pulse);

      ctx.shadowBlur = 45 + energy * 65;
      ctx.shadowColor = "rgba(59,130,246,0.65)";

      const orbGradient = ctx.createRadialGradient(
        -30,
        -38,
        3,
        0,
        0,
        105
      );

      orbGradient.addColorStop(0, "#93C5FD");
      orbGradient.addColorStop(0.28, "#3B82F6");
      orbGradient.addColorStop(0.7, "#1D4ED8");
      orbGradient.addColorStop(1, "#101C40");

      ctx.beginPath();
      ctx.arc(0, 0, 103, 0, Math.PI * 2);
      ctx.fillStyle = orbGradient;
      ctx.fill();

      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(0, 0, 103, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(191,219,254,0.5)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      /* Glass highlight */

      const highlight = ctx.createRadialGradient(
        -35,
        -42,
        2,
        -25,
        -35,
        75
      );

      highlight.addColorStop(0, "rgba(255,255,255,0.5)");
      highlight.addColorStop(1, "rgba(255,255,255,0)");

      ctx.beginPath();
      ctx.arc(-25, -35, 75, 0, Math.PI * 2);
      ctx.fillStyle = highlight;
      ctx.fill();

      /* Initials */

      ctx.font = "700 53px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(255,255,255,0.35)";
      ctx.shadowBlur = 14;
      ctx.fillText(initials, 0, 5);

      ctx.restore();

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrame);
  }, [isSpeaking, analyser, initials]);

  return (
    <canvas
      ref={canvasRef}
      className="h-[min(360px,36vh)] w-[min(360px,36vh)] max-w-full"
    />
  );
}

/* =====================================================
   NOTE MAKER
===================================================== */

function InterviewNoteMaker() {
  const [notes, setNotes] = useState("");
  const [observations, setObservations] = useState([]);
  const [newObservation, setNewObservation] = useState("");
  const [activeCategory, setActiveCategory] = useState("General");

  const categories = [
    "General",
    "Technical",
    "Strength",
    "Concern",
  ];

  const addObservation = () => {
    if (!newObservation.trim()) return;

    setObservations((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: newObservation.trim(),
        category: activeCategory,
      },
    ]);

    setNewObservation("");
  };

  const removeObservation = (id) => {
    setObservations((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl border border-white/[0.09] bg-[#111C31]/90 shadow-xl backdrop-blur-xl">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <NotebookPen size={19} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">
              Intercracks Notes Taker
            </h3>

            <p className="mt-0.5 text-[10px] text-slate-400">
              Interviewer workspace
            </p>
          </div>
        </div>

        <span className="rounded-lg border border-blue-400/15 bg-blue-400/[0.07] px-2 py-1 text-[9px] font-semibold text-blue-300">
          PRIVATE
        </span>
      </div>

      {/* Notes area */}

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">
              Interview Notes
            </label>

            <span className="text-[10px] text-slate-500">
              {notes.length} characters
            </span>
          </div>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write your interview notes here...

• Important technical points
• Candidate's reasoning
• Key observations
• Follow-up topics"
            className="min-h-[160px] w-full resize-y rounded-xl border border-white/[0.08] bg-[#0B1425] p-3.5 text-xs leading-6 text-slate-200 outline-none placeholder:text-slate-600 focus:border-blue-400/40"
          />
        </div>

        {/* Observation section */}

        <div className="border-t border-white/[0.07] pt-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-semibold text-slate-200">
                Observations
              </h4>

              <p className="mt-1 text-[10px] text-slate-500">
                Capture important moments
              </p>
            </div>

            <span className="rounded-lg bg-white/[0.05] px-2 py-1 text-[10px] text-slate-400">
              {observations.length}
            </span>
          </div>

          {/* Category selector */}

          <div className="mb-3 flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-medium transition ${
                  activeCategory === category
                    ? "border-blue-400/40 bg-blue-500/15 text-blue-300"
                    : "border-white/[0.08] bg-white/[0.025] text-slate-400 hover:bg-white/[0.06]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Add observation */}

          <div className="flex gap-2">
            <input
              value={newObservation}
              onChange={(e) => setNewObservation(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addObservation();
              }}
              placeholder="Add an observation..."
              className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-[#0B1425] px-3 py-2.5 text-xs text-white outline-none placeholder:text-slate-600 focus:border-blue-400/40"
            />

            <button
              type="button"
              onClick={addObservation}
              disabled={!newObservation.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:opacity-40"
            >
              <Plus size={17} />
            </button>
          </div>
        </div>

        {/* Observation list */}

        <div className="space-y-2">
          {observations.map((item) => (
            <div
              key={item.id}
              className="group flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 animate-[noteEnter_0.25s_ease-out]"
            >
              <CircleDot
                size={13}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <div className="min-w-0 flex-1">
                <span className="mb-1 inline-block rounded-md bg-blue-500/10 px-1.5 py-0.5 text-[9px] text-blue-300">
                  {item.category}
                </span>

                <p className="text-xs leading-5 text-slate-300">
                  {item.text}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeObservation(item.id)}
                aria-label="Remove observation"
                className="shrink-0 text-slate-600 opacity-0 transition hover:text-red-400 group-hover:opacity-100"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}

          {observations.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/10 px-3 py-5 text-center">
              <FileText
                size={20}
                className="mx-auto text-slate-600"
              />

              <p className="mt-2 text-[10px] text-slate-500">
                Your observations will appear here.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}

      <div className="border-t border-white/[0.08] px-4 py-3">
        <div className="flex items-center gap-2 text-[10px] text-slate-500">
          <ShieldCheck size={13} className="text-blue-400" />
          Notes are local to this panel for now.
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   CANDIDATE PANEL
===================================================== */

function CandidatePanel() {
  const [micEnabled, setMicEnabled] = useState(true);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111C31]/90 shadow-xl backdrop-blur-xl">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Candidate
          </h3>

          <p className="mt-1 text-[10px] text-slate-400">
            Interview participant
          </p>
        </div>

        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-2.5 py-1 text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Connected
        </span>
      </div>

      {/* Candidate identity */}

      <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">

        <div className="relative">
          <div className="absolute -inset-3 rounded-full border border-blue-400/15 animate-[softPulse_3s_ease-in-out_infinite]" />

          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-blue-300/30 bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-800 text-3xl font-bold text-white shadow-[0_0_45px_rgba(59,130,246,0.25)]">
            {candidate.initials}
          </div>

          <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-[#111C31] bg-emerald-400" />
        </div>

        <h3 className="mt-5 text-base font-bold text-white">
          {candidate.name}
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          {candidate.role}
        </p>

        <div className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
          <Activity size={15} className="text-blue-400" />

          <span className="text-xs text-slate-300">
            Interview participant
          </span>
        </div>
      </div>

      {/* Controls */}

      <div className="border-t border-white/[0.08] p-4">
        <button
          type="button"
          onClick={() => setMicEnabled((prev) => !prev)}
          className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
            micEnabled
              ? "border-emerald-400/15 bg-emerald-400/[0.06] text-emerald-300"
              : "border-red-400/15 bg-red-400/[0.06] text-red-300"
          }`}
        >
          {micEnabled ? <Mic size={15} /> : <MicOff size={15} />}
          {micEnabled ? "Microphone enabled" : "Microphone disabled"}
        </button>

        <p className="mt-2 text-center text-[9px] text-slate-500">
          Visual control preview
        </p>
      </div>
    </div>
  );
}

/* =====================================================
   MAIN INTERVIEW COMPONENT
===================================================== */

export default function LiveAIInterview() {
  const {
    CurrentQuestion,
    sendAnswer,
    startInterviewSession,
    desclaimer,
    unlockAudio,
    closeDesclaimer,
    isInterviewerSpeaking,
    audioAnalyser,
  } = useAssessment();

  const searchParams = useSearchParams();
  const interviewId = searchParams.get("session");

  const [answer, setAnswer] = useState("");
  const [seconds, setSeconds] = useState(60 * 60);
  const [showEndModal, setShowEndModal] = useState(false);
  const [completed, setCompleted] = useState(false);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  /* Connect interview */

  useEffect(() => {
    if (!interviewId) return;

    startInterviewSession(interviewId);
  }, [interviewId]);

  /* Timer */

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

  /* Send answer */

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

  /* Current question */

  const questionText =
    typeof CurrentQuestion === "string"
      ? CurrentQuestion
      : CurrentQuestion?.question ||
        CurrentQuestion?.message ||
        "";

  /* Completed screen */

  if (completed) {
    return (
      <div className="flex h-dvh items-center justify-center bg-[#080D1B] p-6 text-white">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
            <CheckCircle2 size={38} />
          </div>

          <h1 className="text-2xl font-bold">
            Interview Completed
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Your interview session has ended.
          </p>
        </div>
      </div>
    );
  }

  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <main className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#080D1B] text-white">

      {/* Guidelines */}

      {desclaimer && (
        <InterviewGuidelinesModal
          audio={unlockAudio}
          closePopup={closeDesclaimer}
        />
      )}

      {/* Background */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-600/[0.08] blur-[140px]" />

        <div className="absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-indigo-600/[0.07] blur-[140px]" />

        <div className="absolute bottom-[-200px] left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148,163,184,0.6) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      {/* Header */}

      <header className="relative z-30 flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#0B1425]/85 px-5 backdrop-blur-xl sm:px-8">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <AudioLines size={23} />
          </div>

          <div>
            <h1 className="text-base font-bold tracking-tight sm:text-xl">
              Intercracks{" "}
              <span className="text-blue-400">Interview</span>
            </h1>

            <p className="mt-0.5 text-[10px] text-slate-400 sm:text-xs">
              Live technical interview workspace
            </p>
          </div>
        </div>

        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 sm:gap-3 sm:px-5">
          <Clock3 size={17} className="text-blue-300" />

          <span className="font-mono text-base font-bold tabular-nums sm:text-xl">
            {String(minutes).padStart(2, "0")}:
            {String(remainingSeconds).padStart(2, "0")}
          </span>

          <span className="hidden text-xs text-slate-400 sm:inline">
            remaining
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2 text-[10px] font-semibold text-emerald-400 sm:px-4 sm:text-xs">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

          <span className="hidden sm:inline">
            Session connected
          </span>
        </div>
      </header>

      {/* Workspace */}

      <section className="relative z-10 grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.95fr)_minmax(0,1fr)] lg:overflow-hidden lg:gap-4 lg:p-5">

        {/* LEFT: INTERVIEWER */}

        <div className="flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111C31]/85 shadow-xl backdrop-blur-xl lg:min-h-0">

          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                <AudioLines size={18} />
              </div>

              <div>
                <h3 className="text-sm font-bold">
                  AI Interviewer
                </h3>

                <p className="mt-0.5 text-[10px] text-slate-400">
                  {interviewer.name}
                </p>
              </div>
            </div>

            <span className="rounded-lg border border-blue-400/15 bg-blue-400/[0.06] px-2 py-1 text-[9px] font-semibold text-blue-300">
              AI ENGINE
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center p-3">
            <InterviewerOrb
              isSpeaking={isInterviewerSpeaking}
              analyser={audioAnalyser}
              initials="IE"
            />

            <h2 className="mt-1 text-lg font-bold">
              {interviewer.name}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {interviewer.role}
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-4 py-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isInterviewerSpeaking
                    ? "animate-pulse bg-blue-400"
                    : "bg-emerald-400"
                }`}
              />

              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  isInterviewerSpeaking
                    ? "text-blue-300"
                    : "text-emerald-300"
                }`}
              >
                {isInterviewerSpeaking ? "Speaking" : "Listening"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 border-t border-white/[0.08] px-4 py-3 text-[10px] text-slate-400">
            <Activity size={13} className="text-blue-400" />
            Audio reactive interviewer
          </div>
        </div>

        {/* CENTER: NOTE MAKER */}

        <div className="flex min-h-[430px] flex-col lg:min-h-0">
          <InterviewNoteMaker />
        </div>

        {/* RIGHT: CANDIDATE */}

        <div className="flex min-h-[390px] flex-col lg:min-h-0">
          <CandidatePanel />
        </div>
      </section>

      {/* Question + Answer */}

      <footer className="relative z-30 shrink-0 border-t border-white/[0.08] bg-[#0B1425]/95 px-4 py-3 backdrop-blur-xl sm:px-7 sm:py-4">

        <div className="mx-auto mb-3 flex max-w-[1200px] items-start gap-3 rounded-xl border border-white/[0.08] bg-[#111C31] px-4 py-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
            <MessageSquare size={16} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-300">
              CURRENT QUESTION
            </p>

            <p className="max-h-[65px] overflow-y-auto text-xs leading-6 text-slate-200 sm:text-sm">
              {questionText || "Waiting for the interview question..."}
            </p>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] items-end gap-3">
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Type your answer here..."
            className="max-h-24 min-h-[48px] flex-1 resize-none rounded-xl border border-white/10 bg-[#17243A] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/50"
          />

          <button
            type="button"
            onClick={handleSendAnswer}
            disabled={!answer.trim()}
            aria-label="Send answer"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send size={18} />
          </button>

          <button
            type="button"
            onClick={() => setShowEndModal(true)}
            className="flex h-12 shrink-0 items-center gap-2 rounded-xl border border-red-400/15 bg-red-500/10 px-4 text-xs font-semibold text-red-300 transition hover:bg-red-500/20"
          >
            <PhoneOff size={17} />

            <span className="hidden sm:inline">
              End Interview
            </span>
          </button>
        </div>

        <p className="mx-auto mt-2 max-w-[1200px] text-[10px] text-slate-500">
          Press Enter to send · Shift + Enter for a new line
        </p>
      </footer>

      {/* End confirmation */}

      {showEndModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#152139] p-6 shadow-2xl">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
              <PhoneOff size={20} />
            </div>

            <h2 className="mt-4 text-lg font-bold">
              End interview?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Are you sure you want to end this interview session?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowEndModal(false)}
                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5"
              >
                Continue
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowEndModal(false);
                  setCompleted(true);
                }}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white hover:bg-red-600"
              >
                End Interview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animations */}

      <style jsx global>{`
        @keyframes softPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.55;
          }

          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }

        @keyframes noteEnter {
          from {
            opacity: 0;
            transform: translateY(7px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}