import { NextResponse } from "next/server";
import client from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    await client.connect();

    const db = client.db("fixhus");

    await db.collection("quote_requests").insertOne({
      ...data,
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}