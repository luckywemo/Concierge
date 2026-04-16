export interface LocusCard {
    id: string;
    last4: string;
    exp_month: number;
    exp_year: number;
    cvv: string;
    number: string;
    status: 'active' | 'frozen' | 'closed';
    balance: number;
}

export interface ConciergeTask {
    id: string;
    url: string;
    item: string;
    description: string;
    maxPrice: number;
    status: 'funding' | 'provisioning' | 'executing' | 'completed' | 'failed';
    steps: string[];
    thoughts?: string[];
    cardId?: string;
    receiptUrl?: string;
}
