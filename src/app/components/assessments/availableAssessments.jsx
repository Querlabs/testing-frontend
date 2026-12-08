




"use client";


import { useNeeds } from "@/app/context/needs.context";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {

  Search,

  ChevronDown,

  ArrowRight,

  X,

  Clock3,

  Code2,

  MessageSquare,

  Brain,

  Bug,

  Scale,

  Layers3,

  Sparkles,

  BriefcaseBusiness,

  CircleCheck,

  Filter,

  RotateCcw,

  LoaderCircle,

  Building2,

  Target,

  ListChecks,
  FileText,
  Check ,
  GraduationCap,
  Info,
  Loader2 

} from "lucide-react";

import Link from "next/link";

import { useAssessment } from "@/app/context/assessments.context";



/* =========================================================

   OFFICIAL BRAND LOGOS

   Simple Icons CDN — recognized brand logos, not initials.

========================================================= */



const COMPANY_LOGOS = {

  Google: "google",

  Microsoft: "microsoft",

  Amazon: "amazon",

  Meta: "meta",

  Apple: "apple",

  NVIDIA: "nvidia",

  Adobe: "adobe",

  Salesforce: "salesforce",

  Uber: "uber",

  LinkedIn: "linkedin",

  Atlassian: "atlassian",

  Oracle: "oracle",

  IBM: "ibm",

  Cisco: "cisco",

  Intel: "intel",

  Qualcomm: "qualcomm",

  PayPal: "paypal",

  "Walmart Global Tech": "walmart",

  Flipkart: "flipkart",

  PhonePe: "phonepe",

  Razorpay: "razorpay",

  Swiggy: "swiggy",

  Zomato: "zomato",

  Meesho: "meesho",

  Zoho: "zoho",

  Freshworks: "freshworks",

  ServiceNow: "servicenow",

  SAP: "sap",

  Netflix: "netflix",

  Accenture: "accenture",

};



const LOGO_COLORS = {

  Google: "4285F4",

  Microsoft: "5E5E5E",

  Amazon: "FF9900",

  Meta: "0866FF",

  Apple: "333333",

  NVIDIA: "76B900",

  Adobe: "EB1000",

  Salesforce: "00A1E0",

  Uber: "000000",

  LinkedIn: "0A66C2",

  Atlassian: "1868DB",

  Oracle: "F80000",

  IBM: "1261FE",

  Cisco: "049FD9",

  Intel: "0071C5",

  Qualcomm: "3253DC",

  PayPal: "003087",

  "Walmart Global Tech": "0071CE",

  Flipkart: "2874F0",

  PhonePe: "5F259F",

  Razorpay: "0C2451",

  Swiggy: "FC8019",

  Zomato: "E23744",

  Meesho: "570D7D",

  Zoho: "E42527",

  Freshworks: "25C16F",

  ServiceNow: "81B5A1",

  SAP: "008FD3",

  Netflix: "E50914",

  Accenture: "A100FF",

};



/* =========================================================

   DATA HELPERS

========================================================= */



function normalize(value) {

  return String(value ?? "").trim();

}



function extractTemplates(value, depth = 0, visited = new Set()) {

  if (!value || typeof value !== "object" || depth > 6 || visited.has(value)) {

    return [];

  }



  visited.add(value);



  if (

    Array.isArray(value) &&

    value.some(

      (item) =>

        item &&

        typeof item === "object" &&

        ("company" in item || "domain" in item) &&

        ("rounds" in item || "jobDescription" in item || "level" in item)

    )

  ) {

    return value.filter(

      (item) =>

        item &&

        typeof item === "object" &&

        ("company" in item || "domain" in item)

    );

  }



  const preferredKeys = [

    "data",

    "templates",

    "assessments",

    "prebuildAssessments",

    "prebuiltAssessments",

    "prebuildAssessment",

    "prebuiltAssessment",

    "allAssessments",

    "availableSimulations",

    "result",

    "results",

  ];



  if (Array.isArray(value)) {

    for (const item of value) {

      const found = extractTemplates(item, depth + 1, visited);

      if (found.length) return found;

    }

    return [];

  }



  for (const key of preferredKeys) {

    if (key in value) {

      const found = extractTemplates(value[key], depth + 1, visited);

      if (found.length) return found;

    }

  }



  for (const [key, child] of Object.entries(value)) {

    if (preferredKeys.includes(key)) continue;



    const found = extractTemplates(child, depth + 1, visited);

    if (found.length) return found;

  }



  return [];

}



