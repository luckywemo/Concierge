'use client';

import React, { useState, useEffect } from 'react';
import { Shield, CreditCard, LayoutDashboard, Settings, User, LogOut, Send } from 'lucide-react';
import Terminal from '@/components/Terminal';
import OrderForm from '@/components/OrderForm';
import CardManager from '@/components/CardManager';
import { ConciergeTask } from '@/types/locus';

export default function Home() {
  const [view, setView] = useState<'dashboard' | 'cards'>('dashboard');
  const [logs, setLogs] = useState<string[]>(['READY FOR MISSION INSTRUCTIONS...']);
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await fetch('/api/locus/balance');
        const data = await res.json();
        if (data.balance) setBalance(data.balance);
      } catch (e) { }
    };
    fetchBalance();

    // Auto-refresh balance every 30s
    const interval = setInterval(fetchBalance, 30000);
    return () => clearInterval(interval);
  }, [loading]);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleTopUp = async () => {
    const amount = prompt('Enter amount to top up (USDC on Base):', '50');
    if (!amount) return;

    try {
      const res = await fetch('/api/locus/fund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const { url } = await res.json();
      if (url) window.open(url, '_blank');
    } catch (e) {
      alert('Top-up failed');
    }
  };

  const handleStartMission = async (data: { url: string; item: string; maxPrice: number }) => {
    setLoading(true);
    setLogs(['INITIALIZING MISSION: BUY ' + data.item.toUpperCase()]);

    try {
      const response = await fetch('/api/mission/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const { missionId, checkoutUrl, error } = await response.json();

      if (error) {
        addLog(`ERROR: ${error}`);
        setLoading(false);
        return;
      }

      addLog(`SUCCESS: MISSION CREATED [${missionId}]`);
      addLog(`REDIRECTING TO LOCUS CHECKOUT...`);

      if (checkoutUrl) {
        window.open(checkoutUrl, '_blank');
      }

      const poll = setInterval(async () => {
        const res = await fetch(`/api/mission?id=${missionId}`);
        const mission: ConciergeTask = await res.json();

        if (mission.steps && mission.steps.length > logs.length) {
          setLogs(mission.steps);
        }

        if (mission.status === 'completed' || mission.status === 'failed') {
          clearInterval(poll);
          setLoading(false);
        }
      }, 3000);

    } catch (err: any) {
      addLog(`CRITICAL ERROR: ${err.message}`);
      setLoading(false);
    }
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
          <button
            onClick={() => setView('dashboard')}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'dashboard' ? 'bg-white/5 text-indigo-400 font-medium' : 'text-white/40 hover:bg-white/5'}`}
          >
            <LayoutDashboard size={20} /> Mission Control
          </button>
          <button
            onClick={() => setView('cards')}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'cards' ? 'bg-white/5 text-indigo-400 font-medium' : 'text-white/40 hover:bg-white/5'}`}
          >
            <CreditCard size={20} /> Card Manager
          </button>
          <button className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-white/40 transition-all opacity-50 cursor-not-allowed">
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

      {/* Main Content */}
      <main className="flex-1 p-12 overflow-y-auto">
        {view === 'dashboard' ? (
          <>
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
              {/* Mission Input Section */}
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

              {/* Terminal & Stats Section */}
              <div className="flex flex-col gap-6">
                <Terminal logs={logs} />

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 p-5 rounded-2xl group flex justify-between items-center">
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Total Managed Capital</div>
                      <div className="text-2xl font-bold">{balance !== null ? `$${balance.toLocaleString()}` : '---.--'} <span className="text-xs font-normal text-white/40 ml-1">USDC</span></div>
                    </div>
                    <button
                      onClick={handleTopUp}
                      className="bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all text-[10px] font-black uppercase tracking-widest"
                    >
                      Top Up
                    </button>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Active Missions</div>
                    <div className="text-2xl font-bold text-indigo-400">{loading ? '1' : '0'} <span className="text-xs font-normal text-white/40 ml-1">Running</span></div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <CardManager />
        )}
      </main>
    </div>
  );
}
