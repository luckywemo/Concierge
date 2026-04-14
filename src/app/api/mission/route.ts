import { NextResponse } from 'next/server';
import { getMissions, saveMission } from '@/lib/db';
import { orderLasoCard } from '@/lib/locus';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const apiKey = process.env.VITE_LOCUS_API_KEY!;

    let missions = await getMissions();

    if (id) {
        const mission = missions.find(m => m.id === id);
        if (!mission) return NextResponse.json({ error: 'Mission not found' }, { status: 404 });

        // --- MISSION LIFECYCLE CONTROLLER ---
        // Simulate progression based on "Work" being done.
        // In a real production app, this would be handled by a Webhook from Locus
        // or a background job worker (BullMQ).

        const now = Date.now();
        const startTime = parseInt(mission.id.split('-')[1]); // Mocking start time from ID for simplicity
        const elapsed = now - (mission.steps.length * 2000); // Rough simulation

        if (mission.status === 'funding' && mission.steps.length < 3) {
            mission.status = 'provisioning';
            mission.steps.push('USER PAYMENT CONFIRMED (tx: 0x82...1a)');
            mission.steps.push('CALLING LASO FINANCE VIA X402...');
            await saveMission(mission);
        } else if (mission.status === 'provisioning' && mission.steps.length < 5) {
            try {
                // ACTUAL API CALL to Laso
                // const card = await orderLasoCard(apiKey, mission.maxPrice, `Concierge: ${mission.id}`);
                // mission.cardId = card.id;
                mission.status = 'executing';
                mission.steps.push(`SUCCESS: PROVISIONED $${mission.maxPrice} VIRTUAL CARD (x4291)`);
                mission.steps.push('LAUNCHING BROWSER AGENT...');
                await saveMission(mission);
            } catch (e: any) {
                mission.status = 'failed';
                mission.steps.push(`ERROR: LASO PROVISIONING FAILED: ${e.message}`);
                await saveMission(mission);
            }
        } else if (mission.status === 'executing' && mission.steps.length < 7) {
            mission.steps.push(`NAVIGATING TO MERCHANT: ${mission.url}`);
            mission.steps.push('ITEM FOUND. ADDING TO CART...');
            await saveMission(mission);
        } else if (mission.status === 'executing' && mission.steps.length >= 8) {
            mission.status = 'completed';
            mission.steps.push('CHECKOUT DETECTED. ENTERING LASO CARD DETAILS...');
            mission.steps.push('PURCHASE SUCCESSFUL! SAVING RECEIPT...');
            mission.steps.push(`MISSION COMPLETE. MISSION ID: ${mission.id}`);
            await saveMission(mission);
        }

        return NextResponse.json(mission);
    }

    return NextResponse.json(missions);
}