function getRounds(item) {

  return Array.isArray(item?.rounds) ? item.rounds : [];

}



function getDescription(item) {

  const jd = item?.jobDescription;



  if (typeof jd === "string") return jd;

  if (!jd || typeof jd !== "object") return "";



  return (

    jd.description ||

    jd.summary ||

    jd.overview ||

    jd.content ||

    jd.text ||

    ""

  );

}



function getDuration(item) {

  return getRounds(item).reduce((total, round) => {

    const minutes = Number(round?.durationMinutes);



    return total + (

      Number.isFinite(minutes) && minutes > 0 ? minutes : 0

    );

  }, 0);

}



function getExperience(level) {

  const value = normalize(level);



  if (/entry/i.test(value)) return "Entry Level";

  if (/experienced/i.test(value)) return "Experienced";



  return value || "Not specified";

}



function getTopics(round) {

  if (Array.isArray(round?.topics)) return round.topics;

  if (typeof round?.topics === "string") return [round.topics];



  return [];

}



function displayText(value) {

  if (Array.isArray(value)) return value.join("\n");

  if (typeof value === "string" || typeof value === "number") {

    return String(value);

  }



  return "";

}



/* =========================================================

   COMPANY LOGO

========================================================= */



function CompanyLogo({ company, size = "large" }) {

  const [sourceIndex, setSourceIndex] = useState(0);



  const logo = Object.keys(COMPANY_LOGOS).find(

    (name) => name.toLowerCase() === normalize(company).toLowerCase()

  );



  const slug = logo ? COMPANY_LOGOS[logo] : null;

  const color = logo ? LOGO_COLORS[logo] : "64748b";



  const sources = slug

    ? [

        `https://cdn.simpleicons.org/${slug}/${color}`,

        `https://www.google.com/s2/favicons?domain=${slug === "google" ? "google.com" : slug + ".com"}&sz=128`,

      ]

    : [];



  useEffect(() => {

    setSourceIndex(0);

  }, [company]);



  const dimension = size === "small" ? "h-10 w-10" : "h-14 w-14";

  const imageDimension = size === "small" ? "h-6 w-6" : "h-9 w-9";



  return (

    <div

      className={`flex ${dimension} shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm`}

    >

      {sources[sourceIndex] ? (

        <img

          key={sources[sourceIndex]}

          src={sources[sourceIndex]}

          alt={`${company} logo`}

          loading="lazy"

          referrerPolicy="no-referrer"

          className={`${imageDimension} object-contain`}

          onError={() => setSourceIndex((index) => index + 1)}

        />

      ) : (

        <Building2 className="h-6 w-6 text-slate-400" />

      )}

    </div>

  );

}



/* =========================================================

   FILTER SELECT

========================================================= */



function FilterSelect({ value, options, onChange, label }) {

  return (

    <div className="relative min-w-0">

      <select

        value={value}

        onChange={(event) => onChange(event.target.value)}

        aria-label={label}

        className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-3 pr-9 text-sm font-medium text-slate-700 outline-none transition hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"

      >

        {options.map((option) => (

          <option key={option} value={option}>

            {option}

          </option>

        ))}

      </select>



      <ChevronDown

        size={15}

        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"

      />

    </div>

  );

}



/* =========================================================

   SIMULATION CARD

========================================================= */



