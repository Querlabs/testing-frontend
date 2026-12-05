
import React from "react";

const FullScreenLoader = ({
  isOpen = true,
  title = "Please wait",
  message = "We're preparing everything for you...",
}) => {
  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes loader-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes loader-reverse {
          to { transform: rotate(-360deg); }
        }

        @keyframes loader-pulse {
          0%, 100% {
            transform: scale(0.94);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.06);
            opacity: 1;
          }
        }

        @keyframes loader-dot {
          0%, 80%, 100% {
            transform: translateY(0);
            opacity: 0.35;
          }
          40% {
            transform: translateY(-5px);
            opacity: 1;
          }
        }

        @keyframes loader-progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }

        @keyframes loader-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .loader-spin {
          animation: loader-spin 8s linear infinite;
        }

        .loader-reverse {
          animation: loader-reverse 5s linear infinite;
        }

        .loader-pulse {
          animation: loader-pulse 2s ease-in-out infinite;
        }

        .loader-dot {
          animation: loader-dot 1.2s ease-in-out infinite;
        }

        .loader-progress {
          animation: loader-progress 1.8s ease-in-out infinite;
        }

        .loader-fade {
          animation: loader-fade 0.25s ease-out;
        }
      `}</style>

      <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-950/35 backdrop-blur-md loader-fade">
        
        {/* Background glow */}
        <div className="absolute w-[350px] h-[350px] rounded-full bg-blue-400/20 blur-[100px]" />

        {/* Loader Card */}
        <div className="relative w-[calc(100%-40px)] max-w-[360px] rounded-3xl border border-white/70 bg-white/90 px-8 py-10 text-center shadow-[0_25px_100px_rgba(15,23,42,0.18)] backdrop-blur-2xl">

          {/* Animated Logo */}
          <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center">

            {/* Outer ring */}
            <div className="loader-spin absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 border-r-violet-400" />

            {/* Inner ring */}
            <div className="loader-reverse absolute inset-3 rounded-full border border-dashed border-blue-300" />

            {/* Glow */}
            <div className="absolute inset-5 rounded-full bg-gradient-to-br from-blue-400/20 to-violet-400/20 blur-md" />

            {/* Center logo */}
            <div className="loader-pulse relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-[0_8px_30px_rgba(79,70,229,0.4)]">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" />
                <path d="M19 3V7" />
                <path d="M17 5H21" />
              </svg>
            </div>

            {/* Orbit dots */}
            <span className="absolute right-2 top-3 h-2.5 w-2.5 rounded-full bg-violet-500 shadow-lg shadow-violet-400/50" />
            <span className="absolute bottom-3 left-2 h-2 w-2 rounded-full bg-blue-500 shadow-lg shadow-blue-400/50" />
          </div>

          {/* Text */}
          <h2 className="text-xl font-bold tracking-tight text-slate-800">
            {title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {message}
          </p>

          {/* Loading dots */}
          <div className="mt-7 flex items-center justify-center gap-2">
            <span className="loader-dot h-2 w-2 rounded-full bg-blue-600" />
            <span
              className="loader-dot h-2 w-2 rounded-full bg-indigo-600"
              style={{ animationDelay: "0.15s" }}
            />
            <span
              className="loader-dot h-2 w-2 rounded-full bg-violet-600"
              style={{ animationDelay: "0.3s" }}
            />
          </div>

          {/* Animated progress */}
          <div className="relative mt-7 h-1 overflow-hidden rounded-full bg-slate-100">
            <div className="loader-progress absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500" />
          </div>

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
            Powered by Intercracks
          </p>
        </div>
      </div>
    </>
  );
};

export default FullScreenLoader;
