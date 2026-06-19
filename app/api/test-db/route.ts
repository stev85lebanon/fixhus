import { NextResponse } from "next/server";
import client from "@/lib/mongodb";

export async function GET() {
  try {
    await client.connect();

    return NextResponse.json({
      success: true,
      message: "Connected to MongoDB",
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Connection failed",
      error,
    });
  }
}