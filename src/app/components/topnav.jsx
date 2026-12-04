// // "use client";
// // import { useAuth } from "../context/auth.context";
// // import Link from "next/link";
// // import { useEffect, useState } from "react";


// // function Arrow({ className = "" }) {
// //   return (
// //     <svg
// //       className={className}
// //       width="17"
// //       height="17"
// //       viewBox="0 0 24 24"
// //       fill="none"
// //       stroke="currentColor"
// //       strokeWidth="2"
// //       strokeLinecap="round"
// //     >
// //       <path d="M5 12h14" />
// //       <path d="m13 6 6 6-6 6" />
// //     </svg>
// //   );
// // }


// // function Chevron() {
// //   return (
// //     <svg
// //       width="13"
// //       height="13"
// //       viewBox="0 0 24 24"
// //       fill="none"
// //       stroke="currentColor"
// //       strokeWidth="2"
// //     >
// //       <path d="m6 9 6 6 6-6" />
// //     </svg>
// //   );
// // }


// // function Menu() {
// //   return (
// //     <svg width="20" height="20" viewBox="0 0 24 24">
// //       <path
// //         d="M4 6h16M4 12h16M4 18h16"
// //         stroke="currentColor"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //       />
// //     </svg>
// //   );
// // }

// // export default function TopNav(){

// //    const {autoLogin, Loading} = useAuth()
// //      const [onBoarded, setOnBoarded] = useState(false);
// //      const [loginCheck, setLoginCheck] = useState(false);
// //      const [activeWord, setActiveWord] = useState(0);
// //      const [user, setUser] = useState({})
// //      useEffect(() => {
// //        const checkAuth = async () => {
// //          try {
// //            const response = await autoLogin();
   
// //            if (response?.success) {
// //              setUser(response.user);
   
// //              setLoginCheck(true);
   
// //              if (response.user?.onBoarded === true) {
// //                setOnBoarded(true);
// //              } else {
// //                setOnBoarded(false);
// //              }
// //            } else {
// //              setLoginCheck(false);
// //            }
// //          } catch (error) {
// //            console.log("Auto login failed:", error);
   
// //            setLoginCheck(false);
// //            setUser(null);
// //            setOnBoarded(false);
// //          }
// //        };
   
// //        checkAuth();
// //      }, []);
    
// //     return(

// //       <header className="relative z-50 h-[82px] border-b border-[#E2E8F0]/80 bg-white/75 backdrop-blur-xl">

// //         <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-7 xl:px-16">

// //           {/* Logo */}
// //           <a href="/" className="group flex items-center gap-3">
// //             <img
// //               src="/logo.png"
// //               alt="InterCracks Logo"
// //               className="h-45 w-45 object-contain transition-transform duration-300 group-hover:scale-105"
// //             />
// // {/* 
// //             <span className="text-[23px] font-bold tracking-[-0.8px]">
// //               Inter<span className="text-[#2563EB]">Cracks</span>
// //             </span> */}
// //           </a>

// //           {/* Navigation */}
// //           <nav className="hidden items-center gap-9 lg:flex">

// //             {["Home", "Features", "How It Works", "Pricing", "Blogs"].map(
// //               (item, index) => (
// //                 <a
// //                   key={item}
// //                   href={`${item=="Blogs" ? item : "#"}`}
// //                   className={`relative py-3 text-[14px] font-medium transition-colors ${
// //                     index === 0
// //                       ? "text-[#2563EB]"
// //                       : "text-[#64748B] hover:text-[#0F172A]"
// //                   }`}
// //                 >
// //                   {item}

// //                   {index === 0 && (
// //                     <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#2563EB]" />
// //                   )}
// //                 </a>
// //               )
// //             )}

// //             {/* <a
// //               href="#"
// //               className="flex items-center gap-1.5 text-[14px] font-medium text-[#64748B] hover:text-[#0F172A]"
// //             >
// //               Resources

// //               <Chevron />
// //             </a> */}

// //             <Link
// //               href="/contact"
// //               className="flex items-center gap-1.5 text-[14px] font-medium text-[#64748B] hover:text-[#0F172A]"
// //             >
// //               Contact us

