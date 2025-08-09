import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Get products error:", error);
    return NextResponse.json({ message: "Server error", detail: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    // read cookie (server-side helper)
    const token = (await cookies()).get("token")?.value;
    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const decoded = verifyToken(token);
    if (!decoded) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (decoded.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    const { name, price, description, image, category } = await req.json();
    if (!name || typeof price !== "number") {
      return NextResponse.json({ message: "name and numeric price required" }, { status: 400 });
    }

    const product = await Product.create({ name, price, description, image, category });
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error("Create product error:", error);
    return NextResponse.json({ message: "Server error", detail: error.message }, { status: 500 });
  }
}

