import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// Minimal debug logger for Cursor debug mode (writes NDJSON).
// Do NOT log secrets (passwords/tokens/api keys).
const LOG_PATH = '/home/adi/projects/Xmafat_web_site/.cursor/debug.log';

export async function GET() {
  // Quick sanity check that the route is reachable
  console.log('[DEBUG_LOG] GET /api/debug/log hit');
  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  try {
    console.log('[DEBUG_LOG] POST /api/debug/log hit');
    const body = await req.json();

    // Ensure parent directory exists
    await fs.mkdir(path.dirname(LOG_PATH), { recursive: true });

    await fs.appendFile(LOG_PATH, `${JSON.stringify(body)}\n`, 'utf8');
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[DEBUG_LOG] Failed to write debug log:', error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