// //               {/* <Chevron /> */}
// //             </Link>

// //           </nav>

// //           {/* CTA */}
// //           {(!loginCheck && !Loading) &&
// //             <div className="hidden items-center gap-3 sm:flex">

// //               <a
// //                 href="/login"
// //                 className="rounded-full px-5 py-2.5 text-[14px] font-medium text-[#33466B] transition hover:text-[#2563EB]"
// //               >
// //                 Login
// //               </a>

// //               <Link
// //                 href="/signup"
// //                 className="group flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_25px_rgba(37,99,235,.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_12px_30px_rgba(37,99,235,.3)]"
// //               >
// //                 Get Started Now

// //                 <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
// //               </Link>

// //             </div>
// //           }

// //           {(!onBoarded && !Loading && loginCheck) &&
// //             <Link
// //               href="/onboarding"
// //               className="group flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_25px_rgba(37,99,235,.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_12px_30px_rgba(37,99,235,.3)]"
// //             >
// //               Complete On-Boarding

// //               <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
// //             </Link>
// //           }
// //           {(onBoarded && !Loading && loginCheck) &&
// //             <Link
// //               href="/user-dashboard"
// //               className="group flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_25px_rgba(37,99,235,.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_12px_30px_rgba(37,99,235,.3)]"
// //             >
// //               Visit Dashboard

// //               <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
// //             </Link>
// //           }

// //           {/* Mobile */}
// //           <button className="rounded-xl border border-[#E2E8F0] bg-white p-2.5 lg:hidden">
// //             <Menu />
// //           </button>

// //         </div>
// //       </header>
// //     )
// // }


// "use client";

// import { useAuth } from "../context/auth.context";
// import Link from "next/link";
// import { useEffect, useState } from "react";

// function Arrow({ className = "" }) {
//   return (
//     <svg
//       className={className}
//       width="16"
//       height="16"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M5 12h14" />
//       <path d="m13 6 6 6-6 6" />
//     </svg>
//   );
// }

// function Chevron({ open = false }) {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       className={`transition-transform duration-200 ${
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

// function MenuItem({ item, onClick }) {
//   return (
//     <Link
//       href={item.href}
//       onClick={onClick}
//       className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-blue-50"
//     >
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
//         {item.icon}
//       </div>

//       <div className="min-w-0">
//         <p className="text-[13px] font-semibold text-slate-800 transition group-hover:text-blue-600">
//           {item.label}
//         </p>

//         <p className="mt-1 text-[11px] leading-5 text-slate-500">
//           {item.description}
//         </p>
//       </div>
//     </Link>
//   );
// }

