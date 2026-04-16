import fs from 'fs/promises';
import path from 'path';
import { ConciergeTask } from '@/types/locus';

const DB_PATH = path.join(process.cwd(), 'data/missions.json');

const CARDS_PATH = path.join(process.cwd(), 'data/cards.json');

export async function getCards(): Promise<any[]> {
    try {
        const data = await fs.readFile(CARDS_PATH, 'utf-8');
        return JSON.parse(data);
    } catch {
        return [];
    }
}

export async function saveCard(card: any) {
    const cards = await getCards();
    cards.push(card);
    await fs.mkdir(path.dirname(CARDS_PATH), { recursive: true });
    await fs.writeFile(CARDS_PATH, JSON.stringify(cards, null, 2));
}

export async function getMissions(): Promise<ConciergeTask[]> {
    try {
        const data = await fs.readFile(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch {
        return [];
    }
}

export async function saveMission(mission: ConciergeTask) {
    const missions = await getMissions();
    const index = missions.findIndex(m => m.id === mission.id);
    if (index >= 0) {
        missions[index] = mission;
    } else {
        missions.push(mission);
    }
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(missions, null, 2));
}

export async function updateMissionStatus(id: string, status: ConciergeTask['status'], step: string) {
    const missions = await getMissions();
    const mission = missions.find(m => m.id === id);
    if (mission) {
        mission.status = status;
        mission.steps.push(step);
        await saveMission(mission);
    }
}

export async function getSafety() {
    try {
        const data = await fs.readFile(path.join(process.cwd(), 'data', 'safety.json'), 'utf-8');
        return JSON.parse(data);
    } catch {
        return { armed: true, dailyLimit: 500, spentToday: 0 };
    }
}

export async function saveSafety(safety: any) {
    await fs.mkdir(path.join(process.cwd(), 'data'), { recursive: true });
    await fs.writeFile(path.join(process.cwd(), 'data', 'safety.json'), JSON.stringify(safety, null, 2));
}
