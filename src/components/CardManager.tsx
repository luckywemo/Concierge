import React, { useState, useEffect } from 'react';
import { CreditCard, Plus, Copy, ShieldCheck, Lock, CreditCard as CardIcon } from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';
import Card from './ui/Card';
import Badge from './ui/Badge';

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

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        // Could add a toast here
    };

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-bold mb-3 tracking-tight text-glow">Virtual Cards</h2>
                    <p className="text-white/40 text-lg">Provision and manage temporary capital instantly.</p>
                </div>
                <Badge variant="primary" size="md" className="py-2 px-4 rounded-xl">
                    <ShieldCheck size={14} className="mr-2" /> Secure JIT Provisioning
                </Badge>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Order Card Form */}
                <Card variant="glass" padding="lg" className="h-fit relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 rounded-full"></div>
                    
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                        <Plus size={20} className="text-primary" />
                        Provision New Card
                    </h3>
                    
                    <form onSubmit={handleOrderCard} className="space-y-6">
                        <Input
                            label="Purpose Label"
                            placeholder="e.g. OpenAI Subscription"
                            value={label}
                            onChange={(e) => setLabel(e.target.value)}
                            required
                        />
                        <Input
                            label="Amount (USDC)"
                            type="number"
                            placeholder="50"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            required
                        />
                        <Button
                            type="submit"
                            loading={loading}
                            className="w-full h-14"
                        >
                            <CardIcon size={20} className="mr-2" />
                            Generate Virtual Card
                        </Button>
                    </form>
                </Card>

                {/* Cards List */}
                <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {cards.map((card) => (
                        <Card key={card.id} variant="none" padding="none" className="group perspective-1000 border-none bg-transparent">
                            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 rounded-[2rem] p-8 shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-1 group-hover:border-primary/30 relative overflow-hidden">
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -mr-32 -mt-32 rounded-full transition-opacity group-hover:opacity-100 opacity-50"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/5 blur-[50px] -ml-16 -mb-16 rounded-full"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-12">
                                        <div className="flex flex-col gap-1">
                                            <Badge variant="outline" size="sm" className="w-fit mb-1 border-white/5 bg-white/5">Virtual Debit</Badge>
                                            <span className="text-xl font-bold tracking-tight">{card.label || 'Unnamed Card'}</span>
                                        </div>
                                        <div className="w-12 h-8 bg-gradient-to-br from-white/20 to-transparent rounded-lg flex items-center justify-center border border-white/10">
                                            <div className="w-8 h-8 rounded-full bg-white/10 blur-sm"></div>
                                        </div>
                                    </div>

                                    <div 
                                        className="font-mono text-2xl tracking-[0.2em] mb-10 text-white/90 drop-shadow-lg cursor-pointer hover:text-white transition-colors"
                                        onClick={() => copyToClipboard(card.number)}
                                    >
                                        {card.number.match(/.{1,4}/g)?.join(' ') || card.number}
                                    </div>

                                    <div className="flex justify-between items-end">
                                        <div className="flex gap-8">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30">Expiry</span>
                                                <span className="text-sm font-bold text-white/80">{card.exp || '12/26'}</span>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30">CVV</span>
                                                <span className="text-sm font-bold text-white/80">{card.cvv || '***'}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30">Available</span>
                                            <span className="text-2xl font-black text-glow text-primary">${card.amount || '0'}.00</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Glass Overlay line */}
                                <div className="absolute top-4 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                            </div>
                        </Card>
                    ))}

                    {cards.length === 0 && (
                        <div className="col-span-2 border-2 border-dashed border-white/5 rounded-[2.5rem] p-20 flex flex-col items-center justify-center text-white/20 gap-6 group hover:border-white/10 transition-colors">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                                <CardIcon size={32} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-xl text-white/40">No active virtual cards</p>
                                <p className="text-sm">Provision a card to begin missions.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CardManager;