// const navigation = [
//   {
//     label: "Platform",
//     columns: [
//       {
//         heading: "AI Interview Platform",
//         items: [
//           {
//             label: "AI Interview Engine",
//             description: "Experience intelligent interview simulations.",
//             href: "/platform/ai-interview",
//             icon: "✦",
//           },
//           {
//             label: "Voice Interviews",
//             description: "Practice through realistic AI conversations.",
//             href: "/platform/voice-interviews",
//             icon: "◖",
//           },
//           {
//             label: "Technical Assessments",
//             description: "Evaluate technical and problem-solving skills.",
//             href: "/platform/assessments",
//             icon: "⌘",
//           },
//         ],
//       },
//       {
//         heading: "Intelligence",
//         items: [
//           {
//             label: "Resume Intelligence",
//             description: "Understand your experience and skill profile.",
//             href: "/platform/resume-intelligence",
//             icon: "▤",
//           },
//           {
//             label: "Job Description Intelligence",
//             description: "Prepare according to your target job role.",
//             href: "/platform/jd-intelligence",
//             icon: "◎",
//           },
//           {
//             label: "Performance Analytics",
//             description: "Discover strengths and improvement areas.",
//             href: "/platform/analytics",
//             icon: "↗",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Solutions",
//     columns: [
//       {
//         heading: "Prepare & Practice",
//         items: [
//           {
//             label: "For Candidates",
//             description: "Prepare confidently for your next opportunity.",
//             href: "/solutions/candidates",
//             icon: "♙",
//           },
//           {
//             label: "Technical Interview Prep",
//             description: "Improve coding, DSA and system design skills.",
//             href: "/solutions/technical-preparation",
//             icon: "⌘",
//           },
//           {
//             label: "Role-Based Preparation",
//             description: "Practice interviews tailored to your role.",
//             href: "/solutions/role-based",
//             icon: "◎",
//           },
//         ],
//       },
//       {
//         heading: "Your Growth",
//         items: [
//           {
//             label: "Interview Practice",
//             description: "Build confidence through repeated practice.",
//             href: "/solutions/interview-practice",
//             icon: "↗",
//           },
//           {
//             label: "Career Readiness",
//             description: "Identify gaps and become job-ready.",
//             href: "/solutions/career-readiness",
//             icon: "✦",
//           },
//         ],
//       },
//     ],
//   },
//   {
//   label: "Pricing",
//   columns: [
//     {
//       heading: "Outstanding interview preparation at an affordable price",
//       items: [
//         {
//           label: "Plans & Pricing",
//           description: "Explore flexible plans designed for every career goal.",
//           href: "/pricing",
//           icon: "₹",
//         },
//         {
//           label: "Subscription Benefits",
//           description: "Discover the tools and features included in each plan.",
//           href: "/pricing#features",
//           icon: "✦",
//         },
//         {
//           label: "FAQs",
//           description: "Get answers about plans, payments, and subscriptions.",
//           href: "/faq",
//           icon: "?",
//         },
//       ],
//     },
//   ],
// },
//   {
//     label: "Resources",
//     columns: [
//       {
//         heading: "Learn & Explore",
//         items: [
//           {
//             label: "Blogs",
//             description: "Insights on interviews, AI and engineering.",
//             href: "/blogs",
//             icon: "▤",
//           },
//           {
//             label: "Interview Guides",
//             description: "Practical guides to prepare for interviews.",
//             href: "/resources/guides",
//             icon: "▧",
//           },
//           {
//             label: "FAQs",
//             description: "Find answers to common questions.",
//             href: "/faq",
//             icon: "?",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Company",
//     columns: [
//       {
//         heading: "Discover InterCracks",
//         items: [
//           {
//             label: "About Us",
//             description: "Discover our vision and mission.",
//             href: "/about",
//             icon: "◈",
//           },
//           {
//             label: "Contact Us",
//             description: "Connect with our team.",
//             href: "/contact",
//             icon: "✉",
//           },
//           {
//             label: "Pricing",
//             description: "Explore plans and platform access.",
//             href: "/pricing",
//             icon: "₹",
//           },
//         ],
//       },
//     ],
//   },
// ];

// export default function TopNav() {
//   const { autoLogin, Loading } = useAuth();

//   const [onBoarded, setOnBoarded] = useState(false);
//   const [loginCheck, setLoginCheck] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [mobileDropdown, setMobileDropdown] = useState(null);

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

//   useEffect(() => {
//     const closeDropdown = (event) => {
//       if (event.key === "Escape") {
//         setActiveDropdown(null);
//         setMobileOpen(false);
//         setMobileDropdown(null);
//       }
//     };

//     window.addEventListener("keydown", closeDropdown);

//     return () => {
//       window.removeEventListener("keydown", closeDropdown);
//     };
//   }, []);

//   const closeMobileMenu = () => {
//     setMobileOpen(false);
//     setMobileDropdown(null);
//   };

//   const renderAuthCTA = () => {
//     if (Loading) return null;

//     if (!loginCheck) {
//       return (
//         <div className="flex items-center gap-2">
//           <Link
//             href="/login"
//             className="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
//           >
//             Login
//           </Link>

//           <Link
//             href="/signup"
//             className="group flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(37,99,235,.20)] transition hover:-translate-y-0.5 hover:bg-blue-700"
//           >
//             Get Started
//             <Arrow className="transition-transform group-hover:translate-x-1" />
//           </Link>
//         </div>
//       );
//     }

