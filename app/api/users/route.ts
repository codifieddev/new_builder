import { connectDB } from "@/lib/db";
import { User } from "@/models/user.schema";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const users = await User.find();
  return NextResponse.json({ users }, { status: 200 });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const { name, email, password, isGlobalAdmin } = body;

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email or Password is Required" },
      { status: 400 }
    );
  }
}
