
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";

import connectDB from "@/app/lib/mongodb";
import User from "@/app/model/user";
import { uploadToS3 } from "@/app/lib/s3";
import { uploadResumeToPreIntel } from "@/app/lib/preintelResume";
export const runtime = "nodejs";

// export async function POST(request) {
//   try {
//     // 1. Authenticate user
//     const cookieStore = await cookies();
//     const token = cookieStore.get("authToken")?.value;

//     if (!token) {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized. Please login." },
//         { status: 401 }
//       );
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const userId = decoded.userId;

//     if (!userId) {
//       return NextResponse.json(
//         { success: false, message: "Invalid authentication token." },
//         { status: 401 }
//       );
//     }

//     // 2. Get uploaded file
//     const formData = await request.formData();
//     const file = formData.get("resume");

//     if (!file || typeof file === "string") {
//       return NextResponse.json(
//         { success: false, message: "Resume file is required." },
//         { status: 400 }
//       );
//     }

//     // 3. Validate PDF
//     // if (
//     //   file.type !== "application/pdf" ||
//     //   !file.name.toLowerCase().endsWith(".pdf") || !file.name.toLowerCase().endsWith(".docx")
//     // ) {
//     //   return NextResponse.json(
//     //     { success: false, message: "Only PDF files are allowed." },
//     //     { status: 400 }
//     //   );
//     // }

//     // 4. File size validation (5 MB)
//     const MAX_SIZE = 5 * 1024 * 1024;

//     if (file.size > MAX_SIZE) {
//       return NextResponse.json(
//         { success: false, message: "Resume size must be below 5 MB." },
//         { status: 400 }
//       );
//     }

//     await connectDB();

//     // 5. Verify user exists
//     const user = await User.findById(userId);

//     if (!user) {
//       return NextResponse.json(
//         { success: false, message: "User not found." },
//         { status: 404 }
//       );
//     }

//     // 6. Prepare S3 key
//     const buffer = Buffer.from(await file.arrayBuffer());

//     const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

//     const key = `resumes/${userId}/${Date.now()}-${randomUUID()}-${safeFileName}`;

//     // 7. Upload to S3
//     const s3Key = await uploadToS3({
//       buffer,
//       key,
//       contentType: "application/pdf",
//     });

    

//     // 8. Save resume in MongoDB
//     user.resumes.push({
//       name: file.name,
//       s3Key,
//       uploadedAt: new Date(),
//     });

//     await user.save();

//     // 9. Response
//     return NextResponse.json(
//       {
//         success: true,
//         message: "Resume uploaded successfully.",
//         resume: user.resumes[user.resumes.length - 1],
//       },
//       { status: 201 }
//     );

//   } catch (error) {
//     console.error("Resume Upload Error:", error);

//     if (
//       error.name === "JsonWebTokenError" ||
//       error.name === "TokenExpiredError"
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid or expired token." },
//         { status: 401 }
//       );
//     }

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Failed to upload resume.",
//       },
//       { status: 500 }
//     );
//   }
// }



export async function POST(request) {
  try {
    // 1. Authenticate user
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId;

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Invalid authentication token." },
        { status: 401 }
      );
    }

    // 2. Get uploaded file
    const formData = await request.formData();
    const file = formData.get("resume");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { success: false, message: "Resume file is required." },
        { status: 400 }
      );
    }

    // 3. Validate file
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: "Only PDF and DOCX files are allowed." },
        { status: 400 }
      );
    }

    // 4. File size validation (5 MB)
    const MAX_SIZE = 5 * 1024 * 1024;

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, message: "Resume size must be below 5 MB." },
        { status: 400 }
      );
    }

    await connectDB();

    // 5. Verify user
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    // 6. Prepare S3 key
    const buffer = Buffer.from(await file.arrayBuffer());

    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    const key = `resumes/${userId}/${Date.now()}-${randomUUID()}-${safeFileName}`;

    // 7. Upload to S3
    const s3Key = await uploadToS3({
      buffer,
      key,
      contentType: file.type,
    });

    // 9. Save resume in MongoDB
    user.resumes.push({
      name: file.name,
      s3Key,
      preintelId: null,
      uploadedAt: new Date(),
    });

    await user.save();

    // Get newly saved resume
    const savedResume = user.resumes[user.resumes.length - 1];

    // 10. Upload resume to PreIntel
    const preIntelResponse = await uploadResumeToPreIntel({
      candidate_id: userId,
      resume: savedResume,
    });

    // 11. Extract PreIntel document ID
    const preIntelDocumentId =
      preIntelResponse?.data?.storage?.document_id;

    if (!preIntelDocumentId) {
      throw new Error(
        "PreIntel document ID not received from API."
      );
    }

    // 12. Update preintelId in the exact resume document
    const updatedUser = await User.findOneAndUpdate(
      {
        _id: userId,
        "resumes._id": savedResume._id,
      },
      {
        $set: {
          "resumes.$.preintelId": String(preIntelDocumentId),
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      throw new Error(
        "Failed to save PreIntel document ID in user profile."
      );
    }

    // Get updated resume
    const updatedResume = updatedUser.resumes.id(savedResume._id);

    if (!updatedResume?.preintelId) {
      throw new Error(
        "PreIntel ID was not persisted in MongoDB."
      );
    }

    console.log("Resume uploaded successfully:", {
      resumeId: updatedResume._id,
      preintelId: updatedResume.preintelId,
    });

    // 13. Final response
    return NextResponse.json(
      {
        success: true,
        message: "Resume uploaded and processed successfully.",
        resume: updatedResume,
        preIntel: {
          documentId: updatedResume.preintelId,
        },
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Resume Upload Error:", error);

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired token.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to upload resume.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    await connectDB();

    // Authentication
    const token = req.cookies.get("authToken")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId;

    // Fetch user resumes
    const user = await User.findById(userId).select("resumes");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Resumes fetched successfully",
        resumes: user.resumes || [],
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("GET RESUMES ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch resumes" },
      { status: 500 }
    );
  }
}


export async function DELETE(req) {
    try {
        await connectDB();

        const token = req.cookies.get("authToken")?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, message: "Unauthorized access" },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.userId;

        const { resumeId } = await req.json();

        if (!resumeId) {
            return NextResponse.json(
                { success: false, message: "Resume ID is required" },
                { status: 400 }
            );
        }

        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        const resume = user.resumes.id(resumeId);

        if (!resume) {
            return NextResponse.json(
                { success: false, message: "Resume not found" },
                { status: 404 }
            );
        }

        // Delete from S3
        // await deleteFromS3(resume.s3Key);

        // Remove from MongoDB
        user.resumes.pull(resumeId);
        await user.save();

        return NextResponse.json({
            success: true,
            message: "Resume deleted successfully",
            resumeId
        });

    } catch (error) {
        console.error("DELETE RESUME ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to delete resume"
            },
            { status: 500 }
        );
    }
}
