import { NextRequest, NextResponse } from "next/server";
import { sendBookingNotification } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, phone, email, roomType, moveInDate } = body;

    if (!fullName || !phone || !email || !roomType || !moveInDate) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    await sendBookingNotification({
      fullName,
      phone,
      email,
      roomType,
      moveInDate,
    });

    return NextResponse.json(
      { message: "Booking request received" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Failed to process booking" },
      { status: 500 }
    );
  }
}
