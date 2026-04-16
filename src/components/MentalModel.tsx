'use client';

import React from 'react';
import { Brain, Sparkles, AlertCircle } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';

interface MentalModelProps {
    thoughts: string[];
}

export default function MentalModel({ thoughts }: MentalModelProps) {
    if (!thoughts || thoughts.length === 0) return null;

    return (
        <Card variant="glass" padding="lg" className="border-primary/10 shadow-lg shadow-primary/5 relative overflow-hidden group h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 rounded-full group-hover:bg-primary/10 transition-colors"></div>
            
            <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary/10 rounded-xl text-primary shadow-lg shadow-primary/5">
                        <Brain size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg tracking-tight">Agent Reasoning</h3>
                        <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">Mental Model Log</p>
                    </div>
                </div>
                <Badge variant="primary" size="sm" className="animate-pulse">
                    <Sparkles size={10} className="mr-1" /> Thinking
                </Badge>
            </div>

            <div className="space-y-4 relative z-10">
                <div className="space-y-4">
                    {thoughts.map((thought, i) => (
                        <div key={i} className="flex gap-4 group/thought animate-in fade-in slide-in-from-right-2 duration-500">
                            <div className="flex flex-col items-center">
                                <div className="w-2 h-2 rounded-full bg-primary/40 group-hover/thought:bg-primary shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-colors"></div>
                                <div className="w-[1px] bg-gradient-to-b from-primary/20 to-transparent flex-1 group-last:hidden mt-2"></div>
                            </div>
                            <div className="pb-2">
                                <p className="text-sm text-white/80 font-medium leading-relaxed italic group-hover/thought:text-white transition-colors">
                                    "{thought}"
                                </p>
                                {i === thoughts.length - 1 && (
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active Reasoning</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-[10px] text-white/20 relative z-10">
                <div className="flex items-center gap-2">
                    <Sparkles size={12} /> Probabilistic Logic Enabled
                </div>
                <div className="flex items-center gap-2">
                    <AlertCircle size={12} /> Trusted Execution
                </div>
            </div>
        </Card>
    );
}
