import { NextResponse } from 'next/server';
import { getSafety, saveSafety } from '@/lib/db';

export async function GET() {
    const safety = await getSafety();
    return NextResponse.json(safety);
}

export async function POST(req: Request) {
    const { armed, dailyLimit } = await req.json();
    const safety = await getSafety();

    const updated = {
        ...safety,
        armed: armed !== undefined ? armed : safety.armed,
        dailyLimit: dailyLimit !== undefined ? dailyLimit : safety.dailyLimit
    };

    await saveSafety(updated);
    return NextResponse.json(updated);
}
