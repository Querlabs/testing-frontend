

// "use client";

// import { useAuth } from "../context/auth.context";
// import Link from "next/link";
// import { useEffect, useState } from "react";

// /* =========================
//    ICONS
// ========================= */

// function Arrow({ className = "" }) {
//   return (
//     <svg
//       className={className}
//       width="16"
//       height="16"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.8"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M5 12h14" />
//       <path d="m13 6 6 6-6 6" />
//     </svg>
//   );
// }

// function Chevron({ open }) {
//   return (
//     <svg
//       width="13"
//       height="13"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.8"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       className={`transition-transform duration-300 ${
//         open ? "rotate-180" : ""
//       }`}
//     >
//       <path d="m6 9 6 6 6-6" />
//     </svg>
//   );
// }

// function MenuIcon({ open }) {
//   return open ? (
//     <svg width="21" height="21" viewBox="0 0 24 24">
//       <path
//         d="m18 6-12 12M6 6l12 12"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//       />
//     </svg>
//   ) : (
//     <svg width="21" height="21" viewBox="0 0 24 24">
//       <path
//         d="M4 6h16M4 12h16M4 18h16"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// function Sparkle() {
//   return (
//     <svg
//       width="18"
//       height="18"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.7"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
//       <path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z" />
//     </svg>
//   );
// }

// /* =========================
//    NAVIGATION DATA
// ========================= */

// const navigation = [
//   {
//     label: "Platform",
//     number: "01",
//     eyebrow: "THE INTERVIEW ECOSYSTEM",
//     title: "Everything you need to ace your next interview.",
//     description:
//       "A smarter way to understand, practice and improve your interview performance.",
//     columns: [
//       {
//         heading: "INTERVIEW EXPERIENCE",
//         items: [
//           {
//             label: "AI Interview Engine",
//             description: "Experience intelligent interview simulations.",
//             href: "/ai-engine",
//             icon: "✳",
//           },
//           {
//             label: "Voice Interviews",
//             description: "Practice through realistic AI conversations.",
//             href: "/voice-interviews",
//             icon: "◖",
//           },
//           {
//             label: "Technical Assessments",
//             description: "Evaluate your technical and problem-solving skills.",
//             href: "/technical-assessments",
//             icon: "⌘",
//           },
//         ],
//       },
//       {
//         heading: "INTELLIGENCE & INSIGHTS",
//         items: [
//           {
//             label: "Resume Intelligence",
//             description: "Understand your experience and skill profile.",
//             href: "/resume-intelligence",
//             icon: "▤",
//           },
//           {
//             label: "Job Description Intelligence",
//             description: "Prepare according to your target job role.",
//             href: "/job-description-intelligence",
//             icon: "◎",
//           },
//           {
//             label: "Performance Analytics",
//             description: "Discover strengths and improvement areas.",
//             href: "/performance-analytics",
//             icon: "↗",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Solutions",
//     number: "02",
//     eyebrow: "BUILT AROUND YOUR GOALS",
//     title: "Your career journey deserves a better strategy.",
//     description:
//       "Prepare with a structured approach designed around your skills and career ambitions.",
//     columns: [
//       {
//         heading: "PREPARE & PRACTICE",
//         items: [
//           {
//             label: "For Candidates",
//             description: "Prepare confidently for your next opportunity.",
//             href: "/for-candidates",
//             icon: "♙",
//           },
//           {
//             label: "Technical Interview Prep",
//             description: "Improve coding, DSA and system design skills.",
//             href: "/technical-practice",
//             icon: "⌘",
//           },
//           {
//             label: "Role-Based Preparation",
//             description: "Practice interviews tailored to your role.",
//             href: "/role-based-prep",
//             icon: "◎",
//           },
//         ],
//       },
//       {
//         heading: "CAREER DEVELOPMENT",
//         items: [
//           {
//             label: "Interview Practice",
//             description: "Build confidence through repeated practice.",
//             href: "/interview-practice",
//             icon: "↗",
//           },
//           {
//             label: "Career Readiness",
//             description: "Identify gaps and become job-ready.",
//             href: "/career-readiness",
//             icon: "✦",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Pricing",
//     number: "03",
//     eyebrow: "INVEST IN YOUR NEXT OPPORTUNITY",
//     title: "Better preparation. Smarter investment.",
//     description:
//       "Find the right way to prepare for your next big career move.",
//     columns: [
//       {
//         heading: "PRICING & SUBSCRIPTIONS",
//         items: [
//           {
//             label: "Plans & Pricing",
//             description: "Find a plan that matches your preparation goals.",
//             href: "/plans",
//             icon: "₹",
//           },
//         //   {
//         //     label: "What's Included",
//         //     description: "Explore the features available across our plans.",
//         //     href: "/what-included",
//         //     icon: "✦",
//         //   },
//         //   {
//         //     label: "Frequently Asked Questions",
//         //     description: "Answers about plans, payments and subscriptions.",
//         //     href: "/faq",
//         //     icon: "?",
//         //   },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Resources",
//     number: "04",
//     eyebrow: "KNOWLEDGE THAT MOVES YOU FORWARD",
//     title: "Learn something. Improve something. Repeat.",
//     description:
//       "Explore useful ideas, practical guides and insights for your career.",
//     columns: [
//       {
//         heading: "LEARN & EXPLORE",
//         items: [
//           {
//             label: "Blogs",
//             description: "Insights on interviews, AI and engineering.",
//             href: "/Blogs",
//             icon: "▤",
//           },
//         //   {
//         //     label: "Interview Guides",
//         //     description: "Practical guides to prepare for interviews.",
//         //     href: "/resources/guides",
//         //     icon: "▧",
//         //   },
//         //   {
//         //     label: "FAQs",
//         //     description: "Find answers to common questions.",
//         //     href: "/faq",
//         //     icon: "?",
//         //   },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Company",
//     number: "05",
//     eyebrow: "GET TO KNOW US",
//     title: "We're building a better way to prepare.",
//     description:
//       "Discover our vision and connect with the people behind InterCracks.",
//     columns: [
//       {
//         heading: "DISCOVER INTERCRACKS",
//         items: [
//           {
//             label: "About Us",
//             description: "Discover our vision and mission.",
//             href: "/aboutus",
//             icon: "◈",
//           },
//           {
//             label: "Contact Us",
//             description: "Connect with our team.",
//             href: "/contact",
//             icon: "✉",
//           },
//         ],
//       },
//     ],
//   },
// ];

