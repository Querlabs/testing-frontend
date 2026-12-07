
// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useNeeds } from "@/app/context/needs.context";
// import FullScreenLoader from "../LoaderComp";
// import { useEditor } from "@tiptap/react";
// import { Download } from "lucide-react";
// function PdfIcon() {
//   return (
//     <svg width="23" height="23" viewBox="0 0 24 24" fill="none"
//       stroke="currentColor" strokeWidth="1.7"
//       strokeLinecap="round" strokeLinejoin="round">
//       <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
//       <path d="M14 2v6h6" />
//       <path d="M8 13h8M8 17h5" />
//     </svg>
//   );
// }

// function TrashIcon() {
//   return (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
//       stroke="currentColor" strokeWidth="1.8"
//       strokeLinecap="round" strokeLinejoin="round">
//       <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
//     </svg>
//   );
// }

// function PlusIcon() {
//   return (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
//       stroke="currentColor" strokeWidth="2"
//       strokeLinecap="round">
//       <path d="M12 5v14M5 12h14" />
//     </svg>
//   );
// }

// function ExternalIcon() {
//   return (
//     <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
//       stroke="currentColor" strokeWidth="1.8"
//       strokeLinecap="round" strokeLinejoin="round">
//       <path d="M14 3h7v7M10 14 21 3" />
//       <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
//     </svg>
//   );
// }

// function FileCard({ file, onDelete }) {
//   return (
//     <div className="group relative rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-[0_4px_16px_rgba(15,23,42,0.05)]">

//       <button
//         type="button"
//         onClick={onDelete}
//         title="Remove file"
//         className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500"
//       >
//         <TrashIcon />
//       </button>
   

//       <div className="flex items-center gap-3 pr-7">
//         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
//           <PdfIcon />
//         </div>

//         <div className="min-w-0">
//           <p className="truncate text-[13px] font-semibold text-slate-800">
//             Intercracks-{file.name}
//           </p>
//           <p className="mt-1 text-[11px] text-slate-400">
//             {file.size} <span className="mx-1">•</span> {file.date}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function FileSection({
//   title,
//   description,
//   files,
//   onAdd,
//   onDelete,
//   inputRef,
//   accept,
//   emptyText,
// }) {
//   return (
//     <div>
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h3 className="text-[14px] font-semibold text-slate-700">
//             {title}
//             <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
//               {files.length}
//             </span>
//           </h3>
//           <p className="mt-1 text-[12px] text-slate-400">
//             {description}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => inputRef.current?.click()}
//           className="flex h-[36px] items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3.5 text-[12px] font-semibold text-blue-700 transition hover:bg-blue-100"
//         >
//           <PlusIcon />
//           Add {title === "Resumes" ? "Resume" : "JD"}
//         </button>

//         <input
//           ref={inputRef}
//           type="file"
//           accept={accept}
//           multiple
//           className="hidden"
//           onChange={onAdd}
//         />
//       </div>