function SimulationCard({ simulation, onClick }) {

  const rounds = getRounds(simulation);

  const duration = getDuration(simulation);



  return (

    <article

      onClick={onClick}

      onKeyDown={(event) => {

        if (event.key === "Enter" || event.key === " ") {

          event.preventDefault();

          onClick();

        }

      }}

      tabIndex={0}

      role="button"

      className="group flex h-full cursor-pointer flex-col rounded-[22px] border border-slate-200 bg-white text-left shadow-[0_2px_12px_rgba(15,23,42,0.035)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(37,99,235,0.09)] focus:outline-none focus:ring-4 focus:ring-blue-500/10"

    >

      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Company branding */}

        <div className="flex items-start justify-between gap-3">

          <CompanyLogo company={simulation.company} />



          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-blue-700">

            <Sparkles size={11} />

            SIMULATION

          </span>

        </div>



        {/* Company and role */}

        <div className="mt-5">

          <h3 className="text-lg font-bold tracking-tight text-slate-900 transition group-hover:text-blue-700">

            {simulation.company || "Company"}

          </h3>



          <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-700">

            {simulation.domain || "Interview"}

          </p>



          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">

            <BriefcaseBusiness size={13} />

            {getExperience(simulation.level)}

          </p>

        </div>



        {/* Stats */}

        <div className="mt-5 grid grid-cols-2 gap-2">

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">

            <div className="flex items-center gap-2 text-blue-600">

              <Layers3 size={15} />

              <span className="text-xs font-bold text-slate-800">

                {rounds.length} Rounds

              </span>

            </div>

            <p className="mt-1.5 text-[10px] text-slate-500">

              Interview structure

            </p>

          </div>



          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">

            <div className="flex items-center gap-2 text-blue-600">

              <Clock3 size={15} />

              <span className="text-xs font-bold text-slate-800">

                {duration ? `${duration} min` : "Flexible"}

              </span>

            </div>

            <p className="mt-1.5 text-[10px] text-slate-500">

              Total estimated time

            </p>

          </div>

        </div>



        {/* Round preview */}

        <div className="mt-6 flex-1">

          <div className="flex items-center justify-between">

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">

              Interview journey

            </p>

            {rounds.length > 0 && (

              <span className="text-[10px] font-semibold text-slate-400">

                {rounds.length} stages

              </span>

            )}

          </div>



          {rounds.length ? (

            <div className="mt-3 space-y-3">

              {rounds.slice(0, 3).map((round, index) => (

                <div

                  key={`${round?.name || "round"}-${index}`}

                  className="flex items-center gap-2.5"

                >

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-[10px] font-bold text-blue-700">

                    {round?.order || index + 1}

                  </span>



                  <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-600">

                    {round?.name || `Interview Round ${index + 1}`}

                  </span>



                  {round?.durationMinutes && (

                    <span className="shrink-0 text-[10px] text-slate-400">

                      {round.durationMinutes}m

                    </span>

                  )}

                </div>

              ))}



              {rounds.length > 3 && (

                <p className="pl-9 text-[11px] font-semibold text-blue-600">

                  +{rounds.length - 3} more rounds

                </p>

              )}

            </div>

          ) : (

            <p className="mt-3 text-xs leading-5 text-slate-400">

              View this template to explore the interview structure.

            </p>

          )}

        </div>



        {/* Footer */}

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">

          <span className="text-[11px] font-medium text-slate-400">

            Explore preparation plan

          </span>



          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 transition group-hover:gap-2.5">

            View details

            <ArrowRight size={15} />

          </span>

        </div>

      </div>

    </article>

  );

}



/* =========================================================

   DETAILS MODAL

========================================================= */





