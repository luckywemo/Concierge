'use client';

import React, { useState, useEffect } from 'react';
import { Shield, CreditCard, Search, LayoutDashboard, Settings, Info, Github, User, LogOut } from 'lucide-react';
import Terminal from '@/components/Terminal';
import OrderForm from '@/components/OrderForm';
import { ConciergeTask } from '@/types/locus';

export default function Home() {
  const [tasks, setTasks] = useState<ConciergeTask[]>([]);
  const [activeTask, setActiveTask] = useState<ConciergeTask | null>(null);
  const [logs, setLogs] = useState<string[]>(['READY FOR MISSION INSTRUCTIONS...']);
  const [loading, setLoading] = useState(false);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleStartMission = async (data: { url: string; item: string; maxPrice: number }) => {
    setLoading(true);
    addLog(`INITIALIZING MISSION: BUY ${data.item.toUpperCase()}`);

    // Simulate flow
    setTimeout(() => {
      addLog('CALCULATING ESCROW: ITEM ($' + data.maxPrice + ') + FEE ($5.00)');
      addLog('GENERATING LOCUS CHECKOUT SESSION...');
    }, 1000);

    setTimeout(() => {
      addLog('USER PAYMENT CONFIRMED (tx: 0x82...1a)');
      addLog('CALLING LASO FINANCE VIA X402...');
    }, 3000);

    setTimeout(() => {
      addLog('SUCCESS: PROVISIONED $50 VIRTUAL CARD (x4291)');
      addLog('LAUNCHING BROWSER AGENT...');
    }, 5000);

    setTimeout(() => {
      addLog('NAVIGATING TO MERCHANT: ' + data.url);
      addLog('ITEM FOUND. ADDING TO CART...');
    }, 7000);

    setTimeout(() => {
      addLog('CHECKOUT DETECTED. ENTERING LASO CARD DETAILS...');
      addLog('PURCHASE SUCCESSFUL! SAVING RECEIPT...');
      setLoading(false);
      addLog('MISSION COMPLETE. MISSION ID: MISSION-' + Math.floor(Math.random() * 1000));
    }, 10000);
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0c] text-white selection:bg-indigo-500/30">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 p-8 flex flex-col gap-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Shield size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Concierge</h1>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <button className="flex items-center gap-3 p-3 bg-white/5 rounded-xl text-indigo-400 font-medium">
            <LayoutDashboard size={20} /> Mission Control
          </button>
          <button className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-white/40 transition-all">
            <CreditCard size={20} /> Card Manager
          </button>
          <button className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-white/40 transition-all">
            <Settings size={20} /> Agency Config
          </button>
        </nav>

        <div className="mt-auto pt-8 border-t border-white/5 flex flex-col gap-6">
          <div className="p-4 bg-white/5 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <User size={20} className="text-white/60" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold">Agent Locus</div>
              <div className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Active Status</div>
            </div>
            <LogOut size={16} className="text-white/20" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-12 overflow-y-auto">
        <header className="mb-12 flex justify-between items-start">
          <div>
            <h2 className="text-4xl font-bold mb-3 tracking-tight">Mission Control</h2>
            <p className="text-white/40 text-lg">Deploy agents with capital to the legacy web.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 text-sm font-medium">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              Base Mainnet
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 blur-[80px] -mr-32 -mt-32 rounded-full"></div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <Send size={20} className="text-indigo-400" />
                New Acquisition Mission
              </h3>
              <OrderForm onSubmit={handleStartMission} loading={loading} />
            </div>

            <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-3xl flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                <CreditCard size={24} />
              </div>
              <div className="flex-1">
                <div className="text-xs text-emerald-500/60 font-bold uppercase tracking-widest mb-1">Laso Finance Integration</div>
                <div className="text-white/80 font-medium">Auto-provisioning single-use virtual cards for every mission.</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Terminal logs={logs} />

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Total Managed Capital</div>
                <div className="text-2xl font-bold">$12,450.00 <span className="text-xs font-normal text-white/40 ml-1">USDC</span></div>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Active Missions</div>
                <div className="text-2xl font-bold text-indigo-400">{loading ? '1' : '0'} <span className="text-xs font-normal text-white/40 ml-1">Running</span></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
