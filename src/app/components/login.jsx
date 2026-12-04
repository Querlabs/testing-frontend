// "use client";

// import { Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
// import { useState } from "react";
// import { useAuth } from "../context/auth.context";
// import Link from "next/link";
// import TopNav from "./topnav";
// import { useRouter } from "next/navigation";
// export default function Login() {
//   const router = useRouter()
//   const {login, Loading} = useAuth()
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('')
//   const [formData, setFormData] = useState({
//     email: "",
//     password: ""
//   })

//   function LoginUser(el){
//     el.preventDefault()
//     async function log(){
//       try {
//         const data = await login(formData.email, formData.password);
  
//         console.log(data.user.onBoarded);
//         if(data.user.onBoarded){
//           router.push("/user-dashboard");
//         }else{
//           router.push("/onboarding");

//         }
  
//         // successful login
//       } catch (error) {
//         setError(error.message);  
//       }

//     }
//     log()
//   }

//   return (
//     <div className="min-h-screen bg-[#f7f9fc] relative overflow-hidden flex items-center justify-center px-4">
//       <TopNav/>

//       {/* Background Grid */}
//       <div
//         className="absolute inset-0 opacity-70"
//         style={{
//           backgroundImage: `
//             linear-gradient(#e7ebf2 1px, transparent 1px),
//             linear-gradient(90deg, #e7ebf2 1px, transparent 1px)
//           `,
//           backgroundSize: "74px 74px",
//         }}
//       />

//       {/* Background Glow */}
//       <div className="absolute left-[-180px] top-[180px] w-[400px] h-[400px] rounded-full bg-blue-100/40 blur-3xl" />
//       <div className="absolute right-[-180px] bottom-[-100px] w-[400px] h-[400px] rounded-full bg-indigo-100/40 blur-3xl" />

//       {/* Login Card */}
//       <div className="relative z-10 w-full max-w-[480px] bg-white rounded-[28px] border border-[#eef1f6] shadow-[0_20px_60px_rgba(31,41,55,0.10)] px-8 py-9">

//         {/* Logo */}
//         <div className="flex justify-center mb-7">
//           <div className="flex items-center gap-2">
//             <div className="flex items-end gap-[3px] h-7">
//               <span className="w-[6px] h-3 rounded-full bg-blue-600" />
//               <span className="w-[6px] h-5 rounded-full bg-blue-600" />
//               <span className="w-[6px] h-7 rounded-full bg-blue-600" />
//             </div>

//             <span className="text-[24px] font-extrabold tracking-tight text-[#111827]">
//               Interview<span className="text-blue-600">Proof</span>
//             </span>
//           </div>
//         </div>

//         {/* Icon */}
//         <div className="flex justify-center mb-4">
//           <div className="w-12 h-12 rounded-[15px] bg-blue-50 flex items-center justify-center">
//             <Sparkles className="w-5 h-5 text-blue-600" />
//           </div>
//         </div>

//         {/* Heading */}
//         <div className="text-center mb-7">
//           <h1 className="text-[30px] font-extrabold tracking-tight text-[#111827]">
//             Welcome back
//           </h1>

//           <p className="mt-2 text-[15px] text-[#71809a]">
//             Continue preparing for your next interview.
//           </p>
//         </div>

//         {/* Form */}
//         <form className="space-y-5">
//           {error && (
//               <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[12px] font-medium text-red-600">
//                 {error}
//               </div>
//             )}
//           {/* Email */}
//           <div>
//             <label className="block mb-2 text-[13px] font-bold tracking-wide text-[#63748f]">
//               EMAIL
//             </label>

//             <div className="relative">
//               <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#9aabc3]" />

//               <input
//                 type="email"
//                 onChange={(e) =>
//                   setFormData((prev) => ({
//                     ...prev,
//                     email: e.target.value,
//                   }))
//                 }
//                 placeholder="you@example.com"
//                 className="w-full h-[56px] rounded-[14px] border border-[#dce4ef] bg-[#f8fafc] pl-12 pr-4 text-[15px] outline-none transition-all placeholder:text-[#a5b3c7] focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div>
//             <div className="flex items-center justify-between mb-2">
//               <label className="text-[13px] font-bold tracking-wide text-[#63748f]">
//                 PASSWORD
//               </label>

//               <button
//                 type="button"
//                 className="text-[13px] font-semibold text-blue-600 hover:text-blue-700"
//               >
//                 Forgot password?
//               </button>
//             </div>

//             <div className="relative">
//               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#9aabc3]" />