// /* =========================
//    MENU ITEM
// ========================= */

// function MenuItem({ item, onClick, index = 0 }) {
//   return (
//     <Link
//       href={item.href}
//       onClick={onClick}
//       className="group flex items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-white hover:shadow-[0_5px_25px_rgba(15,23,42,0.06)]"
//     >
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-base font-bold text-[#315EEA] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#315EEA] group-hover:text-white">
//         {item.icon}
//       </div>

//       <div className="min-w-0 flex-1">
//         <p className="text-[13px] font-bold text-[#17233E] transition-colors group-hover:text-[#315EEA]">
//           {item.label}
//         </p>

//         <p className="mt-1 text-[11px] leading-[1.5] text-slate-500">
//           {item.description}
//         </p>
//       </div>

//       <Arrow className="h-4 w-4 shrink-0 -translate-x-2 text-[#315EEA] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
//     </Link>
//   );
// }

// /* =========================
//    EDITORIAL MEGA MENU
// ========================= */

// function MegaMenu({ menu, onClose }) {
//   return (
//     <div className="mx-auto max-w-[1440px] px-6 py-7 xl:px-16">
//       <div className="grid gap-4 lg:grid-cols-[0.82fr_1.5fr]">

//         {/* LEFT EDITORIAL PANEL */}
//         <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#111D3B] p-7 text-white">
//           <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[65px]" />
//           <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-[60px]" />

//           <div className="relative">
//             <div className="flex items-center gap-3">
//               <span className="h-[1px] w-7 bg-blue-400" />
//               <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-blue-300">
//                 {menu.eyebrow}
//               </span>
//             </div>

//             <h2 className="mt-8 max-w-[330px] text-[26px] font-bold leading-[1.25] tracking-[-0.8px] text-white">
//               {menu.title}
//             </h2>

//             <p className="mt-4 max-w-[300px] text-[12px] leading-6 text-slate-300">
//               {menu.description}
//             </p>
//           </div>

//           <div className="relative mt-8 flex items-end justify-between">
//             <div>
//               <Link
//                 href={
//                   menu.label === "Pricing"
//                     ? "/pricing"
//                     : menu.label === "Company"
//                     ? "/about"
//                     : "/signup"
//                 }
//                 onClick={onClose}
//                 className="group inline-flex items-center gap-2 text-[11px] font-bold text-blue-300 transition-colors hover:text-white"
//               >
//                 {menu.label === "Pricing"
//                   ? "Explore pricing"
//                   : menu.label === "Company"
//                   ? "Discover our story"
//                   : "Get started"}
//                 <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
//               </Link>
//             </div>

//             <div className="select-none text-[66px] font-black leading-none tracking-[-5px] text-white/[0.07]">
//               {menu.number}
//             </div>
//           </div>
//         </div>

//         {/* RIGHT CONTENT */}
//         <div className="flex flex-col rounded-[22px] bg-[#F6F8FC] p-5 lg:p-6">
//           <div className="mb-4 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-[#315EEA]" />
//               <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
//                 EXPLORE {menu.label.toUpperCase()}
//               </p>
//             </div>

//             <span className="text-[10px] font-semibold text-slate-300">
//               {menu.columns.reduce(
//                 (total, column) => total + column.items.length,
//                 0
//               )}{" "}
//               DISCOVERIES
//             </span>
//           </div>

//           <div
//             className={`grid flex-1 gap-5 ${
//               menu.columns.length > 1
//                 ? "lg:grid-cols-2"
//                 : "lg:grid-cols-1"
//             }`}
//           >
//             {menu.columns.map((column, columnIndex) => (
//               <div key={column.heading}>
//                 <div className="mb-2 flex items-center gap-2 px-3">
//                   <span className="text-[9px] font-extrabold text-[#315EEA]">
//                     0{columnIndex + 1}
//                   </span>

//                   <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
//                     {column.heading}
//                   </p>
//                 </div>

//                 <div className="space-y-1">
//                   {column.items.map((item, index) => (
//                     <MenuItem
//                       key={item.label}
//                       item={item}
//                       index={index}
//                       onClick={onClose}
//                     />
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* PRICING FEATURE STRIP */}
//           {menu.label === "Pricing" && (
//             <div className="mt-5 overflow-hidden rounded-xl bg-[#E8EEFF] p-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#315EEA] shadow-sm">
//                   <Sparkle />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-[12px] font-bold text-[#17233E]">
//                     Your career is worth investing in.
//                   </p>

