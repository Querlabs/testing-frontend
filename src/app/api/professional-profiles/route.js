
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import connectDB from "@/app/lib/mongodb";
import User from "@/app/model/user";
// Authentication
async function getAuthenticatedUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;

    if (!token) {
      console.error("Authentication Error: authToken cookie not found");
      return null;
    }

    if (!process.env.JWT_SECRET) {
      console.error("Authentication Error: JWT_SECRET missing");
      return null;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userId = decoded?.userId ?? decoded?.id ?? decoded?._id;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      console.error("Authentication Error: Invalid user ID");
      return null;
    }

    return userId;
  } catch (error) {
    console.error("Authentication Error:", error.message);
    return null;
  }
}

// GET - Fetch professional profiles
export async function GET() {
  try {
    await connectDB();

    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const dbUser = await User.findById(userId)
      .select("professionalProfiles")
      .lean();

    if (!dbUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      professionalProfiles: dbUser.professionalProfiles || [],
    });
  } catch (error) {
    console.error("GET Professional Profiles Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch profiles" },
      { status: 500 }
    );
  }
}

// POST - Save/Update professional profiles
export async function POST(req) {
  try {
    await connectDB();

    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { professionalProfiles } = body;

    if (!Array.isArray(professionalProfiles)) {
      return NextResponse.json(
        { success: false, message: "Invalid profiles data" },
        { status: 400 }
      );
    }

    const cleanedProfiles = professionalProfiles
      .filter(
        (profile) =>
          typeof profile.platform === "string" &&
          typeof profile.url === "string" &&
          profile.platform.trim() &&
          profile.url.trim()
      )
      .map((profile) => ({
        platform: profile.platform.trim(),
        url: profile.url.trim(),
      }));

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          professionalProfiles: cleanedProfiles,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("professionalProfiles");

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Professional profiles saved successfully",
      professionalProfiles: updatedUser.professionalProfiles,
    });
  } catch (error) {
    console.error("POST Professional Profiles Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to save profiles" },
      { status: 500 }
    );
  }
}

// DELETE - Remove all professional profiles
export async function DELETE() {
  try {
    await connectDB();

    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          professionalProfiles: [],
        },
      },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Professional profiles deleted successfully",
    });
  } catch (error) {
    console.error("DELETE Professional Profiles Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete profiles" },
      { status: 500 }
    );
  }
}
