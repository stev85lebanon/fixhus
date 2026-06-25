import { NextResponse } from "next/server";
import client from "@/lib/mongodb";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    await client.connect();

    const db = client.db("fixhus");

    const quotes = await db
      .collection("quote_requests")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(quotes);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    await client.connect();

    const db = client.db("fixhus");

    await db.collection("quote_requests").insertOne({
      ...data,
      status: "new",
      createdAt: new Date(),
    });

    await resend.emails.send({
      from: "FixHus <onboarding@resend.dev>",
      to: ["mostafaljamal@outlook.com"],
      subject: `New ${data.service} Request`,
      html: `
        <h1>New FixHus Lead</h1>
        <p>Name: ${data.name}</p>
        <p>Email: ${data.email}</p>
        <p>Phone: ${data.phone}</p>
        <p>Service: ${data.service}</p>
        <p>Description: ${data.description}</p>
      `,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}