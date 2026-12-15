import { NextResponse } from "next/server";
import type { HealthResponse } from "@api/health";

export function GET() {
  return NextResponse.json<HealthResponse>(
    {
      ok: true,
      service: "nextjs-project-template",
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
