
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { randomBytes } from "crypto";
import connectDB from "@/app/lib/mongodb";

// ============================================
// HELPER: FIND PREINTEL DOCUMENT
// ============================================

async function findPreIntelDocument(collection, documentId) {
  const conditions = [
    { document_id: String(documentId) },
    { _id: String(documentId) },
  ];

  if (mongoose.Types.ObjectId.isValid(String(documentId))) {
    conditions.push({
      _id: new mongoose.Types.ObjectId(String(documentId)),
    });
  }

  return collection.findOne({
    $or: conditions,
  });
}

// ============================================
// POST: START INTERVIEW
// ============================================

export async function POST(request) {
  try {
    // 1. AUTHENTICATION
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const candidateId = decoded.userId;

    if (!candidateId) {
      return NextResponse.json(
        { success: false, message: "Invalid candidate ID." },
        { status: 401 }
      );
    }

    // 2. REQUEST BODY
    const { resumeId, simulationId } = await request.json();

    if (
      !resumeId ||
      !simulationId ||
      !mongoose.Types.ObjectId.isValid(resumeId) ||
      !mongoose.Types.ObjectId.isValid(simulationId)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid resumeId and simulationId are required.",
        },
        { status: 400 }
      );
    }

    // 3. CONNECT APPLICATION DATABASE
    await connectDB();

    const appDB = mongoose.connection.useDb("test", {
      useCache: true,
    });

    // ========================================
    // 4. FETCH USER DOCUMENT
    // ========================================

    const usersCollection = appDB.collection("users");

    const user = await usersCollection.findOne({
      _id: new mongoose.Types.ObjectId(candidateId),
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    // ========================================
    // 5. GET SELECTED RESUME
    // ========================================

    const selectedResume = (user.resumes || []).find(
      (resume) => String(resume._id) === String(resumeId)
    );

    if (!selectedResume) {
      return NextResponse.json(
        {
          success: false,
          message: "Selected resume not found in user profile.",
        },
        { status: 404 }
      );
    }

    const preintelResumeId = selectedResume.preintelId;

    if (!preintelResumeId) {
      return NextResponse.json(
        {
          success: false,
          message: "PreIntel resume ID is missing.",
        },
        { status: 400 }
      );
    }

    // ========================================
    // 6. FETCH INTERVIEW TEMPLATE
    // ========================================

    const templatesCollection = appDB.collection(
      "interviewtemplates"
    );

    const simulation = await templatesCollection.findOne({
      _id: new mongoose.Types.ObjectId(simulationId),
    });

    if (!simulation) {
      return NextResponse.json(
        {
          success: false,
          message: "Interview template not found.",
        },
        { status: 404 }
      );
    }

    // ========================================
    // 7. GET PREINTEL JD ID
    // ========================================

    const preintelJdId = simulation.preintelJd;

    if (!preintelJdId) {
      return NextResponse.json(
        {
          success: false,
          message: "PreIntel JD ID is missing in interview template.",
        },
        { status: 400 }
      );
    }

    // ========================================
    // 8. CONNECT PREINTEL DATABASE
    // ========================================

    const preIntelDB = mongoose.connection.useDb(
      "ai_interview_engine",
      { useCache: true }
    );

    const candidatesCollection =
      preIntelDB.collection("candidates");

    const jobDescriptionsCollection =
      preIntelDB.collection("job_descriptions");

    // ========================================
    // 9. FETCH ACTUAL PREINTEL DOCUMENTS
    // ========================================

    const [resumeDocument, jdDocument] = await Promise.all([
      findPreIntelDocument(
        candidatesCollection,
        preintelResumeId
      ),

      findPreIntelDocument(
        jobDescriptionsCollection,
        preintelJdId
      ),
    ]);

    if (!resumeDocument) {
      return NextResponse.json(
        {
          success: false,
          message: "PreIntel resume document not found.",
          preintelResumeId,
        },
        { status: 404 }
      );
    }

    if (!jdDocument) {
      return NextResponse.json(
        {
          success: false,
          message: "PreIntel JD document not found.",
          preintelJdId,
        },
        { status: 404 }
      );
    }

    // ========================================
    // 10. EXTRACT PREINTEL PROFILES
    // ========================================

    const resumeProfile =
      resumeDocument.data?.resume ||
      resumeDocument.resume ||
      resumeDocument.profile ||
      resumeDocument;

    const jdProfile =
      jdDocument.data?.profile ||
      jdDocument.profile ||
      jdDocument;

    // ========================================
    // 11. CALL EXPERIENCE ANALYZE API
    // ========================================

    const experienceResponse = await fetch(
      "https://preintel.querlabs.com/api/v1/experience/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          candidate_id: candidateId,
          resume_profile: resumeProfile,
          jd_profile: jdProfile,
        }),
      }
    );

    const experienceData = await experienceResponse.json();

    if (!experienceResponse.ok) {
      throw new Error(
        `Experience API failed: ${JSON.stringify(experienceData)}`
      );
    }

    // ========================================
    // 12. EXTRACT EXPERIENCE DOCUMENT ID
    // ========================================

    const preintelExperienceId =
      experienceData?.data?.storage?.document_id;

    
    if (!preintelExperienceId) {
    throw new Error(
        "PreIntel experience document ID not received."
    );
    }

    // ========================================
    // 13. GENERATE UNIQUE INTERVIEW ID
    // ========================================

    const interviewId = randomBytes(16).toString("hex");

    // ========================================
    // 14. PREPARE INFORMATION GATHERING PAYLOAD
    // ========================================

    const informationPayload = {
        candidate_role: simulation.domain,
        candidate_exp: user.yearsOfExperience,

        interview_id: interviewId,
        candidate_id: String(candidateId),

        candidate_resume_id: String(preintelResumeId),
        job_description_id: String(preintelJdId),
        experience_id: String(preintelExperienceId),
    };

    // ========================================
    // 15. CALL INFORMATION GATHERING API
    // ========================================

    const informationGatheringUrl =
        process.env.INTERVIEW_ENGINE_INFO_URL;

    if (!informationGatheringUrl) {
    throw new Error(
        "INTERVIEW_ENGINE_INFO_URL is not configured."
    );
    }

    const informationResponse = await fetch(
    informationGatheringUrl,
    {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(informationPayload),
        cache: "no-store",
    }
    );

    const informationData = await informationResponse.json();

    if (!informationResponse.ok) {
    throw new Error(
        `Information Gathering API failed: ${JSON.stringify(
        informationData
        )}`
    );
    }

    // ========================================
    // 16. RETURN RESPONSE TO FRONTEND
    // ========================================

    return NextResponse.json(
    {
        success: true,
        message: "Interview session initialized successfully.",

        data: {
        candidateId,
        resumeId,
        simulationId,

        interviewId,

        preintelResumeId,
        preintelJdId,
        preintelExperienceId,

        informationGathering: informationData,
        },
    },
    { status: 200 }
    );


  } catch (error) {
    console.error("START INTERVIEW ERROR:", error);

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired authentication token.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to prepare interview.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
