import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const connected = !!apiKey && apiKey !== "your-anthropic-api-key" && apiKey.startsWith("sk-ant-");
  return NextResponse.json({ connected });
}
