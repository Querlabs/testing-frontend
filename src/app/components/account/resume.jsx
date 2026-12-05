
"use client";

import { useEffect, useRef, useState } from "react";
import { useNeeds } from "@/app/context/needs.context";
import FullScreenLoader from "../LoaderComp";
import { useEditor } from "@tiptap/react";
import { Download } from "lucide-react";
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

function FileCard({ file, onDelete }) {
  return (
    <div className="group relative rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-[0_4px_16px_rgba(15,23,42,0.05)]">

      <button
        type="button"
        onClick={onDelete}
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
            Intercracks-{file.name}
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
          Add {title === "Resumes" ? "Resume" : "JD"}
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
              onDelete={() => onDelete(file._id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-7 text-center">
          <p className="text-[13px] font-medium text-slate-500">
            {emptyText}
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
  const {uploadResume, Loading, resumesStored, getUserResumesStored, deleteUserResume} = useNeeds()
  const resumeInputRef = useRef(null);
  const jdInputRef = useRef(null);

  const [resumes, setResumes] = useState([]);
  const [jds, setJds] = useState([]);
  const [addedResume, setAddedResume] = useState({})

  const [links, setLinks] = useState([
    { id: 1, platform: "LinkedIn", url: "" },
    { id: 2, platform: "GitHub", url: "" },
    { id: 3, platform: "LeetCode", url: "" },
    { id: 4, platform: "Portfolio", url: "" },
  ]);

  const [customPlatform, setCustomPlatform] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  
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

  const addFiles = async (event, type) => {
    const selected = Array.from(event.target.files || []);

    if (!selected.length) return;

    if (type === "resume") {
      try {
        for (const file of selected) {
          const response = await uploadResume(file);
          console.log("Resume uploaded successfully:", response);
          setResumes(resumes=> [...resumes, response])
          setAddedResume(addedResume=> response)
        }
      } catch (error) {
        console.error("Resume Upload Error:", error);
        alert(error.message || "Resume upload failed");
      } finally {
        event.target.value = "";
      }

      return;
    }

    // Existing JD handling
    const formatted = selected.map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${(file.size / 1024).toFixed(0)} KB`,
      date: "Added just now",
      file,
    }));

    setJds((prev) => [...prev, ...formatted]);

    event.target.value = "";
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

  return (
    <section className="w-full">
      {Loading &&
        <FullScreenLoader title="Making Resume Ready" message="please wait we are working hard on your resume..."/>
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

          <FileSection
            title="Resumes"
            description="Add and manage multiple versions of your resume."
            files={resumes}
            inputRef={resumeInputRef}
            accept=".pdf,application/pdf"
            emptyText="No resumes added yet"
            onAdd={(e) => addFiles(e, "resume")}
            onDelete={async (id) => {
                await deleteUserResume(id);
                setResumes((prev) => prev.filter((resume) => resume._id !== id));
            }}
          />

          <div className="h-px bg-slate-100" />

          <FileSection
            title="Job Descriptions"
            description="Add JDs for the roles you are preparing for."
            files={jds}
            inputRef={jdInputRef}
            accept=".pdf,.doc,.docx,.txt"
            emptyText="No job descriptions added yet"
            onAdd={(e) => addFiles(e, "jd")}
            onDelete={(id) => setJds((prev) => prev.filter((f) => f.id !== id))}
          />

          <div className="h-px bg-slate-100" />

          {/* Professional Profiles */}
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
                      onClick={() => setLinks((prev) => prev.filter((l) => l.id !== link.id))}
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
                      onChange={(e) => updateLink(link.id, e.target.value)}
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
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={customPlatform}
                    onChange={(e) => setCustomPlatform(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addCustomLink()}
                    placeholder="Platform name (e.g. Kaggle)"
                    className="h-[42px] flex-1 rounded-xl border border-slate-200 px-4 text-[13px] outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                  <button
                    type="button"
                    onClick={addCustomLink}
                    className="h-[42px] rounded-lg bg-blue-600 px-4 text-[12px] font-semibold text-white hover:bg-blue-700"
                  >
                    Add Platform
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCustom(false)}
                    className="h-[42px] rounded-lg border border-slate-200 px-4 text-[12px] font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCustom(true)}
                  className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3.5 py-2.5 text-[12px] font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <PlusIcon />
                  Add Another Platform
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-7">
          <p className="text-[12px] text-slate-400">
            {resumes.length} Resumes • {jds.length} Job Descriptions • {links.length} Profiles
          </p>

          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              className="flex h-[42px] flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 sm:flex-none"
            >
              Cancel
            </button>
            <button
              type="button"
              className="flex h-[42px] flex-1 items-center justify-center rounded-lg bg-blue-600 px-5 text-[13px] font-semibold text-white shadow-[0_5px_14px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 sm:flex-none"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
