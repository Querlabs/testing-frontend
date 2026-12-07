
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/app/lib/mongodb";
import User from "@/app/model/user";


export async function POST(req) {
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

        // Request Body
        const { title, jd_text } = await req.json();

        if (!jd_text?.trim()) {
            return NextResponse.json(
                { success: false, message: "JD text is required" },
                { status: 400 }
            );
        }

        // Find User
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        // Save JD in MongoDB
        user.jobDescriptions.push({
            title: title?.trim() || "Untitled JD",
            jd_text: jd_text.trim(),
            createdAt: new Date(),
            preintelStatus: "pending",
        });

        await user.save();

        const savedJD =
            user.jobDescriptions[user.jobDescriptions.length - 1];

        // Send JD to PreIntel
        let preintelStatus = "failed";
        let preintelResponse = null;

        try {
            const jdResponse = await fetch(
                "https://preintel.querlabs.com/api/v1/jd/analyze",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        jd_text: jd_text.trim(),
                        candidate_id: String(user._id),
                    }),
                }
            );

            preintelResponse = await jdResponse.json();

            if (jdResponse.ok) {
                preintelStatus = "success";
            }

        } catch (error) {
            console.error("PreIntel JD Error:", error);
        }

        // Update PreIntel status
        savedJD.preintelStatus = preintelStatus;
        await user.save(); 

        return NextResponse.json(
            {
                success: true,
                message: "JD saved successfully",
                jd: savedJD,
                preintelStatus,
                preintelResponse,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("JD Upload Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to save JD",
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

        // Fetch user JDs
        const user = await User.findById(userId).select("jobDescriptions");

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Job descriptions fetched successfully",
                jds: user.jobDescriptions || [],
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("GET JDS ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch job descriptions",
            },
            { status: 500 }
        );
    }
}



export async function DELETE(req) {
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

        // Request body
        const { jdId } = await req.json();

        if (!jdId) {
            return NextResponse.json(
                { success: false, message: "JD ID is required" },
                { status: 400 }
            );
        }

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        // Find JD inside user's own collection
        const jd = user.jobDescriptions.id(jdId);

        if (!jd) {
            return NextResponse.json(
                { success: false, message: "Job description not found" },
                { status: 404 }
            );
        }

        // Remove JD
        user.jobDescriptions.pull(jdId);
        await user.save();

        return NextResponse.json(
            {
                success: true,
                message: "Job description deleted successfully",
                jdId,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("DELETE JD ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to delete job description",
            },
            { status: 500 }
        );
    }
}
