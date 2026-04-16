import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';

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
        <Card variant="glass-darker" padding="none" className="font-mono text-sm h-[400px] flex flex-col overflow-hidden border-white/5 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black text-emerald-500/80">Agent Runtime Logs</span>
                </div>
                <Badge variant="outline" size="sm" className="opacity-50">v1.2.0-secure</Badge>
            </div>

            {/* Logs Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-2 scrollbar-thin" ref={scrollRef}>
                {logs.map((log, index) => {
                    const isError = log.includes('ERROR');
                    const isSuccess = log.includes('SUCCESS');
                    const isAction = log.includes('INITIALIZING') || log.includes('REDIRECTING');

                    return (
                        <div key={index} className="flex gap-4 animate-in fade-in slide-in-from-left-2 duration-500">
                            <span className="text-white/20 shrink-0 text-[10px] mt-0.5">
                                {mounted ? new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '--:--:--'}
                            </span>
                            <span className={`
                                leading-relaxed
                                ${isError ? 'text-rose-400 font-bold' : ''} 
                                ${isSuccess ? 'text-emerald-400 font-bold' : ''} 
                                ${isAction ? 'text-indigo-400' : 'text-white/70'}
                            `}>
                                {log}
                            </span>
                        </div>
                    );
                })}
                <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-4 bg-emerald-500/50 animate-pulse" />
                    <span className="text-white/20 text-[10px] animate-pulse">Awaiting instructions...</span>
                </div>
            </div>
        </Card>
    );
};

export default Terminal;