//     return (
//       <Link
//         href={onBoarded ? "/user-dashboard" : "/onboarding"}
//         className="group flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(37,99,235,.20)] transition hover:-translate-y-0.5 hover:bg-blue-700"
//       >
//         {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
//         <Arrow className="transition-transform group-hover:translate-x-1" />
//       </Link>
//     );
//   };

//   return (
//     <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
//       <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-7 xl:px-16">

//         {/* Logo */}
//         <Link
//           href="/"
//           className="group flex shrink-0 items-center"
//           onClick={() => setActiveDropdown(null)}
//         >
//           <img
//             src="/logo.png"
//             alt="InterCracks"
//             className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
//           />
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden h-full items-center gap-1 lg:flex">
//           <Link
//             href="/"
//             onMouseEnter={() => setActiveDropdown(null)}
//             className="rounded-lg px-4 py-3 text-[13px] font-semibold text-blue-600 transition hover:bg-blue-50"
//           >
//             Home
//           </Link>

//           {navigation.map((menu) => (
//             <div
//               key={menu.label}
//               className="flex h-full items-center"
//               onMouseEnter={() => setActiveDropdown(menu.label)}
//             >
//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveDropdown(
//                     activeDropdown === menu.label ? null : menu.label
//                   )
//                 }
//                 aria-expanded={activeDropdown === menu.label}
//                 className={`flex items-center gap-2 rounded-lg px-4 py-3 text-[13px] font-semibold transition ${
//                   activeDropdown === menu.label
//                     ? "bg-blue-50 text-blue-600"
//                     : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
//                 }`}
//               >
//                 {menu.label}
//                 <Chevron open={activeDropdown === menu.label} />
//               </button>
//             </div>
//           ))}
//         </nav>

//         {/* Desktop CTA */}
//         <div className="hidden items-center lg:flex">
//           {renderAuthCTA()}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           type="button"
//           aria-label="Toggle navigation"
//           aria-expanded={mobileOpen}
//           onClick={() => setMobileOpen(!mobileOpen)}
//           className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:border-blue-200 hover:text-blue-600 lg:hidden"
//         >
//           <MenuIcon open={mobileOpen} />
//         </button>
//       </div>

//       {/* Desktop Mega Dropdown */}
//       {activeDropdown && (
//         <div
//           className="absolute left-0 top-full hidden w-full border-b border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)] lg:block"
//           onMouseLeave={() => setActiveDropdown(null)}
//         >
//           <div className="mx-auto max-w-[1440px] px-7 py-8 xl:px-16">
//             {navigation
//               .filter((menu) => menu.label === activeDropdown)
//               .map((menu) => (
//                 <div
//                   key={menu.label}
//                   className="grid gap-8"
//                   style={{
//                     gridTemplateColumns: `repeat(${menu.columns.length}, minmax(0, 1fr))`,
//                   }}
//                 >
//                   {menu.columns.map((column) => (
//                     <div key={column.heading}>
//                       <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
//                         {column.heading}
//                       </p>

//                       <div className="grid gap-1">
//                         {column.items.map((item) => (
//                           <MenuItem
//                             key={item.label}
//                             item={{
//                               ...item,
//                               icon: (
//                                 <span className="text-lg font-bold">
//                                   {item.icon}
//                                 </span>
//                               ),
//                             }}
//                             onClick={() => setActiveDropdown(null)}
//                           />
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ))}

//             <div className="mt-7 flex items-center justify-between rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white px-5 py-4">
//               <div>
//                 <p className="text-sm font-bold text-slate-900">
//                   Ready to become interview-ready?
//                 </p>
//                 <p className="mt-1 text-xs text-slate-500">
//                   Start your AI-powered interview preparation journey.
//                 </p>
//               </div>

//               <Link
//                 href="/signup"
//                 onClick={() => setActiveDropdown(null)}
//                 className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
//               >
//                 Get Started
//                 <Arrow />
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Mobile Navigation */}
//       {mobileOpen && (
//         <div className="max-h-[calc(100vh-78px)] overflow-y-auto border-t border-slate-100 bg-white px-5 pb-6 pt-4 shadow-xl lg:hidden">

//           <Link
//             href="/"
//             onClick={closeMobileMenu}
//             className="block rounded-xl px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
//           >
//             Home
//           </Link>

