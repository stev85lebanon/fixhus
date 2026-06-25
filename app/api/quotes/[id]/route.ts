import { NextResponse } from "next/server";
import client from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { status } = await request.json();

  const { id } = await params;

  await client.connect();

  const db = client.db("fixhus");

 let updateData = {};

 if (status === "new") {
  updateData = {
    status: "new",
  };
}
if (status === "contacted") {
  updateData = {
    status: "contacted",
    contactedAt: new Date(),
  };
}

if (status === "completed") {
  updateData = {
    status: "completed",
    completedAt: new Date(),
  };
}

await db.collection("quote_requests").updateOne(
  { _id: new ObjectId(id) },
  {
    $set: updateData,
  }
);

  return NextResponse.json({
    success: true,
  });
}