//       {files.length > 0 ? (
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-2">
//           {files.map((file) => (
//             <FileCard
//               key={file._id}
//               file={file}
//               onDelete={() => onDelete(file._id)}
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-7 text-center">
//           <p className="text-[13px] font-medium text-slate-500">
//             {emptyText}
//           </p>
//           <p className="mt-1 text-[11px] text-slate-400">
//             Click the Add button to get started
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default function ResumeProfessionalLinks() {
//   const {uploadResume, Loading, resumesStored, getUserResumesStored, deleteUserResume} = useNeeds()
//   const resumeInputRef = useRef(null);
//   const jdInputRef = useRef(null);

//   const [resumes, setResumes] = useState([]);
//   const [jds, setJds] = useState([]);
//   const [addedResume, setAddedResume] = useState({})

//   const [links, setLinks] = useState([
//     { id: 1, platform: "LinkedIn", url: "" },
//     { id: 2, platform: "GitHub", url: "" },
//     { id: 3, platform: "LeetCode", url: "" },
//     { id: 4, platform: "Portfolio", url: "" },
//   ]);

//   const [customPlatform, setCustomPlatform] = useState("");
//   const [showCustom, setShowCustom] = useState(false);

  
//   useEffect(() => {
//       const fetchResumes = async () => {
//           try {
//               const response = await getUserResumesStored();
//               setResumes(response.resumes || []);
//           } catch (error) {
//               console.error("Resume Fetch Error:", error);
//           }
//       };

//       fetchResumes();
//   }, []);

//   const addFiles = async (event, type) => {
//     const selected = Array.from(event.target.files || []);

//     if (!selected.length) return;

//     if (type === "resume") {
//       try {
//         for (const file of selected) {
//           const response = await uploadResume(file);
//           console.log("Resume uploaded successfully:", response);
//           setResumes(resumes=> [...resumes, response])
//           setAddedResume(addedResume=> response)
//         }
//       } catch (error) {
//         console.error("Resume Upload Error:", error);
//         alert(error.message || "Resume upload failed");
//       } finally {
//         event.target.value = "";
//       }

//       return;
//     }

//     // Existing JD handling
//     const formatted = selected.map((file) => ({
//       id: `${Date.now()}-${Math.random()}`,
//       name: file.name,
//       size: file.size >= 1024 * 1024
//         ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
//         : `${(file.size / 1024).toFixed(0)} KB`,
//       date: "Added just now",
//       file,
//     }));

//     setJds((prev) => [...prev, ...formatted]);

//     event.target.value = "";
//   };

//   const updateLink = (id, url) => {
//     setLinks((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, url } : item
//       )
//     );
//   };

//   const addCustomLink = () => {
//     if (!customPlatform.trim()) return;

//     setLinks((prev) => [
//       ...prev,
//       {
//         id: Date.now(),
//         platform: customPlatform.trim(),
//         url: "",
//       },
//     ]);

//     setCustomPlatform("");
//     setShowCustom(false);
//   };

//   return (
//     <section className="w-full">
//       {Loading &&
//         <FullScreenLoader title="Making Resume Ready" message="please wait we are working hard on your resume..."/>
//       }
//       <div className="mb-5">
//         <h2 className="text-[20px] font-bold tracking-[-0.02em] text-slate-900">
//           Resume & Professional Links
//         </h2>
//         <p className="mt-1.5 max-w-2xl text-[14px] leading-6 text-slate-500">
//           Manage your resumes, job descriptions, and professional profiles
//           for personalized interview preparation.
//         </p>
//       </div>

//       <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)]">

//         <div className="space-y-7 p-5 sm:p-6 lg:p-7">

//           <FileSection
//             title="Resumes"
//             description="Add and manage multiple versions of your resume."
//             files={resumes}
//             inputRef={resumeInputRef}
//             accept=".pdf,application/pdf"
//             emptyText="No resumes added yet"
//             onAdd={(e) => addFiles(e, "resume")}
//             onDelete={async (id) => {
//                 await deleteUserResume(id);
//                 setResumes((prev) => prev.filter((resume) => resume._id !== id));
//             }}
//           />

//           <div className="h-px bg-slate-100" />

//           <FileSection
//             title="Job Descriptions"
//             description="Add JDs for the roles you are preparing for."
//             files={jds}
//             inputRef={jdInputRef}
//             accept=".pdf,.doc,.docx,.txt"
//             emptyText="No job descriptions added yet"
//             onAdd={(e) => addFiles(e, "jd")}
//             onDelete={(id) => setJds((prev) => prev.filter((f) => f.id !== id))}
//           />

//           <div className="h-px bg-slate-100" />

//           {/* Professional Profiles */}
//           <div>
//             <div className="mb-4">
//               <h3 className="text-[14px] font-semibold text-slate-700">
//                 Professional Profiles
//               </h3>
//               <p className="mt-1 text-[12px] text-slate-400">
//                 Add links to your coding profiles and online presence.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//               {links.map((link) => (
//                 <div key={link.id}>
//                   <div className="mb-2 flex items-center justify-between">
//                     <label className="text-[13px] font-semibold text-slate-700">
//                       {link.platform}
//                     </label>

//                     <button
//                       type="button"
//                       onClick={() => setLinks((prev) => prev.filter((l) => l.id !== link.id))}
//                       className="text-slate-400 transition hover:text-red-500"
//                       title="Remove platform"
//                     >
//                       <TrashIcon />
//                     </button>
//                   </div>

//                   <div className="relative">
//                     <input
//                       type="url"
//                       value={link.url}
//                       onChange={(e) => updateLink(link.id, e.target.value)}
//                       placeholder={`https://your-${link.platform.toLowerCase()}-profile.com`}
//                       className="h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 pr-11 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
//                     />

//                     <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
//                       <ExternalIcon />
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-5">
//               {showCustom ? (
//                 <div className="flex flex-col gap-2 sm:flex-row">
//                   <input
//                     value={customPlatform}
//                     onChange={(e) => setCustomPlatform(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && addCustomLink()}
//                     placeholder="Platform name (e.g. Kaggle)"
//                     className="h-[42px] flex-1 rounded-xl border border-slate-200 px-4 text-[13px] outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
//                   />
//                   <button
//                     type="button"
//                     onClick={addCustomLink}
//                     className="h-[42px] rounded-lg bg-blue-600 px-4 text-[12px] font-semibold text-white hover:bg-blue-700"
//                   >
//                     Add Platform
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setShowCustom(false)}
//                     className="h-[42px] rounded-lg border border-slate-200 px-4 text-[12px] font-semibold text-slate-600"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={() => setShowCustom(true)}
//                   className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3.5 py-2.5 text-[12px] font-semibold text-blue-700 transition hover:bg-blue-100"
//                 >
//                   <PlusIcon />
//                   Add Another Platform
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-7">
//           <p className="text-[12px] text-slate-400">
//             {resumes.length} Resumes • {jds.length} Job Descriptions • {links.length} Profiles
//           </p>

