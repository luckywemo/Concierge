import React, { useState } from 'react';
import { Send, ShoppingCart, Globe, DollarSign, ShieldCheck } from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';

interface OrderFormProps {
    onSubmit: (data: { url: string; item: string; maxPrice: number }) => void;
    loading: boolean;
}

const OrderForm: React.FC<OrderFormProps> = ({ onSubmit, loading }) => {
    const [url, setUrl] = useState('');
    const [item, setItem] = useState('');
    const [maxPrice, setMaxPrice] = useState(100);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ url, item, maxPrice });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
                <Input
                    label="Item Description"
                    placeholder="e.g. Sony WH-1000XM5"
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                    required
                />
                
                <Input
                    label="Target Acquisition URL"
                    placeholder="https://amazon.com/dp/B0..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    type="url"
                />

                <Input
                    label="Maximum Budget (USDC)"
                    type="number"
                    placeholder="100"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    required
                />
            </div>

            <div className="pt-4">
                <Button
                    type="submit"
                    loading={loading}
                    variant="primary"
                    className="w-full h-14 text-base"
                >
                    <Send size={18} className="mr-2" />
                    Initialize Purchase Mission
                </Button>
                
                <p className="mt-4 text-[10px] text-center text-white/30 uppercase tracking-[0.15em] flex items-center justify-center gap-2">
                    <ShieldCheck size={12} className="text-emerald-500/50" />
                    Agent will execute with JIT virtual capital on Base Mainnet
                </p>
            </div>
        </form>
    );
};

export default OrderForm;
