
import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const { email, password, username, displayName } = await request.json();

    if (!email || !password || !username || !displayName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email },
          { username: username }
        ]
      }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email or username already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        username,
        displayName,
        xp: 0,
        level: 1,
        currentStreak: 0,
        longestStreak: 0,
        lastLogin: new Date(),
        stats: {
          create: {
            totalXp: 0,
            questionsAnswered: 0,
            questionsCorrect: 0,
            accuracyRate: 0.0,
            totalStudyTime: 0,
            lessonsCompleted: 0
          }
        }
      }
    });

    // Remove password hash from response
    const { passwordHash: _, ...userResponse } = user;

    return NextResponse.json({ 
      message: "User created successfully", 
      user: userResponse 
    });

  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
