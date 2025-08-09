import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User, { IUser } from "@/models/User";
import connectDB from "@/lib/mongodb";
import { signToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    const user = (await User.findOne({ email })) as IUser | null;

    if (!user) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 400 });
    }

    const token = signToken({ id: user._id.toString(), role: user.role });

    const response = NextResponse.json({ token, role: user.role });
    response.cookies.set("token", token, { httpOnly: true });
    return response;
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
