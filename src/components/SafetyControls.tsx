'use client';

import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, Zap, MinusCircle } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';

export default function SafetyControls() {
    const [safety, setSafety] = useState<{ armed: boolean, dailyLimit: number }>({ armed: true, dailyLimit: 500 });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch('/api/safety');
                const data = await res.json();
                setSafety(data);
            } catch (e) {}
        };
        load();
    }, []);

    const toggleSafety = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/safety', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ armed: !safety.armed })
            });
            const data = await res.json();
            setSafety(data);
        } catch (e) {}
        setLoading(false);
    };

    const safetyActive = safety.armed;

    return (
        <Card variant="glass" padding="lg" className="mb-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] -mr-16 -mt-16 rounded-full group-hover:bg-emerald-500/10 transition-colors"></div>
            
            <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${safetyActive ? 'bg-emerald-500/10 text-emerald-500 shadow-lg shadow-emerald-500/10' : 'bg-rose-500/10 text-rose-500 shadow-lg shadow-rose-500/10'}`}>
                        {safetyActive ? <ShieldCheck size={28} /> : <ShieldAlert size={28} />}
                    </div>
                    <div>
                        <h3 className="font-bold text-xl tracking-tight">Safety Dashboard</h3>
                        <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">Global Spending Guard</p>
                    </div>
                </div>

                <Button
                    onClick={toggleSafety}
                    loading={loading}
                    variant={safetyActive ? 'outline' : 'destructive'}
                    className={`h-10 border-white/10 ${safetyActive ? 'text-emerald-400 hover:text-emerald-300' : ''}`}
                >
                    {safetyActive ? 'DEACTIVATE' : 'ARM AGENTS'}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                <div className="p-5 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.2em] font-black mb-3">
                        <Zap size={12} className="text-primary" /> Daily Burn Limit
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-black text-glow">${safety.dailyLimit}</span>
                        <span className="text-[10px] text-white/20 mb-1.5 font-bold tracking-widest">USDC</span>
                    </div>
                </div>

                <div className="p-5 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.2em] font-black mb-3">
                        <MinusCircle size={12} className="text-amber-500" /> Tx Risk Score
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-glow text-emerald-500">LOW</span>
                        <Badge variant="success" size="sm" className="bg-emerald-500/10 border-none">Verified</Badge>
                    </div>
                </div>
            </div>
        </Card>
    );
}