//                   <p className="mt-1 text-[10px] leading-4 text-slate-500">
//                     Discover a smarter way to prepare for interviews.
//                   </p>
//                 </div>

//                 <Link
//                   href="/pricing"
//                   onClick={onClose}
//                   className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#315EEA] px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#244BC7] sm:flex"
//                 >
//                   View Plans
//                   <Arrow className="h-3.5 w-3.5" />
//                 </Link>
//               </div>
//             </div>
//           )}

//           {/* OTHER MENU FOOTER */}
//           {menu.label !== "Pricing" && (
//             <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
//               <p className="text-[10px] font-medium text-slate-400">
//                 Explore what you can achieve with InterCracks.
//               </p>

//               <Link
//                 href="/signup"
//                 onClick={onClose}
//                 className="group flex items-center gap-2 text-[10px] font-bold text-[#315EEA] transition hover:text-[#17233E]"
//               >
//                 Start your journey
//                 <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
//               </Link>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* =========================
//    MOBILE MENU
// ========================= */

// function MobileMenu({
//   navigation,
//   mobileDropdown,
//   setMobileDropdown,
//   closeMobileMenu,
//   Loading,
//   loginCheck,
//   onBoarded,
// }) {
//   return (
//     <div className="max-h-[calc(100vh-78px)] overflow-y-auto border-t border-slate-100 bg-white px-5 pb-7 pt-4 shadow-2xl lg:hidden">
//       <Link
//         href="/"
//         onClick={closeMobileMenu}
//         className="mb-2 flex items-center justify-between rounded-xl bg-[#EEF3FF] px-4 py-3.5 text-sm font-bold text-[#315EEA]"
//       >
//         Home
//         <Arrow />
//       </Link>

//       {navigation.map((menu) => (
//         <div key={menu.label} className="border-b border-slate-100">
//           <button
//             type="button"
//             onClick={() =>
//               setMobileDropdown(
//                 mobileDropdown === menu.label ? null : menu.label
//               )
//             }
//             className={`flex w-full items-center justify-between px-4 py-4 text-sm font-bold transition ${
//               mobileDropdown === menu.label
//                 ? "text-[#315EEA]"
//                 : "text-slate-700"
//             }`}
//           >
//             {menu.label}
//             <Chevron open={mobileDropdown === menu.label} />
//           </button>

//           {mobileDropdown === menu.label && (
//             <div className="space-y-5 pb-5">
//               {menu.columns.map((column) => (
//                 <div key={column.heading}>
//                   <p className="mb-2 px-4 text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
//                     {column.heading}
//                   </p>

//                   {column.items.map((item) => (
//                     <Link
//                       key={item.label}
//                       href={item.href}
//                       onClick={closeMobileMenu}
//                       className="group flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#F4F6FC]"
//                     >
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF3FF] text-sm font-bold text-[#315EEA]">
//                         {item.icon}
//                       </div>

//                       <div>
//                         <p className="text-[12px] font-bold text-slate-800">
//                           {item.label}
//                         </p>

//                         <p className="mt-1 text-[10px] leading-4 text-slate-500">
//                           {item.description}
//                         </p>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               ))}

//               {menu.label === "Pricing" && (
//                 <div className="mx-3 rounded-2xl bg-[#111D3B] p-5 text-white">
//                   <p className="text-[9px] font-bold uppercase tracking-widest text-blue-300">
//                     INVEST IN YOUR FUTURE
//                   </p>

//                   <p className="mt-3 text-lg font-bold">
//                     Better preparation starts here.
//                   </p>

//                   <Link
//                     href="/pricing"
//                     onClick={closeMobileMenu}
//                     className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#111D3B]"
//                   >
//                     Explore Pricing
//                     <Arrow />
//                   </Link>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       ))}

//       {/* MOBILE CTA */}
//       <div className="mt-6">
//         {Loading ? null : !loginCheck ? (
//           <div className="grid grid-cols-2 gap-3">
//             <Link
//               href="/login"
//               onClick={closeMobileMenu}
//               className="rounded-xl border border-slate-200 px-4 py-3.5 text-center text-sm font-bold text-slate-700"
//             >
//               Login
//             </Link>

//             <Link
//               href="/signup"
//               onClick={closeMobileMenu}
//               className="flex items-center justify-center gap-2 rounded-xl bg-[#315EEA] px-4 py-3.5 text-sm font-bold text-white"
//             >
//               Get Started
//               <Arrow />
//             </Link>
//           </div>
//         ) : (
//           <Link
//             href={onBoarded ? "/user-dashboard" : "/onboarding"}
//             onClick={closeMobileMenu}
//             className="flex items-center justify-center gap-2 rounded-xl bg-[#315EEA] px-4 py-3.5 text-sm font-bold text-white"
//           >
//             {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
//             <Arrow />
//           </Link>
//         )}
//       </div>
//     </div>
//   );
// }

// /* =========================
//    MAIN TOP NAV
// ========================= */

// export default function TopNav() {
//   const { autoLogin, Loading } = useAuth();

//   const [onBoarded, setOnBoarded] = useState(false);
//   const [loginCheck, setLoginCheck] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [mobileDropdown, setMobileDropdown] = useState(null);

//   /* AUTH CHECK */
//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const response = await autoLogin();

//         if (response?.success) {
//           setLoginCheck(true);
//           setOnBoarded(response.user?.onBoarded === true);
//         } else {
//           setLoginCheck(false);
//           setOnBoarded(false);
//         }
//       } catch (error) {
//         console.log("Auto login failed:", error);
//         setLoginCheck(false);
//         setOnBoarded(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   /* ESCAPE KEY */
//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setActiveDropdown(null);
//         setMobileOpen(false);
//         setMobileDropdown(null);
//       }
//     };

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, []);

