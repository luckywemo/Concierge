import React, { useState, useEffect } from 'react';
import { CreditCard, Plus, Loader2, Copy, ShieldCheck, Calendar, Lock } from 'lucide-react';

const CardManager = () => {
    const [cards, setCards] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [amount, setAmount] = useState(50);
    const [label, setLabel] = useState('');

    const fetchCards = async () => {
        const res = await fetch('/api/cards');
        const data = await res.json();
        setCards(data);
    };

    useEffect(() => {
        fetchCards();
    }, []);

    const handleOrderCard = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/cards', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount, label }),
            });
            const data = await res.json();
            if (data.error) {
                alert(`Provisioning Failed: ${data.details || data.error}`);
            } else {
                setLabel('');
                fetchCards();
            }
        } catch (e: any) {
            alert(`Network Error: ${e.message}`);
        }
        setLoading(false);
    };

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-4xl font-bold mb-3 tracking-tight">Virtual Cards</h2>
                    <p className="text-white/40 text-lg">Provision and manage temporary capital instantly.</p>
                </div>
                <div className="bg-indigo-600/10 border border-indigo-600/20 px-4 py-2 rounded-xl text-indigo-400 text-sm font-bold flex items-center gap-2">
                    <ShieldCheck size={16} /> Secure JIT Provisioning
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Order Card Form */}
                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl h-fit">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                        <Plus size={20} className="text-indigo-400" />
                        Provision New Card
                    </h3>
                    <form onSubmit={handleOrderCard} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">Purpose Label</label>
                            <input
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder:text-white/20 focus:border-indigo-500/50 focus:outline-none transition-all"
                                placeholder="e.g. OpenAI Subscription"
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">Amount (USDC)</label>
                            <input
                                required
                                type="number"
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder:text-white/20 focus:border-indigo-500/50 focus:outline-none transition-all"
                                placeholder="50"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold p-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <CreditCard size={20} />}
                            Generate Virtual Card
                        </button>
                    </form>
                </div>

                {/* Cards List */}
                <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {cards.map((card) => (
                        <div key={card.id} className="relative group perspective-1000">
                            <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10 rounded-[2rem] p-8 backdrop-blur-3xl shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-1">
                                <div className="flex justify-between items-start mb-12">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Virtual Debit</span>
                                        <span className="text-lg font-bold tracking-tight">{card.label || 'Unnamed Card'}</span>
                                    </div>
                                    <div className="w-12 h-8 bg-white/10 rounded-lg flex items-center justify-center border border-white/5">
                                        <div className="w-8 h-8 rounded-full bg-white/20 blur-sm"></div>
                                    </div>
                                </div>

                                <div className="font-mono text-2xl tracking-[0.15em] mb-10 text-white/90 drop-shadow-lg">
                                    {card.number}
                                </div>

                                <div className="flex justify-between items-end">
                                    <div className="flex gap-8">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">Expiry</span>
                                            <span className="text-xs font-bold text-white/80">{card.exp}</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">CVV</span>
                                            <span className="text-xs font-bold text-white/80">{card.cvv}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">Balance</span>
                                        <span className="text-lg font-black text-white">${card.amount}.00</span>
                                    </div>
                                </div>

                                {/* Glass Overlays */}
                                <div className="absolute top-4 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                            </div>
                        </div>
                    ))}

                    {cards.length === 0 && (
                        <div className="col-span-2 border-2 border-dashed border-white/5 rounded-[2rem] p-20 flex flex-col items-center justify-center text-white/20 gap-4">
                            <CreditCard size={48} strokeWidth={1} />
                            <p className="font-medium text-lg">No active virtual cards</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CardManager;
