import { NextResponse } from 'next/server'

import { TelemetryService } from '@/lib/ai/observability/telemetry.service'

export async function GET() {
  return NextResponse.json({
    success: true,

    metrics:
      TelemetryService.getMetrics(),

    events:
      TelemetryService.getEvents(),
  })
}