//   const closeMobileMenu = () => {
//     setMobileOpen(false);
//     setMobileDropdown(null);
//   };

//   const closeDropdown = () => {
//     setActiveDropdown(null);
//   };

//   /* AUTH BUTTON */
//   const renderAuthCTA = () => {
//     if (Loading) return null;

//     if (!loginCheck) {
//       return (
//         <div className="flex items-center gap-2">
//           <Link
//             href="/login"
//             className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:text-[#315EEA]"
//           >
//             Login
//           </Link>

//           <Link
//             href="/signup"
//             className="group flex items-center gap-2 rounded-full bg-[#315EEA] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_7px_20px_rgba(49,94,234,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7] hover:shadow-[0_10px_25px_rgba(49,94,234,0.30)]"
//           >
//             Get Started
//             <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
//           </Link>
//         </div>
//       );
//     }

//     return (
//       <Link
//         href={onBoarded ? "/user-dashboard" : "/onboarding"}
//         className="group flex items-center gap-2 rounded-full bg-[#315EEA] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_7px_20px_rgba(49,94,234,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7]"
//       >
//         {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
//         <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
//       </Link>
//     );
//   };

//   return (
//     <header
//       className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-2xl"
//       onMouseLeave={() => setActiveDropdown(null)}
//     >
//       {/* NAVBAR */}
//       <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-7 xl:px-16">

//         {/* LOGO */}
//         <Link
//           href="/"
//           onClick={closeDropdown}
//           className="group flex shrink-0 items-center"
//         >
//           <img
//             src="/logo.png"
//             alt="InterCracks"
//             className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
//           />
//         </Link>

//         {/* DESKTOP NAVIGATION */}
//         <nav className="hidden h-full items-center gap-1 lg:flex">
//           <Link
//             href="/"
//             onMouseEnter={closeDropdown}
//             className="relative rounded-xl px-4 py-3 text-[13px] font-bold text-[#315EEA] transition hover:bg-[#EEF3FF]"
//           >
//             Home
//           </Link>

//           {navigation.map((menu) => (
//             <button
//               key={menu.label}
//               type="button"
//               onMouseEnter={() => setActiveDropdown(menu.label)}
//               onClick={() =>
//                 setActiveDropdown(
//                   activeDropdown === menu.label ? null : menu.label
//                 )
//               }
//               aria-expanded={activeDropdown === menu.label}
//               className={`flex items-center gap-2 rounded-xl px-4 py-3 text-[13px] font-bold transition-all duration-300 ${
//                 activeDropdown === menu.label
//                   ? "bg-[#EEF3FF] text-[#315EEA]"
//                   : "text-slate-600 hover:bg-slate-50 hover:text-[#315EEA]"
//               }`}
//             >
//               {menu.label}
//               <Chevron open={activeDropdown === menu.label} />
//             </button>
//           ))}
//         </nav>

//         {/* DESKTOP CTA */}
//         <div className="hidden items-center lg:flex">
//           {renderAuthCTA()}
//         </div>

//         {/* MOBILE TOGGLE */}
//         <button
//           type="button"
//           aria-label="Toggle navigation"
//           aria-expanded={mobileOpen}
//           onClick={() => setMobileOpen(!mobileOpen)}
//           className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#315EEA] lg:hidden"
//         >
//           <MenuIcon open={mobileOpen} />
//         </button>
//       </div>

//       {/* DESKTOP MEGA MENU */}
//       {activeDropdown && (
//         <div
//           className="absolute left-0 top-full hidden w-full border-t border-slate-100 bg-white shadow-[0_25px_65px_rgba(15,23,42,0.12)] lg:block"
//         >
//           {navigation
//             .filter((menu) => menu.label === activeDropdown)
//             .map((menu) => (
//               <MegaMenu
//                 key={menu.label}
//                 menu={menu}
//                 onClose={closeDropdown}
//               />
//             ))}
//         </div>
//       )}

//       {/* MOBILE MENU */}
//       {mobileOpen && (
//         <MobileMenu
//           navigation={navigation}
//           mobileDropdown={mobileDropdown}
//           setMobileDropdown={setMobileDropdown}
//           closeMobileMenu={closeMobileMenu}
//           Loading={Loading}
//           loginCheck={loginCheck}
//           onBoarded={onBoarded}
//         />
//       )}
//     </header>
//   );
// }
"use client";

