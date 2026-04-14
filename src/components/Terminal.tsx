import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Shield, CreditCard, ShoppingCart, Loader2, Play, CheckCircle, AlertTriangle, Send } from 'lucide-react';

interface TerminalProps {
    logs: string[];
}

const Terminal: React.FC<TerminalProps> = ({ logs }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="bg-black/80 rounded-xl border border-white/10 p-4 font-mono text-sm h-[400px] overflow-y-auto" ref={scrollRef}>
            <div className="flex items-center gap-2 mb-4 text-emerald-500/80 border-bottom border-white/5 pb-2">
                <TerminalIcon size={14} />
                <span className="text-[10px] uppercase tracking-widest font-bold">Agent Runtime Logs</span>
            </div>
            {logs.map((log, index) => (
                <div key={index} className="mb-1 flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                    <span className="text-white/20">
                        [{mounted ? new Date().toLocaleTimeString([], { hour12: false }) : '--:--:--'}]
                    </span>
                    <span className={log.includes('ERROR') ? 'text-rose-400' : log.includes('SUCCESS') ? 'text-emerald-400' : 'text-white/80'}>
                        {log}
                    </span>
                </div>
            ))}
            <div className="w-2 h-4 bg-emerald-500/50 animate-pulse inline-block ml-1"></div>
        </div>
    );
};

export default Terminal;