//           {navigation.map((menu) => (
//             <div
//               key={menu.label}
//               className="border-b border-slate-100"
//             >
//               <button
//                 type="button"
//                 onClick={() =>
//                   setMobileDropdown(
//                     mobileDropdown === menu.label ? null : menu.label
//                   )
//                 }
//                 className="flex w-full items-center justify-between px-4 py-4 text-sm font-semibold text-slate-700"
//               >
//                 {menu.label}
//                 <Chevron open={mobileDropdown === menu.label} />
//               </button>

//               {mobileDropdown === menu.label && (
//                 <div className="space-y-4 pb-4">
//                   {menu.columns.map((column) => (
//                     <div key={column.heading}>
//                       <p className="px-4 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                         {column.heading}
//                       </p>

//                       {column.items.map((item) => (
//                         <Link
//                           key={item.label}
//                           href={item.href}
//                           onClick={closeMobileMenu}
//                           className="block rounded-xl px-4 py-3 transition hover:bg-blue-50"
//                         >
//                           <p className="text-[13px] font-semibold text-slate-800">
//                             {item.label}
//                           </p>
//                           <p className="mt-1 text-[11px] leading-5 text-slate-500">
//                             {item.description}
//                           </p>
//                         </Link>
//                       ))}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}

//           <div className="mt-5">
//             {Loading ? null : !loginCheck ? (
//               <div className="grid grid-cols-2 gap-3">
//                 <Link
//                   href="/login"
//                   onClick={closeMobileMenu}
//                   className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700"
//                 >
//                   Login
//                 </Link>

//                 <Link
//                   href="/signup"
//                   onClick={closeMobileMenu}
//                   className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
//                 >
//                   Get Started
//                 </Link>
//               </div>
//             ) : (
//               <Link
//                 href={onBoarded ? "/user-dashboard" : "/onboarding"}
//                 onClick={closeMobileMenu}
//                 className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white"
//               >
//                 {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
//                 <Arrow />
//               </Link>
//             )}
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import { useAuth } from "../context/auth.context";
import Link from "next/link";
import { useEffect, useState } from "react";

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
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return open ? (
    <svg width="21" height="21" viewBox="0 0 24 24">
      <path
        d="m18 6-12 12M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg width="21" height="21" viewBox="0 0 24 24">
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
    >
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z" />
    </svg>
  );
}

/* =========================
   NAVIGATION DATA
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
            href: "/solutions/career-readiness",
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
            href: "/pricing",
            icon: "₹",
          },
          {
            label: "What's Included",
            description: "Explore the features available across our plans.",
            href: "/pricing#features",
            icon: "✦",
          },
          {
            label: "Frequently Asked Questions",
            description: "Answers about plans, payments and subscriptions.",
            href: "/faq",
            icon: "?",
          },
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
            href: "/blogs",
            icon: "▤",
          },
          {
            label: "Interview Guides",
            description: "Practical guides to prepare for interviews.",
            href: "/resources/guides",
            icon: "▧",
          },
          {
            label: "FAQs",
            description: "Find answers to common questions.",
            href: "/faq",
            icon: "?",
          },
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
            href: "/about",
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
   MENU ITEM
========================= */