import { useAuth } from "../context/auth.context";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* =========================
   ICONS
========================= */

function Arrow({ className = "" }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function Chevron({ open }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-300 ease-out ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return open ? (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m18 6-12 12M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Sparkle() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z" />
    </svg>
  );
}

/* =========================
   NAVIGATION DATA
   (labels, hrefs & copy unchanged)
========================= */

const navigation = [
  {
    label: "Platform",
    number: "01",
    eyebrow: "THE INTERVIEW ECOSYSTEM",
    title: "Everything you need to ace your next interview.",
    description:
      "A smarter way to understand, practice and improve your interview performance.",
    columns: [
      {
        heading: "INTERVIEW EXPERIENCE",
        items: [
          {
            label: "AI Interview Engine",
            description: "Experience intelligent interview simulations.",
            href: "/ai-engine",
            icon: "✳",
          },
          {
            label: "Voice Interviews",
            description: "Practice through realistic AI conversations.",
            href: "/voice-interviews",
            icon: "◖",
          },
          {
            label: "Technical Assessments",
            description: "Evaluate your technical and problem-solving skills.",
            href: "/technical-assessments",
            icon: "⌘",
          },
        ],
      },
      {
        heading: "INTELLIGENCE & INSIGHTS",
        items: [
          {
            label: "Resume Intelligence",
            description: "Understand your experience and skill profile.",
            href: "/resume-intelligence",
            icon: "▤",
          },
          {
            label: "Job Description Intelligence",
            description: "Prepare according to your target job role.",
            href: "/job-description-intelligence",
            icon: "◎",
          },
          {
            label: "Performance Analytics",
            description: "Discover strengths and improvement areas.",
            href: "/performance-analytics",
            icon: "↗",
          },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    number: "02",
    eyebrow: "BUILT AROUND YOUR GOALS",
    title: "Your career journey deserves a better strategy.",
    description:
      "Prepare with a structured approach designed around your skills and career ambitions.",
    columns: [
      {
        heading: "PREPARE & PRACTICE",
        items: [
          {
            label: "For Candidates",
            description: "Prepare confidently for your next opportunity.",
            href: "/for-candidates",
            icon: "♙",
          },
          {
            label: "Technical Interview Prep",
            description: "Improve coding, DSA and system design skills.",
            href: "/technical-practice",
            icon: "⌘",
          },
          {
            label: "Role-Based Preparation",
            description: "Practice interviews tailored to your role.",
            href: "/role-based-prep",
            icon: "◎",
          },
        ],
      },
      {
        heading: "CAREER DEVELOPMENT",
        items: [
          {
            label: "Interview Practice",
            description: "Build confidence through repeated practice.",
            href: "/interview-practice",
            icon: "↗",
          },
          {
            label: "Career Readiness",
            description: "Identify gaps and become job-ready.",
            href: "/career-readiness",
            icon: "✦",
          },
        ],
      },
    ],
  },
  {
    label: "Pricing",
    number: "03",
    eyebrow: "INVEST IN YOUR NEXT OPPORTUNITY",
    title: "Better preparation. Smarter investment.",
    description:
      "Find the right way to prepare for your next big career move.",
    columns: [
      {
        heading: "PRICING & SUBSCRIPTIONS",
        items: [
          {
            label: "Plans & Pricing",
            description: "Find a plan that matches your preparation goals.",
            href: "/plans",
            icon: "₹",
          },
          //   {
          //     label: "What's Included",
          //     description: "Explore the features available across our plans.",
          //     href: "/what-included",
          //     icon: "✦",
          //   },
          //   {
          //     label: "Frequently Asked Questions",
          //     description: "Answers about plans, payments and subscriptions.",
          //     href: "/faq",
          //     icon: "?",
          //   },
        ],
      },
    ],
  },
  {
    label: "Resources",
    number: "04",
    eyebrow: "KNOWLEDGE THAT MOVES YOU FORWARD",
    title: "Learn something. Improve something. Repeat.",
    description:
      "Explore useful ideas, practical guides and insights for your career.",
    columns: [
      {
        heading: "LEARN & EXPLORE",
        items: [
          {
            label: "Blogs",
            description: "Insights on interviews, AI and engineering.",
            href: "/Blogs",
            icon: "▤",
          },
          //   {
          //     label: "Interview Guides",
          //     description: "Practical guides to prepare for interviews.",
          //     href: "/resources/guides",
          //     icon: "▧",
          //   },
          //   {
          //     label: "FAQs",
          //     description: "Find answers to common questions.",
          //     href: "/faq",
          //     icon: "?",
          //   },
        ],
      },
    ],
  },
  {
    label: "Company",
    number: "05",
    eyebrow: "GET TO KNOW US",
    title: "We're building a better way to prepare.",
    description:
      "Discover our vision and connect with the people behind InterCracks.",
    columns: [
      {
        heading: "DISCOVER INTERCRACKS",
        items: [
          {
            label: "About Us",
            description: "Discover our vision and mission.",
            href: "/aboutus",
            icon: "◈",
          },
          {
            label: "Contact Us",
            description: "Connect with our team.",
            href: "/contact",
            icon: "✉",
          },
        ],
      },
    ],
  },
];

/* =========================
   SHARED STYLES / KEYFRAMES
========================= */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315EEA]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function NavStyles() {
  return (
    <style>{`
      @keyframes ic-menu-in {
        from { opacity: 0; transform: translateY(-10px) scale(0.995); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes ic-item-in {
        from { opacity: 0; transform: translateY(8px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes ic-fade-in {
        from { opacity: 0; }
        to   { opacity: 1; }
      }
      @keyframes ic-drop-in {
        from { opacity: 0; transform: translateY(-8px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes ic-float {
        0%, 100% { transform: translateY(0); }
        50%      { transform: translateY(-6px); }
      }
      .ic-menu-in { animation: ic-menu-in 260ms cubic-bezier(.2,.8,.2,1) both; }
      .ic-item-in { animation: ic-item-in 420ms cubic-bezier(.2,.8,.2,1) both; }
      .ic-fade-in { animation: ic-fade-in 220ms ease-out both; }
      .ic-drop-in { animation: ic-drop-in 260ms cubic-bezier(.2,.8,.2,1) both; }
      .ic-float   { animation: ic-float 7s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) {
        .ic-menu-in, .ic-item-in, .ic-fade-in, .ic-drop-in, .ic-float {
          animation: none !important;
        }
      }
    `}</style>
  );
}

/* =========================
   MENU ITEM
========================= */

function MenuItem({ item, onClick, index = 0 }) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      style={{ animationDelay: `${60 + index * 45}ms` }}
      className={`ic-item-in group relative flex items-center gap-3.5 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-slate-200/80 hover:bg-white hover:shadow-[0_10px_30px_rgba(15,23,42,0.07)] ${focusRing}`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-[17px] font-bold text-[#315EEA] ring-1 ring-inset ring-[#315EEA]/10 transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-[#315EEA] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(49,94,234,0.30)]">
        {item.icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[13.5px] font-bold text-[#17233E] transition-colors duration-300 group-hover:text-[#315EEA]">
          {item.label}
        </p>

        <p className="mt-0.5 text-[11.5px] leading-[1.5] text-slate-500">
          {item.description}
        </p>
      </div>

      <Arrow className="h-4 w-4 shrink-0 -translate-x-2 text-[#315EEA] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}

/* =========================
   EDITORIAL MEGA MENU
========================= */

function MegaMenu({ menu, onClose }) {
  const ctaHref =
    menu.label === "Pricing"
      ? "/pricing"
      : menu.label === "Company"
      ? "/about"
      : "/signup";

  const ctaLabel =
    menu.label === "Pricing"
      ? "Explore pricing"
      : menu.label === "Company"
      ? "Discover our story"
      : "Get started";

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-7 xl:px-16">
      <div className="grid gap-4 lg:grid-cols-[0.82fr_1.5fr]">
        {/* LEFT EDITORIAL PANEL */}
        <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#111D3B] p-8 text-white shadow-[0_25px_60px_rgba(17,29,59,0.28)]">
          {/* glows */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/25 blur-[70px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-500/25 blur-[65px]" />

          {/* dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(ellipse at 20% 15%, black 10%, transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 20% 15%, black 10%, transparent 70%)",
            }}
          />

          {/* orbit rings */}
          <svg
            className="ic-float pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-white/[0.07]"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="95" />
            <circle cx="100" cy="100" r="70" />
            <circle cx="100" cy="100" r="45" />
            <circle cx="100" cy="100" r="20" />
            <circle cx="100" cy="5" r="4" fill="currentColor" />
          </svg>

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-400" />
              </span>
              <span className="text-[10.5px] font-semibold tracking-[0.02em] text-blue-200 lowercase first-letter:uppercase">
                {menu.eyebrow}
              </span>
            </div>

            <h2 className="mt-7 max-w-[340px] text-[29px] font-bold leading-[1.2] tracking-[-0.9px] text-white">
              {menu.title}
            </h2>

            <p className="mt-4 max-w-[310px] text-[12.5px] leading-6 text-slate-300">
              {menu.description}
            </p>
          </div>

          <div className="relative mt-8">
            <Link
              href={ctaHref}
              onClick={onClose}
              className="group inline-flex items-center gap-2 rounded-full bg-[#315EEA] px-5 py-2.5 text-[12px] font-bold text-white shadow-[0_10px_25px_rgba(49,94,234,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              {ctaLabel}
              <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col rounded-[26px] border border-slate-200/60 bg-[#F6F8FC] p-5 lg:p-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#315EEA]" />
              <p className="text-[11px] font-bold tracking-[0.02em] text-slate-500">
                Explore {menu.label}
              </p>
            </div>

            <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-400 ring-1 ring-inset ring-slate-200/70">
              {menu.columns.reduce(
                (total, column) => total + column.items.length,
                0
              )}{" "}
              {menu.columns.reduce(
                (total, column) => total + column.items.length,
                0
              ) === 1
                ? "discovery"
                : "discoveries"}
            </span>
          </div>

          <div
            className={`grid flex-1 gap-6 ${
              menu.columns.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-1"
            }`}
          >
            {menu.columns.map((column, columnIndex) => (
              <div key={column.heading}>
                <div className="mb-2 flex items-center gap-3 px-3">
                  <p className="shrink-0 text-[10.5px] font-bold tracking-[0.04em] text-slate-400 lowercase first-letter:uppercase">
                    {column.heading}
                  </p>
                  <span className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                </div>

                <div className="space-y-1">
                  {column.items.map((item, index) => (
                    <MenuItem
                      key={item.label}
                      item={item}
                      index={columnIndex * 3 + index}
                      onClick={onClose}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* PRICING FEATURE STRIP */}
          {menu.label === "Pricing" && (
            <div className="relative mt-5 overflow-hidden rounded-2xl bg-[#E8EEFF] p-4 ring-1 ring-inset ring-[#315EEA]/10">
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#315EEA]/10 blur-2xl" />

              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#315EEA] shadow-sm">
                  <Sparkle />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold text-[#17233E]">
                    Your career is worth investing in.
                  </p>

                  <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                    Discover a smarter way to prepare for interviews.
                  </p>
                </div>

                <Link
                  href="/pricing"
                  onClick={onClose}
                  className="group hidden shrink-0 items-center gap-2 rounded-full bg-[#315EEA] px-4 py-2.5 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(49,94,234,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7] sm:flex"
                >
                  View Plans
                  <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )}

          {/* OTHER MENU FOOTER */}
          {menu.label !== "Pricing" && (
            <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <p className="text-[11px] font-medium text-slate-400">
                Explore what you can achieve with InterCracks.
              </p>

              <Link
                href="/signup"
                onClick={onClose}
                className="group flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold text-[#315EEA] transition-all duration-300 hover:bg-white hover:text-[#17233E] hover:shadow-sm"
              >
                Start your journey
                <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================
   MOBILE MENU
========================= */

function MobileMenu({
  navigation,
  mobileDropdown,
  setMobileDropdown,
  closeMobileMenu,
  Loading,
  loginCheck,
  onBoarded,
}) {
  return (
    <div className="ic-drop-in max-h-[calc(100dvh-78px)] overflow-y-auto overscroll-contain border-t border-slate-100 bg-white px-5 pt-4 shadow-2xl lg:hidden">
      <Link
        href="/"
        onClick={closeMobileMenu}
        className="mb-2 flex items-center justify-between rounded-2xl bg-[#EEF3FF] px-4 py-3.5 text-sm font-bold text-[#315EEA] transition active:scale-[0.99]"
      >
        Home
        <Arrow />
      </Link>

      {navigation.map((menu) => {
        const isOpen = mobileDropdown === menu.label;

        return (
          <div key={menu.label} className="border-b border-slate-100">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setMobileDropdown(isOpen ? null : menu.label)}
              className={`flex w-full items-center justify-between px-4 py-4 text-sm font-bold transition-colors ${
                isOpen ? "text-[#315EEA]" : "text-slate-700"
              }`}
            >
              {menu.label}
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-300 ${
                  isOpen ? "bg-[#EEF3FF]" : "bg-transparent"
                }`}
              >
                <Chevron open={isOpen} />
              </span>
            </button>

            {/* smooth accordion */}
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-5 pb-5">
                  {menu.columns.map((column) => (
                    <div key={column.heading}>
                      <p className="mb-2 px-4 text-[10.5px] font-bold tracking-[0.04em] text-slate-400 lowercase first-letter:uppercase">
                        {column.heading}
                      </p>

                      {column.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMobileMenu}
                          tabIndex={isOpen ? 0 : -1}
                          className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-[#F4F6FC] active:bg-[#EEF3FF]"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-sm font-bold text-[#315EEA] ring-1 ring-inset ring-[#315EEA]/10">
                            {item.icon}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] font-bold text-slate-800">
                              {item.label}
                            </p>

                            <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                              {item.description}
                            </p>
                          </div>

                          <Arrow className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-[#315EEA]" />
                        </Link>
                      ))}
                    </div>
                  ))}

                  {menu.label === "Pricing" && (
                    <div className="relative mx-3 overflow-hidden rounded-3xl bg-[#111D3B] p-5 text-white">
                      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-blue-500/25 blur-3xl" />

                      <p className="relative text-[10.5px] font-semibold tracking-[0.04em] text-blue-300">
                        Invest in your future
                      </p>

                      <p className="relative mt-2 text-lg font-bold">
                        Better preparation starts here.
                      </p>

                      <Link
                        href="/pricing"
                        onClick={closeMobileMenu}
                        tabIndex={isOpen ? 0 : -1}
                        className="relative mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#111D3B]"
                      >
                        Explore Pricing
                        <Arrow />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* MOBILE CTA (sticks to bottom) */}
      <div className="sticky bottom-0 -mx-5 mt-4 border-t border-slate-100 bg-white/95 px-5 pb-6 pt-4 backdrop-blur">
        {Loading ? null : !loginCheck ? (
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="rounded-xl border border-slate-200 px-4 py-3.5 text-center text-sm font-bold text-slate-700 transition hover:border-[#315EEA]/40 hover:text-[#315EEA]"
            >
              Login
            </Link>

            <Link
              href="/signup"
              onClick={closeMobileMenu}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#315EEA] px-4 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(49,94,234,0.25)] transition active:scale-[0.98]"
            >
              Get Started
              <Arrow />
            </Link>
          </div>
        ) : (
          <Link
            href={onBoarded ? "/user-dashboard" : "/onboarding"}
            onClick={closeMobileMenu}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#315EEA] px-4 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(49,94,234,0.25)] transition active:scale-[0.98]"
          >
            {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
            <Arrow />
          </Link>
        )}
      </div>
    </div>
  );
}

/* =========================
   MAIN TOP NAV
========================= */

export default function TopNav() {
  const { autoLogin, Loading } = useAuth();

  const headerRef = useRef(null);

  const [onBoarded, setOnBoarded] = useState(false);
  const [loginCheck, setLoginCheck] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  /* AUTH CHECK */
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await autoLogin();

        if (response?.success) {
          setLoginCheck(true);
          setOnBoarded(response.user?.onBoarded === true);
        } else {
          setLoginCheck(false);
          setOnBoarded(false);
        }
      } catch (error) {
        console.log("Auto login failed:", error);
        setLoginCheck(false);
        setOnBoarded(false);
      }
    };

    checkAuth();
  }, []);

  /* SCROLL STATE */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ESCAPE KEY */
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
        setMobileDropdown(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* CLICK OUTSIDE (touch / tablet) */
  useEffect(() => {
    const handleOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  /* LOCK BODY SCROLL WHEN MOBILE MENU IS OPEN */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileDropdown(null);
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  /* AUTH BUTTON */
  const renderAuthCTA = () => {
    if (Loading) return null;

    if (!loginCheck) {
      return (
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={`rounded-full px-4 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-[#315EEA] ${focusRing}`}
          >
            Login
          </Link>

          <Link
            href="/signup"
            className={`group relative flex items-center gap-2 overflow-hidden rounded-full bg-[#315EEA] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_7px_20px_rgba(49,94,234,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7] hover:shadow-[0_12px_28px_rgba(49,94,234,0.35)] ${focusRing}`}
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Get Started</span>
            <Arrow className="relative transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      );
    }

    return (
      <Link
        href={onBoarded ? "/user-dashboard" : "/onboarding"}
        className={`group relative flex items-center gap-2 overflow-hidden rounded-full bg-[#315EEA] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_7px_20px_rgba(49,94,234,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7] hover:shadow-[0_12px_28px_rgba(49,94,234,0.35)] ${focusRing}`}
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="relative">
          {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
        </span>
        <Arrow className="relative transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-all duration-300 ${
        scrolled || activeDropdown || mobileOpen
          ? "border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
          : "border-slate-200/60 bg-white/85"
      }`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <NavStyles />

      {/* NAVBAR */}
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-7 xl:px-16">
        {/* LOGO */}
        <Link
          href="/"
          onClick={() => {
            closeDropdown();
            closeMobileMenu();
          }}
          className={`group flex shrink-0 items-center rounded-lg ${focusRing}`}
        >
          <img
            src="/logo.png"
            alt="InterCracks"
            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Primary"
          className="hidden h-full items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            onMouseEnter={closeDropdown}
            className={`relative rounded-full px-4 py-2.5 text-[13px] font-bold text-[#315EEA] transition hover:bg-[#EEF3FF] ${focusRing}`}
          >
            Home
          </Link>

          {navigation.map((menu) => {
            const isActive = activeDropdown === menu.label;

            return (
              <button
                key={menu.label}
                type="button"
                onMouseEnter={() => setActiveDropdown(menu.label)}
                onClick={() => setActiveDropdown(isActive ? null : menu.label)}
                aria-expanded={isActive}
                aria-haspopup="true"
                className={`relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-bold transition-all duration-300 ${focusRing} ${
                  isActive
                    ? "bg-[#EEF3FF] text-[#315EEA]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#315EEA]"
                }`}
              >
                {menu.label}
                <Chevron open={isActive} />
                <span
                  className={`pointer-events-none absolute -bottom-[17px] left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-[#315EEA] transition-all duration-300 ${
                    isActive ? "w-6 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden items-center lg:flex">{renderAuthCTA()}</div>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#315EEA] active:scale-95 lg:hidden ${focusRing}`}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {/* DESKTOP MEGA MENU */}
      {activeDropdown && (
        <>
          {/* soft page dim under the menu */}
          <div className="ic-fade-in pointer-events-none absolute left-0 top-full hidden h-screen w-full bg-[#111D3B]/20 backdrop-blur-[2px] lg:block" />

          <div className="ic-menu-in absolute left-0 top-full hidden w-full border-t border-slate-100 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.14)] lg:block">
            {navigation
              .filter((menu) => menu.label === activeDropdown)
              .map((menu) => (
                <MegaMenu key={menu.label} menu={menu} onClose={closeDropdown} />
              ))}
          </div>
        </>
      )}

      {/* MOBILE MENU */}
      {mobileOpen && (
        <MobileMenu
          navigation={navigation}
          mobileDropdown={mobileDropdown}
          setMobileDropdown={setMobileDropdown}
          closeMobileMenu={closeMobileMenu}
          Loading={Loading}
          loginCheck={loginCheck}
          onBoarded={onBoarded}
        />
      )}
    </header>
  );
}
