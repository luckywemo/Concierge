import axios from 'axios';

const getBaseUrl = (apiKey: string) => {
    return apiKey.startsWith('claw_dev_')
        ? 'https://beta-api.paywithlocus.com/api/v1'
        : 'https://api.paywithlocus.com/api/v1';
};

export const getLocusClient = (apiKey: string) => {
    return axios.create({
        baseURL: getBaseUrl(apiKey),
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
    });
};

// Checkout
export const createCheckoutSession = async (apiKey: string, amount: number, memo: string, origin?: string) => {
    const client = getLocusClient(apiKey);
    const redirectOrigin = origin || 'http://localhost:3000';
    const response = await client.post('/checkout/sessions', {
        amount,
        currency: 'USDC',
        memo,
        success_url: `${redirectOrigin}/success`,
        cancel_url: `${redirectOrigin}/cancel`,
    });
    return response.data;
};

// Laso Finance (x402)
export const orderLasoCard = async (apiKey: string, amount: number, label: string) => {
    const client = getLocusClient(apiKey);
    const response = await client.post('/x402/laso-get-card', {
        amount,
        label,
        type: 'VIRTUAL_DEBIT',
    });
    return response.data;
};

// Heartbeat & Status
export const getAgentStatus = async (apiKey: string) => {
    const client = getLocusClient(apiKey);
    const response = await client.get('/status');
    return response.data;
};