//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 onChange={(e) =>
//                   setFormData((prev) => ({
//                     ...prev,
//                     password: e.target.value,
//                   }))
//                 }
//                 className="w-full h-[56px] rounded-[14px] border border-[#dce4ef] bg-[#f8fafc] pl-12 pr-12 text-[15px] text-[#000000] outline-none transition-all placeholder:text-[#000000] focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9aabc3] hover:text-[#60718c]"
//               >
//                 {showPassword ? (
//                   <EyeOff className="w-[18px] h-[18px]" />
//                 ) : (
//                   <Eye className="w-[18px] h-[18px]" />
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Button */}
//           <button
//             onClick={LoginUser}
//             className="flex h-[56px] cursor-pointer w-full items-center justify-center rounded-[14px] bg-blue-600 text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.20)] transition-all hover:bg-blue-700"
//           >
//             {Loading ? (
//               <span className="flex items-center justify-center gap-2">
//                 <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//                 please wait ...
//               </span>
//             ) : (
//               <span className="flex items-center justify-center gap-2">
//                 Sign In
//                 <Arrow />
//               </span>
//             )}
//           </button>

//         </form>

//         {/* Register */}
//         <p className="text-center mt-6 text-[14px] text-[#71809a]">
//           Don't have an account?{" "}
//           <Link href="/signup" className="font-bold text-blue-600 hover:text-blue-700">
//             Create account
//           </Link>
//         </p>

//       </div>
//     </div>
//   );
// }

// function Arrow() {
//   return (
//     <svg
//       width="16"
//       height="16"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//     >
//       <path d="M5 12h14" />
//       <path d="m13 6 6 6-6 6" />
//     </svg>
//   );
// }


"use client";

import { Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/auth.context";
import Link from "next/link";
import TopNav from "./topnav";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const { login, Loading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  async function LoginUser(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await login(formData.email, formData.password);

      if (data.user.onBoarded) {
        router.push("/user-dashboard");
      } else {
        router.push("/onboarding");
      }
    } catch (error) {
      setError(error.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#f7f9fc]">

      {/* Background Grid and Glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `
              linear-gradient(#e7ebf2 1px, transparent 1px),
              linear-gradient(90deg, #e7ebf2 1px, transparent 1px)
            `,
            backgroundSize: "74px 74px",
          }}
        />

        <div className="absolute left-[-180px] top-[180px] h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-3xl" />

        <div className="absolute bottom-[-100px] right-[-180px] h-[400px] w-[400px] rounded-full bg-indigo-100/40 blur-3xl" />
      </div>

      {/* Top Navigation */}
      <header className="relative z-20 w-full shrink-0">
        <TopNav />
      </header>

      {/* Login Section */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">

        {/* Login Card */}
        <div className="w-full max-w-[480px] rounded-[28px] border border-[#eef1f6] bg-white px-6 py-8 shadow-[0_20px_60px_rgba(31,41,55,0.10)] sm:px-8 sm:py-9">

          {/* Logo */}
          {/* <div className="mb-7 flex justify-center">
            <div className="flex items-center gap-2">

              <div className="flex h-7 items-end gap-[3px]">
                <span className="h-3 w-[6px] rounded-full bg-blue-600" />
                <span className="h-5 w-[6px] rounded-full bg-blue-600" />
                <span className="h-7 w-[6px] rounded-full bg-blue-600" />
              </div>

              <span className="text-[24px] font-extrabold tracking-tight text-[#111827]">
                Interview<span className="text-blue-600">Proof</span>
              </span>

            </div>
          </div> */}

          {/* Icon */}
          {/* <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-blue-50">
              <Sparkles className="h-5 w-5 text-blue-600" />
            </div>
          </div> */}

          {/* Heading */}
          <div className="mb-7 text-center">
            <h1 className="text-[30px] font-extrabold tracking-tight text-[#111827]">
              Welcome back
            </h1>

            <p className="mt-2 text-[15px] text-[#71809a]">
              Continue preparing for your next interview.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={LoginUser} className="space-y-5">

            {/* Error Message */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[12px] font-medium text-red-600">
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="mb-2 block text-[13px] font-bold tracking-wide text-[#63748f]">
                EMAIL
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9aabc3]" />

                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  placeholder="you@example.com"
                  required
                  className="h-[56px] w-full rounded-[14px] border border-[#dce4ef] bg-[#f8fafc] pl-12 pr-4 text-[15px] outline-none text-black transition-all placeholder:text-[#a5b3c7] focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[13px] font-bold tracking-wide text-[#63748f]">
                  PASSWORD
                </label>

                <button
                  type="button"
                  className="text-[13px] font-semibold text-blue-600 transition-colors hover:text-blue-700"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9aabc3]" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  placeholder="Enter your password"
                  required
                  className="h-[56px] w-full rounded-[14px] border border-[#dce4ef] bg-[#f8fafc] pl-12 pr-12 text-[15px] text-[#111827] outline-none transition-all placeholder:text-[#9aabc3] focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9aabc3] transition-colors hover:text-[#60718c]"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={Loading}
              className="flex h-[56px] w-full cursor-pointer items-center justify-center rounded-[14px] bg-blue-600 text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.20)] transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {Loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Please wait...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Sign In
                  <Arrow />
                </span>
              )}
            </button>

          </form>

          {/* Register */}
          <p className="mt-6 text-center text-[14px] text-[#71809a]">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="font-bold text-blue-600 transition-colors hover:text-blue-700"
            >
              Create account
            </Link>
          </p>

        </div>
      </main>
    </div>
  );
}

function Arrow() {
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
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}