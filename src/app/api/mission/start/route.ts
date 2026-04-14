import { NextResponse } from 'next/server';
import { saveMission } from '@/lib/db';
import { createCheckoutSession } from '@/lib/locus';
import { ConciergeTask } from '@/types/locus';

export async function POST(req: Request) {
    const { url, item, maxPrice } = await req.json();
    const apiKey = process.env.VITE_LOCUS_API_KEY!;

    if (!apiKey) {
        return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const missionId = `MISSION-${Math.floor(Math.random() * 10000)}`;

    const mission: ConciergeTask = {
        id: missionId,
        url,
        item,
        description: item,
        maxPrice,
        status: 'funding',
        steps: [`INITIALIZING MISSION: BUY ${item.toUpperCase()}`]
    };

    try {
        const origin = new URL(req.url).origin;
        // 1. Create Checkout Session
        const session = await createCheckoutSession(apiKey, maxPrice + 5, `Concierge: ${item}`, origin);
        mission.steps.push(`GENERATING LOCUS CHECKOUT SESSION: ${session.id}`);

        await saveMission(mission);

        return NextResponse.json({
            missionId,
            checkoutUrl: session.url // In a real scenario, Locus returns a session url
        });
    } catch (error: any) {
        console.error('MISSION START ERROR:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