function JDSection({ title, icon: Icon, items, description }) {
  if (!items?.length && !description) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2.5">
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Icon size={17} />
          </div>
        )}

        <h3 className="text-sm font-bold text-slate-900">
          {title}
        </h3>
      </div>

      {description && (
        <p className="text-sm leading-7 text-slate-600">
          {description}
        </p>
      )}

      {items?.length > 0 && (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function SimulationDetailsModal({
  simulation,
  onClose,
  getUserResumesStored,
  startInterview
}) {
  const router = useRouter();

  const [setupStep, setSetupStep] = useState(0);
  const [selectedResume, setSelectedResume] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [resumesLoading, setResumesLoading] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  // Fetch resumes from the existing user context function
  useEffect(() => {
    if (!simulation || typeof getUserResumesStored !== "function") return;

    let isMounted = true;

    const fetchResumes = async () => {
      try {
        setResumesLoading(true);

        const response = await getUserResumesStored();

        // Supports array or common API/context response structures
        const userResumes = Array.isArray(response)
          ? response
          : Array.isArray(response?.resumes)
          ? response.resumes
          : Array.isArray(response?.user?.resumes)
          ? response.user.resumes
          : Array.isArray(response?.data?.resumes)
          ? response.data.resumes
          : Array.isArray(response?.data?.user?.resumes)
          ? response.data.user.resumes
          : [];

        if (isMounted) {
          setResumes(userResumes);
        }
      } catch (error) {
        console.error("Error fetching stored resumes:", error);

        if (isMounted) {
          setResumes([]);
        }
      } finally {
        if (isMounted) {
          setResumesLoading(false);
        }
      }
    };

    fetchResumes();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!simulation) return null;

  const rounds = getRounds(simulation);
  const duration = getDuration(simulation);

  // Job description from simulation template
  const jd = simulation.jobDescription || {};

  const hasJD =
    Boolean(jd.title) ||
    Boolean(jd.overview) ||
    Boolean(jd.responsibilities?.length) ||
    Boolean(jd.minimumQualifications?.length);

  // Resume fields according to actual MongoDB schema
  const getResumeId = (resume) => String(resume?._id || "");

  const getResumeName = (resume) =>
    resume?.name || "Untitled Resume";

  const getResumeUploadDate = (resume) => {
    if (!resume?.uploadedAt) return "Upload date unavailable";

    return new Date(resume.uploadedAt).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleStartInterview = async () => {
  if (!selectedResume || !simulation?._id || isStarting) {
    return;
  }

  try {
    setIsStarting(true);

    // Call startInterview from NeedsContext
    const response = await startInterview({
      resumeId: selectedResume,
      simulationId: simulation._id,
    });

    // Supports both axios response and response.data return formats
    const result =
      response?.data?.data ||
      response?.data ||
      response;

    if (!result?.success) {
      throw new Error(
        response?.data?.message ||
        result?.message ||
        "Unable to start interview."
      );
    }

    const {
      preintelResumeId,
      preintelJdId,
      preintelExperienceId,
      informationGathering
    } = result;

    if (
      !preintelResumeId ||
      !preintelJdId ||
      !preintelExperienceId ||
      !informationGathering
    ) {
      throw new Error("PreIntel IDs are missing from API response.");
    }

    // Navigate only after successful API response
    const params = new URLSearchParams({
      resumeId: selectedResume,
      preintelResumeId,
      preintelJdId,
      preintelExperienceId,
      session:informationGathering.session_id
    });
    console.log("params", params)
    router.push(`/voice-round?${params.toString()}`);

  } catch (error) {
    console.error(
      "Start Interview Error:",
      error.response?.data || error
    );

    alert(
      error.response?.data?.message ||
      error.message ||
      "Failed to start interview."
    );
  } finally {
    setIsStarting(false);
  }
};

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">

      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-slate-950/40 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="simulation-details-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-2xl"
      >

        {/* HEADER */}
        <header className="flex items-center justify-between gap-4 border-b border-slate-100 bg-white px-5 py-5 sm:px-7">
          <div className="flex min-w-0 items-center gap-3.5">
            <CompanyLogo company={simulation.company} />

            <div className="min-w-0">
              <h2
                id="simulation-details-title"
                className="truncate text-lg font-bold text-slate-900 sm:text-xl"
              >
                {simulation.company}
              </h2>

              <p className="mt-1 text-sm font-medium text-slate-600">
                {simulation.domain}
              </p>

              <p className="mt-1 text-xs font-semibold text-blue-600">
                {getExperience(simulation.level)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={17} />
          </button>
        </header>

        {/* STEP 0 - SIMULATION DETAILS */}
        {setupStep === 0 && (
          <>
            <div className="flex-1 space-y-7 overflow-y-auto p-5 sm:p-7">

              {/* Summary stats */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: Layers3,
                    value: rounds.length,
                    label: "Interview rounds",
                  },
                  {
                    icon: Clock3,
                    value: duration ? `${duration} min` : "—",
                    label: "Estimated duration",
                  },
                  {
                    icon: Target,
                    value: "Role-based",
                    label: "Practice format",
                  },
                ].map(({ icon: Icon, value, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <Icon size={17} className="text-blue-600" />

                    <p className="mt-3 text-lg font-bold text-slate-900">
                      {value}
                    </p>

                    <p className="mt-1 text-[11px] text-slate-500">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interview rounds */}
              <section>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    Interview rounds
                  </h3>

                  <span className="text-xs text-slate-400">
                    {rounds.length} stages
                  </span>
                </div>

                {rounds.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {rounds.map((round, index) => (
                      <article
                        key={`${round?.name || "round"}-${index}`}
                        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-xs font-black text-blue-700">
                            {round?.order || index + 1}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-bold text-slate-900">
                                {round?.name || `Round ${index + 1}`}
                              </h4>

                              {round?.difficulty && (
                                <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600">
                                  {round.difficulty}
                                </span>
                              )}
                            </div>

                            <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-500">
                              {round?.durationMinutes && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock3 size={12} />
                                  {round.durationMinutes} minutes
                                </span>
                              )}

                              {round?.format && (
                                <span className="inline-flex items-center gap-1">
                                  <Code2 size={12} />
                                  {round.format}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {round?.topics?.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Topics covered
                            </p>

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {round.topics.map((topic, topicIndex) => (
                                <span
                                  key={`${topic}-${topicIndex}`}
                                  className="rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[11px] font-medium text-blue-700"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {round?.candidateTasks?.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Candidate tasks
                            </p>

                            <ul className="mt-2 space-y-2">
                              {round.candidateTasks.map((task, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                                >
                                  <Check
                                    size={13}
                                    className="mt-1 shrink-0 text-emerald-600"
                                  />
                                  {task}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {round?.evaluationCriteria?.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Evaluation criteria
                            </p>

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {round.evaluationCriteria.map((criteria, i) => (
                                <span
                                  key={i}
                                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-600"
                                >
                                  {criteria}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {round?.passCriteria && (
                          <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                              Pass criteria
                            </p>

                            <p className="mt-1.5 text-xs leading-5 text-slate-600">
                              {displayText(round.passCriteria)}
                            </p>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-500">
                    Detailed rounds are not available for this template.
                  </p>
                )}
              </section>

              {simulation.templateNote && (
                <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  {simulation.templateNote}
                </p>
              )}

              <p className="text-[11px] leading-5 text-slate-400">
                This is a practice template. Actual interview rounds can vary
                by team, role and location.
              </p>
            </div>

            <footer className="border-t border-slate-100 bg-white p-5 sm:px-7">
              <button
                type="button"
                onClick={() => setSetupStep(1)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Let's Proceed
                <ArrowRight size={16} />
              </button>
            </footer>
          </>
        )}

        {/* SETUP WIZARD */}
        {setupStep > 0 && (
          <>
            {/* Wizard header */}
            <div className="border-b border-slate-100 px-5 py-4 sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    INTERVIEW SETUP
                  </p>

                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {setupStep === 1
                      ? "Review Job Description"
                      : "Choose Your Resume"}
                  </h3>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-700">
                  Step {setupStep} of 2
                </span>
              </div>

              <div className="mt-5 flex gap-2">
                {[1, 2].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 flex-1 rounded-full transition ${
                      setupStep >= step ? "bg-blue-600" : "bg-slate-100"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Wizard body */}
            <div className="flex-1 overflow-y-auto bg-slate-50/50 p-5 sm:p-7">

              {/* STEP 1 - JOB DESCRIPTION */}
              {setupStep === 1 && (
                <div className="space-y-4">

                  {/* JD title card */}
                  <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <BriefcaseBusiness size={23} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          JOB DESCRIPTION
                        </p>

                        <h3 className="mt-1 text-lg font-bold text-slate-900">
                          {jd.title || simulation.domain}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          {simulation.company} • {simulation.domain}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-600">
                            {simulation.level}
                          </span>

                          {jd.experience && (
                            <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-medium text-blue-700">
                              {jd.experience}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {!hasJD ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                      <FileText size={32} className="mx-auto text-slate-300" />

                      <p className="mt-3 text-sm font-semibold text-slate-700">
                        Job description unavailable
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        The selected simulation does not contain a job
                        description.
                      </p>
                    </div>
                  ) : (
                    <>
                      <JDSection
                        title="Role Overview"
                        icon={Info}
                        description={jd.overview}
                      />

                      <JDSection
                        title="Key Responsibilities"
                        icon={ListChecks}
                        items={jd.responsibilities}
                      />

                      <JDSection
                        title="Minimum Qualifications"
                        icon={GraduationCap}
                        items={jd.minimumQualifications}
                      />

                      <JDSection
                        title="Preferred Qualifications"
                        icon={Sparkles}
                        items={jd.preferredQualifications}
                      />

                      {jd.experience && (
                        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                              <Clock3 size={17} />
                            </div>

                            <h3 className="text-sm font-bold text-slate-900">
                              Experience Required
                            </h3>
                          </div>

                          <p className="mt-3 text-sm leading-6 text-slate-600">
                            {jd.experience}
                          </p>
                        </section>
                      )}

                      {jd.notice && (
                        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                          <div className="flex items-start gap-2.5">
                            <Info
                              size={17}
                              className="mt-0.5 shrink-0 text-amber-700"
                            />

                            <div>
                              <p className="text-xs font-bold text-amber-800">
                                Important Notice
                              </p>

                              <p className="mt-1.5 text-xs leading-6 text-amber-800">
                                {jd.notice}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  <p className="px-1 text-[11px] leading-5 text-slate-400">
                    Read the job description carefully. Your interview will
                    evaluate your skills against the requirements of this role.
                  </p>
                </div>
              )}

              {/* STEP 2 - RESUME SELECTION */}
              {setupStep === 2 && (
                <div>
                  <div className="mb-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      YOUR DOCUMENTS
                    </p>

                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      Choose Your Resume
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Select the resume you want to use for this interview.
                    </p>
                  </div>

                  {resumesLoading ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10">
                      <Loader2 className="h-7 w-7 animate-spin text-blue-600" />

                      <p className="mt-3 text-sm font-medium text-slate-600">
                        Fetching your resumes...
                      </p>
                    </div>
                  ) : resumes.length > 0 ? (
                    <div className="space-y-3">
                      {resumes.map((resume, index) => {
                        const resumeId = getResumeId(resume);

                        if (!resumeId) return null;

                        const isSelected = selectedResume === resumeId;

                        return (
                          <button
                            key={resumeId}
                            type="button"
                            onClick={() => setSelectedResume(resumeId)}
                            className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
                              isSelected
                                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                                : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                            }`}
                          >
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                                isSelected
                                  ? "bg-white text-blue-600"
                                  : "bg-red-50 text-red-500"
                              }`}
                            >
                              <FileText size={22} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-slate-800">
                                {getResumeName(resume)}
                              </p>

                              <p className="mt-1 text-[11px] text-slate-400">
                                Uploaded {getResumeUploadDate(resume)}
                              </p>
                            </div>

                            {isSelected && (
                              <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                                Selected
                              </span>
                            )}

                            <div
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                isSelected
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {isSelected && <Check size={13} />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-9 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
                        <FileText size={27} />
                      </div>

                      <h4 className="mt-4 text-sm font-bold text-slate-800">
                        No resumes available
                      </h4>

                      <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-slate-500">
                        Upload a resume before starting your interview.
                      </p>
                    </div>
                  )}

                  {selectedResume && (
                    <div className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />

                      <p className="text-xs leading-5 text-emerald-700">
                        Resume selected successfully. You are ready to start
                        your interview.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Wizard footer */}
            <footer className="flex gap-3 border-t border-slate-100 bg-white p-5 sm:px-7">
              <button
                type="button"
                onClick={() => {
                  if (setupStep === 2) {
                    setSetupStep(1);
                  } else {
                    setSetupStep(0);
                  }
                }}
                className="flex h-11 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Back
              </button>

              {setupStep === 1 ? (
                <button
                  type="button"
                  disabled={!hasJD}
                  onClick={() => setSetupStep(2)}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Continue
                  <ArrowRight size={16} />
                </button>
              ) : (
                
                <button
                  type="button"
                  disabled={!selectedResume || isStarting}
                  onClick={handleStartInterview}
                  className={`flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white transition ${
                    selectedResume && !isStarting
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "cursor-not-allowed bg-slate-300"
                  }`}
                >
                  {isStarting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Preparing Interview...
                    </>
                  ) : (
                    <>
                      Start Interview
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

              )}
            </footer>
          </>
        )}
      </div>
    </div>
  );
}


/* =========================================================

   EMPTY / LOADING STATE

========================================================= */



function EmptyState({ loading, error, onRetry, onClear, hasFilters }) {

  return (

    <div className="flex min-h-[300px] items-center justify-center rounded-[24px] border border-slate-200 bg-white p-8">

      <div className="max-w-md text-center">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50">

          {loading ? (

            <LoaderCircle size={23} className="animate-spin text-blue-600" />

          ) : error ? (

            <Building2 size={23} className="text-amber-600" />

          ) : (

            <Search size={23} className="text-blue-600" />

          )}

        </div>



        <h3 className="mt-4 text-base font-bold text-slate-900">

          {loading

            ? "Loading simulations..."

            : error

              ? "Unable to load simulations"

              : hasFilters

                ? "No matching simulations"

                : "No simulations available"}

        </h3>



        <p className="mt-2 text-sm leading-6 text-slate-500">

          {loading

            ? "Fetching interview templates. Please wait."

            : error

              ? "Check your connection and retry the request."

              : hasFilters

                ? "Try changing the company, role or experience filters."

                : "No usable templates were found in the API response."}

        </p>



        {!loading && (

          <div className="mt-5 flex flex-wrap justify-center gap-2">

            {hasFilters && (

              <button

                type="button"

                onClick={onClear}

                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"

              >

                <RotateCcw size={13} />

                Clear filters

              </button>

            )}



            {error && (

              <button

                type="button"

                onClick={onRetry}

                className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"

              >

                Retry

              </button>

            )}

          </div>

        )}

      </div>

    </div>

  );

}



/* =========================================================

   MAIN COMPONENT

========================================================= */



export default function AvailableSimulations({

  onStartSimulation = () => {},

}) {

  const {

    prebuildAssessments,

    FetchPrebuildAssessment,

} = useAssessment();


  const {getUserResumesStored, startInterview} = useNeeds()



  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const hasRequested = useRef(false);

  const [search, setSearch] = useState("");

  const [company, setCompany] = useState("All Companies");

  const [role, setRole] = useState("All Roles");

  const [experience, setExperience] = useState("Any Experience");

  const [selectedSimulation, setSelectedSimulation] = useState(null);

  

  const simulations = useMemo(
    () => extractTemplates(prebuildAssessments),
    [prebuildAssessments]
  );

  const fetchTemplates = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(false);

    try {
      if (typeof FetchPrebuildAssessment !== "function") {
        throw new Error("FetchPrebuildAssessment is not available in assessment context.");
      }

      await FetchPrebuildAssessment(forceRefresh);
      hasRequested.current = true;
    } catch (err) {
      console.error("Failed to fetch simulation templates:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [FetchPrebuildAssessment]);

  useEffect(() => {
    if (simulations.length > 0) {
      setLoading(false);
      hasRequested.current = true;
      return;
    }

    if (!hasRequested.current) {
      hasRequested.current = true;
      fetchTemplates();
    }
  }, [simulations.length, fetchTemplates]);

  const companyOptions = useMemo(

    () => [

      "All Companies",

      ...new Set(

        simulations.map((item) => normalize(item.company)).filter(Boolean)

      ),

    ],

    [simulations]

  );



  const roleOptions = useMemo(

    () => [

      "All Roles",

      ...new Set(

        simulations.map((item) => normalize(item.domain)).filter(Boolean)

      ),

    ],

    [simulations]

  );



  const experienceOptions = useMemo(

    () => [

      "Any Experience",

      ...new Set(

        simulations.map((item) => normalize(item.level)).filter(Boolean)

      ),

    ],

    [simulations]

  );



  const filteredSimulations = useMemo(() => {

    const query = search.trim().toLowerCase();



    return simulations.filter((item) => {

      const searchable = [

        item.company,

        item.domain,

        item.level,

        getDescription(item),

        ...getRounds(item).flatMap((round) => [

          round?.name,

          ...getTopics(round),

        ]),

      ]

        .map(normalize)

        .join(" ")

        .toLowerCase();



      return (

        (!query || searchable.includes(query)) &&

        (company === "All Companies" || item.company === company) &&

        (role === "All Roles" || item.domain === role) &&

        (experience === "Any Experience" || item.level === experience)

      );

    });

  }, [simulations, search, company, role, experience]);



  const clearFilters = () => {

    setSearch("");

    setCompany("All Companies");

    setRole("All Roles");

    setExperience("Any Experience");

  };



  const hasFilters =

    Boolean(search) ||

    company !== "All Companies" ||

    role !== "All Roles" ||

    experience !== "Any Experience";



  return (

    <div className="w-full space-y-6 bg-slate-50 p-1 text-slate-900">

      {/* Hero */}

      <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-blue-700">

              <Sparkles size={12} />

              Interview readiness

            </span>



            <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">

              Choose your next{" "}

              <span className="text-blue-600">interview.</span>

            </h1>



            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">

              Explore company-specific practice templates, interview rounds,

              evaluation criteria and role-based preparation.

            </p>

          </div>



          <div className="flex items-center gap-3 self-start rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 sm:self-auto">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

              <Layers3 size={20} />

            </div>

            <div>

              <p className="text-2xl font-black leading-none text-slate-900">

                {simulations.length}

              </p>

              <p className="mt-1.5 text-[10px] font-medium text-slate-500">

                Available templates

              </p>

            </div>

          </div>

        </div>

      </section>



      {/* Search and filters */}

      <section className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

        <div className="flex flex-col gap-3 xl:flex-row">

          <div className="relative min-w-0 flex-1">

            <Search

              size={17}

              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"

            />



            <input

              type="search"

              value={search}

              onChange={(event) => setSearch(event.target.value)}

              placeholder="Search company, domain or round..."

              aria-label="Search simulations"

              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none placeholder:text-slate-400 transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"

            />

          </div>



          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 xl:w-[610px]">

            <FilterSelect

              value={company}

              options={companyOptions}

              onChange={setCompany}

              label="Filter by company"

            />



            <FilterSelect

              value={role}

              options={roleOptions}

              onChange={setRole}

              label="Filter by role"

            />



            <FilterSelect

              value={experience}

              options={experienceOptions}

              onChange={setExperience}

              label="Filter by experience"

            />

          </div>

        </div>



        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

          <div className="flex items-center gap-2 text-xs text-slate-500">

            <Filter size={14} className="text-blue-600" />

            Showing{" "}

            <strong className="font-bold text-slate-900">

              {filteredSimulations.length}

            </strong>{" "}

            of {simulations.length} simulations

          </div>



          {hasFilters && (

            <button

              type="button"

              onClick={clearFilters}

              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-800"

            >

              <RotateCcw size={12} />

              Reset filters

            </button>

          )}

        </div>

      </section>



      {/* Templates grid */}

      {loading && simulations.length === 0 ? (

        <EmptyState

          loading

          error={false}

          hasFilters={hasFilters}

          onClear={clearFilters}

          onRetry={() => fetchTemplates(true)}

        />

      ) : error && simulations.length === 0 ? (

        <EmptyState

          loading={false}

          error

          hasFilters={hasFilters}

          onClear={clearFilters}

          onRetry={() => fetchTemplates(true)}

        />

      ) : filteredSimulations.length > 0 ? (

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

          {filteredSimulations.map((simulation, index) => (

            <SimulationCard

              key={

                simulation._id ||

                simulation.id ||

                `${simulation.company}-${simulation.domain}-${simulation.level}-${index}`

              }

              simulation={simulation}

              onClick={() => setSelectedSimulation(simulation)}

            />

          ))}

        </section>

      ) : (

        <EmptyState

          loading={false}

          error={false}

          hasFilters={hasFilters}

          onClear={clearFilters}

          onRetry={() => fetchTemplates(true)}

        />

      )}



      {/* Details modal */}

      {selectedSimulation && (

        <SimulationDetailsModal

          simulation={selectedSimulation}

          onClose={() => setSelectedSimulation(null)}

          getUserResumesStored={getUserResumesStored}
          startInterview={startInterview}

        />

      )}

    </div>

  );

}