function MenuItem({ item, onClick, index = 0 }) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className="group flex items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-white hover:shadow-[0_5px_25px_rgba(15,23,42,0.06)]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-base font-bold text-[#315EEA] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#315EEA] group-hover:text-white">
        {item.icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-bold text-[#17233E] transition-colors group-hover:text-[#315EEA]">
          {item.label}
        </p>

        <p className="mt-1 text-[11px] leading-[1.5] text-slate-500">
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
  return (
    <div className="mx-auto max-w-[1440px] px-6 py-7 xl:px-16">
      <div className="grid gap-4 lg:grid-cols-[0.82fr_1.5fr]">

        {/* LEFT EDITORIAL PANEL */}
        <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#111D3B] p-7 text-white">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[65px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-[60px]" />

          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-blue-400" />
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-blue-300">
                {menu.eyebrow}
              </span>
            </div>

            <h2 className="mt-8 max-w-[330px] text-[26px] font-bold leading-[1.25] tracking-[-0.8px] text-white">
              {menu.title}
            </h2>

            <p className="mt-4 max-w-[300px] text-[12px] leading-6 text-slate-300">
              {menu.description}
            </p>
          </div>

          <div className="relative mt-8 flex items-end justify-between">
            <div>
              <Link
                href={
                  menu.label === "Pricing"
                    ? "/pricing"
                    : menu.label === "Company"
                    ? "/about"
                    : "/signup"
                }
                onClick={onClose}
                className="group inline-flex items-center gap-2 text-[11px] font-bold text-blue-300 transition-colors hover:text-white"
              >
                {menu.label === "Pricing"
                  ? "Explore pricing"
                  : menu.label === "Company"
                  ? "Discover our story"
                  : "Get started"}
                <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="select-none text-[66px] font-black leading-none tracking-[-5px] text-white/[0.07]">
              {menu.number}
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col rounded-[22px] bg-[#F6F8FC] p-5 lg:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#315EEA]" />
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                EXPLORE {menu.label.toUpperCase()}
              </p>
            </div>

            <span className="text-[10px] font-semibold text-slate-300">
              {menu.columns.reduce(
                (total, column) => total + column.items.length,
                0
              )}{" "}
              DISCOVERIES
            </span>
          </div>

          <div
            className={`grid flex-1 gap-5 ${
              menu.columns.length > 1
                ? "lg:grid-cols-2"
                : "lg:grid-cols-1"
            }`}
          >
            {menu.columns.map((column, columnIndex) => (
              <div key={column.heading}>
                <div className="mb-2 flex items-center gap-2 px-3">
                  <span className="text-[9px] font-extrabold text-[#315EEA]">
                    0{columnIndex + 1}
                  </span>

                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    {column.heading}
                  </p>
                </div>

                <div className="space-y-1">
                  {column.items.map((item, index) => (
                    <MenuItem
                      key={item.label}
                      item={item}
                      index={index}
                      onClick={onClose}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* PRICING FEATURE STRIP */}
          {menu.label === "Pricing" && (
            <div className="mt-5 overflow-hidden rounded-xl bg-[#E8EEFF] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#315EEA] shadow-sm">
                  <Sparkle />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-bold text-[#17233E]">
                    Your career is worth investing in.
                  </p>

                  <p className="mt-1 text-[10px] leading-4 text-slate-500">
                    Discover a smarter way to prepare for interviews.
                  </p>
                </div>

                <Link
                  href="/pricing"
                  onClick={onClose}
                  className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#315EEA] px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#244BC7] sm:flex"
                >
                  View Plans
                  <Arrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* OTHER MENU FOOTER */}
          {menu.label !== "Pricing" && (
            <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <p className="text-[10px] font-medium text-slate-400">
                Explore what you can achieve with InterCracks.
              </p>

              <Link
                href="/signup"
                onClick={onClose}
                className="group flex items-center gap-2 text-[10px] font-bold text-[#315EEA] transition hover:text-[#17233E]"
              >
                Start your journey
                <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
    <div className="max-h-[calc(100vh-78px)] overflow-y-auto border-t border-slate-100 bg-white px-5 pb-7 pt-4 shadow-2xl lg:hidden">
      <Link
        href="/"
        onClick={closeMobileMenu}
        className="mb-2 flex items-center justify-between rounded-xl bg-[#EEF3FF] px-4 py-3.5 text-sm font-bold text-[#315EEA]"
      >
        Home
        <Arrow />
      </Link>

      {navigation.map((menu) => (
        <div key={menu.label} className="border-b border-slate-100">
          <button
            type="button"
            onClick={() =>
              setMobileDropdown(
                mobileDropdown === menu.label ? null : menu.label
              )
            }
            className={`flex w-full items-center justify-between px-4 py-4 text-sm font-bold transition ${
              mobileDropdown === menu.label
                ? "text-[#315EEA]"
                : "text-slate-700"
            }`}
          >
            {menu.label}
            <Chevron open={mobileDropdown === menu.label} />
          </button>

          {mobileDropdown === menu.label && (
            <div className="space-y-5 pb-5">
              {menu.columns.map((column) => (
                <div key={column.heading}>
                  <p className="mb-2 px-4 text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
                    {column.heading}
                  </p>

                  {column.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="group flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#F4F6FC]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF3FF] text-sm font-bold text-[#315EEA]">
                        {item.icon}
                      </div>

                      <div>
                        <p className="text-[12px] font-bold text-slate-800">
                          {item.label}
                        </p>

                        <p className="mt-1 text-[10px] leading-4 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}

              {menu.label === "Pricing" && (
                <div className="mx-3 rounded-2xl bg-[#111D3B] p-5 text-white">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-blue-300">
                    INVEST IN YOUR FUTURE
                  </p>

                  <p className="mt-3 text-lg font-bold">
                    Better preparation starts here.
                  </p>

                  <Link
                    href="/pricing"
                    onClick={closeMobileMenu}
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#111D3B]"
                  >
                    Explore Pricing
                    <Arrow />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      {/* MOBILE CTA */}
      <div className="mt-6">
        {Loading ? null : !loginCheck ? (
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="rounded-xl border border-slate-200 px-4 py-3.5 text-center text-sm font-bold text-slate-700"
            >
              Login
            </Link>

            <Link
              href="/signup"
              onClick={closeMobileMenu}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#315EEA] px-4 py-3.5 text-sm font-bold text-white"
            >
              Get Started
              <Arrow />
            </Link>
          </div>
        ) : (
          <Link
            href={onBoarded ? "/user-dashboard" : "/onboarding"}
            onClick={closeMobileMenu}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#315EEA] px-4 py-3.5 text-sm font-bold text-white"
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

  const [onBoarded, setOnBoarded] = useState(false);
  const [loginCheck, setLoginCheck] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);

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
            className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:text-[#315EEA]"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="group flex items-center gap-2 rounded-full bg-[#315EEA] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_7px_20px_rgba(49,94,234,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7] hover:shadow-[0_10px_25px_rgba(49,94,234,0.30)]"
          >
            Get Started
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      );
    }

    return (
      <Link
        href={onBoarded ? "/user-dashboard" : "/onboarding"}
        className="group flex items-center gap-2 rounded-full bg-[#315EEA] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_7px_20px_rgba(49,94,234,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244BC7]"
      >
        {onBoarded ? "Visit Dashboard" : "Complete Onboarding"}
        <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    );
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-2xl"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      {/* NAVBAR */}
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-7 xl:px-16">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeDropdown}
          className="group flex shrink-0 items-center"
        >
          <img
            src="/logo.png"
            alt="InterCracks"
            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden h-full items-center gap-1 lg:flex">
          <Link
            href="/"
            onMouseEnter={closeDropdown}
            className="relative rounded-xl px-4 py-3 text-[13px] font-bold text-[#315EEA] transition hover:bg-[#EEF3FF]"
          >
            Home
          </Link>

          {navigation.map((menu) => (
            <button
              key={menu.label}
              type="button"
              onMouseEnter={() => setActiveDropdown(menu.label)}
              onClick={() =>
                setActiveDropdown(
                  activeDropdown === menu.label ? null : menu.label
                )
              }
              aria-expanded={activeDropdown === menu.label}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-[13px] font-bold transition-all duration-300 ${
                activeDropdown === menu.label
                  ? "bg-[#EEF3FF] text-[#315EEA]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#315EEA]"
              }`}
            >
              {menu.label}
              <Chevron open={activeDropdown === menu.label} />
            </button>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden items-center lg:flex">
          {renderAuthCTA()}
        </div>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#315EEA] lg:hidden"
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {/* DESKTOP MEGA MENU */}
      {activeDropdown && (
        <div
          className="absolute left-0 top-full hidden w-full border-t border-slate-100 bg-white shadow-[0_25px_65px_rgba(15,23,42,0.12)] lg:block"
        >
          {navigation
            .filter((menu) => menu.label === activeDropdown)
            .map((menu) => (
              <MegaMenu
                key={menu.label}
                menu={menu}
                onClose={closeDropdown}
              />
            ))}
        </div>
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
