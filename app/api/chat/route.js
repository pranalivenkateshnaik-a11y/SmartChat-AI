
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { messages } = await request.json();

    return NextResponse.json({
      reply: "Your backend API is working successfully!"
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