//           <div className="flex w-full gap-2 sm:w-auto">
//             <button
//               type="button"
//               className="flex h-[42px] flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 sm:flex-none"
//             >
//               Cancel
//             </button>
//             <button
//               type="button"
//               className="flex h-[42px] flex-1 items-center justify-center rounded-lg bg-blue-600 px-5 text-[13px] font-semibold text-white shadow-[0_5px_14px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 sm:flex-none"
//             >
//               Save Changes
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useEffect, useRef, useState } from "react";
import { useNeeds } from "@/app/context/needs.context";
import FullScreenLoader from "../LoaderComp";

function PdfIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2"
      strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3h7v7M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

function FileCard({ file, onDelete, prefix = "Intercracks-" }) {
  return (
    <div className="group relative rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-[0_4px_16px_rgba(15,23,42,0.05)]">

      <button
        type="button"
        // onClick={onDelete}
        onClick={() => onDelete(file._id)}
        title="Remove file"
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <TrashIcon />
      </button>

      <div className="flex items-center gap-3 pr-7">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
          <PdfIcon />
        </div>

        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-slate-800">
            {prefix}{file.name || file.title}
          </p>

          <p className="mt-1 text-[11px] text-slate-400">
            {file.size} <span className="mx-1">•</span> {file.date}
          </p>
        </div>
      </div>
    </div>
  );
}

