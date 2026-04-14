import { NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/locus';

export async function POST(req: Request) {
    const { amount } = await req.json();
    const apiKey = process.env.VITE_LOCUS_API_KEY!;

    if (!apiKey) {
        return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    try {
        const origin = new URL(req.url).origin;
        const session = await createCheckoutSession(apiKey, amount, `Wallet Top-up: ${amount} USDC`, origin);
        return NextResponse.json({ url: session.url });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
