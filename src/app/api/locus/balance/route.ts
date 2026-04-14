import { NextResponse } from 'next/server';
import { getLocusClient } from '@/lib/locus';

export async function GET() {
    const apiKey = process.env.VITE_LOCUS_API_KEY!;
    if (!apiKey) return NextResponse.json({ error: 'No API Key' }, { status: 500 });

    try {
        const client = getLocusClient(apiKey);
        const response = await client.get('/pay/balance');
        return NextResponse.json({ balance: response.data.data.amount });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