function FileSection({
  title,
  description,
  files,
  onAdd,
  onDelete,
  inputRef,
  accept,
  emptyText,
}) {
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[14px] font-semibold text-slate-700">
            {title}
            <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
              {files.length}
            </span>
          </h3>

          <p className="mt-1 text-[12px] text-slate-400">
            {description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-[36px] items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3.5 text-[12px] font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <PlusIcon />
          Add Resume
        </button>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={onAdd}
        />
      </div>

      {files.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-2">
          {files.map((file) => (
            <FileCard
              key={file._id}
              file={file}
              // onDelete={() => onDelete(file._id)}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-7 text-center">
          <p className="text-[13px] font-medium text-slate-500">
            No resumes added yet
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Click the Add button to get started
          </p>
        </div>
      )}
    </div>
  );
}

export default function ResumeProfessionalLinks() {
  const {
    uploadResume,
    uploadJD,
    Loading,
    getUserResumesStored,
    deleteUserResume,
    getUserJDsStored,
    deleteUserJD,
    getProfessionalProfiles,
    saveProfessionalProfiles,
    deleteProfessionalProfiles,
    resumeLoading, JdLoading, ProfileLoading
  } = useNeeds();

  const resumeInputRef = useRef(null);

  const [resumes, setResumes] = useState([]);
  const [jds, setJds] = useState([]);

  // JD form states
  const [jdTitle, setJdTitle] = useState("");
  const [jdText, setJdText] = useState("");
  const [jdSubmitting, setJdSubmitting] = useState(false);

  const defaultLinks = [
    { id: 1, platform: "LinkedIn", url: "" },
    { id: 2, platform: "GitHub", url: "" },
    { id: 3, platform: "LeetCode", url: "" },
    { id: 4, platform: "Portfolio", url: "" },
  ];

  const [links, setLinks] = useState(defaultLinks);
  const [customPlatform, setCustomPlatform] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const [profilesLoading, setProfilesLoading] = useState(true);
  const [profilesSaving, setProfilesSaving] = useState(false);
  const [savedLinks, setSavedLinks] = useState([]);

  // Fetch stored resumes
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await getUserResumesStored();
        setResumes(response.resumes || []);
      } catch (error) {
        console.error("Resume Fetch Error:", error);
      }
    };

    fetchResumes();
  }, []);

  // Fetch stored job descriptions
  useEffect(() => {
    const fetchJDs = async () => {
        try {
            const response = await getUserJDsStored();
            setJds(response.jds || []);
        } catch (error) {
            console.error("JD Fetch Error:", error);
        }
    };

    fetchJDs();
  }, []);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        setProfilesLoading(true);

        const response = await getProfessionalProfiles();

        if (response.success && response.professionalProfiles?.length > 0) {
          const fetchedLinks = response.professionalProfiles.map((profile, index) => ({
            id: profile._id || index + 1,
            platform: profile.platform,
            url: profile.url,
          }));

          setLinks(fetchedLinks);
          setSavedLinks(fetchedLinks);
        }
      } catch (error) {
        console.error("Professional Profiles Fetch Error:", error);
      } finally {
        setProfilesLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  // Resume upload - existing flow preserved
  const addFiles = async (event) => {
    const selected = Array.from(event.target.files || []);

    if (!selected.length) return;

    try {
      for (const file of selected) {
        const response = await uploadResume(file);

        console.log("Resume uploaded successfully:", response);

        setResumes((prev) => [
          ...prev,
          response.resume || response,
        ]);
      }
    } catch (error) {
      console.error("Resume Upload Error:", error);
      // alert(error.message || "Resume upload failed");
    } finally {
      event.target.value = "";
    }
  };

  // JD submission through NeedsContext
  const handleJDSubmit = async (e) => {
    e.preventDefault();

    if (!jdTitle.trim() || !jdText.trim()) {
      // alert("Please enter both JD title and description.");
      return;
    }

    try {
      setJdSubmitting(true);

      const response = await uploadJD(
        jdTitle.trim(),
        jdText.trim()
      );

      if (response.success) {
        const savedJD = response.jd;

        setJds((prev) => [
          ...prev,
          {
            _id: savedJD._id,
            name: savedJD.title,
            size: "Job Description",
            date: "Added just now",
            preintelStatus: response.preintelStatus,
          },
        ]);

        setJdTitle("");
        setJdText("");

        console.log("JD uploaded successfully:", response);
      }

    } catch (error) {
      console.error("JD Upload Error:", error);
      // alert(error.message || "JD upload failed");
    } finally {
      setJdSubmitting(false);
    }
  };

  const updateLink = (id, url) => {
    setLinks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, url } : item
      )
    );
  };

  const addCustomLink = () => {
    if (!customPlatform.trim()) return;

    setLinks((prev) => [
      ...prev,
      {
        id: Date.now(),
        platform: customPlatform.trim(),
        url: "",
      },
    ]);

    setCustomPlatform("");
    setShowCustom(false);
  };

  const handleSaveProfiles = async () => {
    try {
      setProfilesSaving(true);

      const professionalProfiles = links
        .filter((link) => link.platform.trim() && link.url.trim())
        .map((link) => ({
          platform: link.platform.trim(),
          url: link.url.trim(),
        }));

      const response = await saveProfessionalProfiles(professionalProfiles);

      if (response.success) {
        // alert("Professional profiles saved successfully!");
      }
    } catch (error) {
      console.error("Professional Profiles Save Error:", error);
      // alert(error.message || "Failed to save professional profiles");
    } finally {
      setProfilesSaving(false);
    }
  };

  return (
    <section className="w-full">

      {Loading && (
        <FullScreenLoader
          title="Making Resume Ready"
          message="Please wait, we are working hard on your resume..."
        />
      )}

      {resumeLoading &&
        <FullScreenLoader
          title="Wait parsing resume"
          message="Please wait, we are working hard on your resume..."
        />
      }

      {JdLoading &&
        <FullScreenLoader
          title="Wait parsing job description"
          message="Please wait, we are working hard on your JD..."
        />
      }

      {ProfileLoading &&
        <FullScreenLoader
          title="Wait parsing your links"
          message="Please wait, we are working hard on your profile links..."
        />
      }

      <div className="mb-5">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-slate-900">
          Resume & Professional Links
        </h2>

        <p className="mt-1.5 max-w-2xl text-[14px] leading-6 text-slate-500">
          Manage your resumes, job descriptions, and professional profiles
          for personalized interview preparation.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)]">

        <div className="space-y-7 p-5 sm:p-6 lg:p-7">

          {/* RESUMES */}
          <FileSection
            title="Resumes"
            description="Add and manage multiple versions of your resume."
            files={resumes}
            inputRef={resumeInputRef}
            accept=".pdf,application/pdf"
            emptyText="No resumes added yet"
            onAdd={addFiles}
            onDelete={async (id) => {
              try {
                await deleteUserResume(id);

                setResumes((prev) =>
                  prev.filter((resume) => resume._id !== id)
                );
              } catch (error) {
                console.error("Resume Delete Error:", error);
                // alert(error.message || "Resume deletion failed");
              }
            }}
          />

          <div className="h-px bg-slate-100" />

          {/* JOB DESCRIPTIONS */}
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[14px] font-semibold text-slate-700">
                  Job Descriptions
                  <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                    {jds.length}
                  </span>
                </h3>

                <p className="mt-1 text-[12px] text-slate-400">
                  Add job descriptions for the roles you are preparing for.
                </p>
              </div>
            </div>

            {/* JD FORM */}
            <form
              onSubmit={handleJDSubmit}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5"
            >
              <div className="mb-4">
                <label className="mb-2 block text-[13px] font-semibold text-slate-700">
                  Job Title
                </label>

                <input
                  type="text"
                  value={jdTitle}
                  onChange={(e) => setJdTitle(e.target.value)}
                  placeholder="e.g. Full Stack Developer"
                  className="h-[46px] w-full rounded-xl border border-slate-200 bg-white px-4 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <div className="mb-4">
                <label className="mb-2 block text-[13px] font-semibold text-slate-700">
                  Job Description
                </label>

                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste the complete job description here..."
                  rows={8}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13px] leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                />

                <p className="mt-1.5 text-right text-[11px] text-slate-400">
                  {jdText.length} characters
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={
                    jdSubmitting ||
                    !jdTitle.trim() ||
                    !jdText.trim()
                  }
                  className="flex h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-5 text-[12px] font-semibold text-white shadow-[0_5px_14px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {jdSubmitting ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <PlusIcon />
                      Add Job Description
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* SAVED JDS */}
            <div className="mt-4">
              {jds.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {jds.map((jd) => (
                    <FileCard
                        key={jd._id}
                        file={jd}
                        prefix="Intercrack"
                        onDelete={async (id) => {
                            try {
                                await deleteUserJD(id);

                                setJds((prev) =>
                                    prev.filter((item) => item._id !== id)
                                );
                            } catch (error) {
                                console.error("JD Delete Error:", error);
                                // alert(error.message || "JD deletion failed");
                            }
                        }}
                    />
                ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-7 text-center">
                  <p className="text-[13px] font-medium text-slate-500">
                    No job descriptions added yet
                  </p>

                  <p className="mt-1 text-[11px] text-slate-400">
                    Add a title and paste your job description above
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* PROFESSIONAL PROFILES */}
          <div>
            <div className="mb-4">
              <h3 className="text-[14px] font-semibold text-slate-700">
                Professional Profiles
              </h3>

              <p className="mt-1 text-[12px] text-slate-400">
                Add links to your coding profiles and online presence.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {links.map((link) => (
                <div key={link.id}>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-[13px] font-semibold text-slate-700">
                      {link.platform}
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        setLinks((prev) =>
                          prev.filter((l) => l.id !== link.id)
                        )
                      }
                      className="text-slate-400 transition hover:text-red-500"
                      title="Remove platform"
                    >
                      <TrashIcon />
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) =>
                        updateLink(link.id, e.target.value)
                      }
                      placeholder={`https://your-${link.platform.toLowerCase()}-profile.com`}
                      className="h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 pr-11 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                    />

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                      <ExternalIcon />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5">
              {showCustom ? (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    value={customPlatform}
                    onChange={(e) => setCustomPlatform(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCustomLink();
                      }
                    }}
                    placeholder="Platform name (e.g. Kaggle)"
                    className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={addCustomLink}
                      className="h-11 flex-1 rounded-lg bg-blue-600 px-5 text-xs font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] sm:flex-none"
                    >
                      Add Platform
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowCustom(false);
                        setCustomPlatform("");
                      }}
                      className="h-11 flex-1 rounded-lg border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 active:scale-[0.98] sm:flex-none"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCustom(true)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 text-xs font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-100 active:scale-[0.98]"
                >
                  <PlusIcon />
                  Add Another Platform
                </button>
              )}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-7">
          <p className="text-xs text-slate-400">
            {resumes.length} Resumes • {jds.length} Job Descriptions • {links.length} Profiles
          </p>

          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              onClick={() => setLinks(savedLinks)}
              disabled={profilesSaving || profilesLoading}
              className="flex h-11 flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSaveProfiles}
              disabled={profilesSaving || profilesLoading}
              className="flex h-11 flex-1 items-center justify-center rounded-lg bg-blue-600 px-5 text-xs font-semibold text-white shadow-[0_5px_14px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              {profilesSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

