import { NextResponse } from 'next/server';
import { getCards, saveCard, getSafety } from '@/lib/db';
import { orderLasoCard } from '@/lib/locus';

export async function GET() {
    const cards = await getCards();
    return NextResponse.json(cards);
}

export async function POST(req: Request) {
    const { amount, label } = await req.json();
    const apiKey = process.env.VITE_LOCUS_API_KEY!;

    const safety = await getSafety();
    if (!safety.armed) {
        return NextResponse.json({ error: 'PROVISIONING BLOCKED: Agents are currently FROZEN by safety governance.' }, { status: 403 });
    }

    if (!apiKey) {
        return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    try {
        // In a real scenario, this would call Laso. 
        // For the pilot, we simulate the card details if the API call is skipped or pending.
        const cardData = await orderLasoCard(apiKey, amount, label);

        const newCard = {
            id: cardData.id || `CARD-${Math.floor(Math.random() * 10000)}`,
            label,
            amount,
            number: cardData.number || '4291 0000 0000 1234',
            cvv: cardData.cvv || '123',
            exp: cardData.exp || '12/26',
            createdAt: new Date().toISOString()
        };

        await saveCard(newCard);
        return NextResponse.json(newCard);
    } catch (error: any) {
        console.error('CARD PROVISIONING ERROR:', error.response?.data || error.message);
        return NextResponse.json({
            error: 'Locus API Failure',
            details: error.response?.data || error.message
        }, { status: 502 });
    }
}
