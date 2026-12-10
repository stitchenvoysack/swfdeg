// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello, world!" });
}