import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    // Call the IP API server-side
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    console.log(data)
    return NextResponse.json({ country: data.country_name });
  } catch (err) {
    console.log(err)
    return NextResponse.json({ country: null });
  }
}
