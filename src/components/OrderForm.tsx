import React, { useState } from 'react';
import { ShoppingCart, DollarSign, Globe, Send, Loader2 } from 'lucide-react';

interface OrderFormProps {
    onSubmit: (data: { url: string; item: string; maxPrice: number }) => void;
    loading: boolean;
}

const OrderForm: React.FC<OrderFormProps> = ({ onSubmit, loading }) => {
    const [url, setUrl] = useState('');
    const [item, setItem] = useState('');
    const [maxPrice, setMaxPrice] = useState(50);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ url, item, maxPrice });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Item Name / Description</label>
                    <div className="relative">
                        <ShoppingCart className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                        <input
                            required
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 pl-10 text-white placeholder:text-white/20 focus:border-indigo-500/50 focus:outline-none transition-all"
                            placeholder="e.g. Amazon $50 Gift Card"
                            value={item}
                            onChange={(e) => setItem(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Merchant URL</label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                        <input
                            required
                            type="url"
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 pl-10 text-white placeholder:text-white/20 focus:border-indigo-500/50 focus:outline-none transition-all"
                            placeholder="https://amazon.com/..."
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Max Price (USDC)</label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                        <input
                            required
                            type="number"
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 pl-10 text-white placeholder:text-white/20 focus:border-indigo-500/50 focus:outline-none transition-all"
                            placeholder="50"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                        />
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold p-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
            >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                Authorize & Execute Mission
            </button>
        </form>
    );
};

export default OrderForm;
