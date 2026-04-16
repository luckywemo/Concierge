'use client';

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  CreditCard, 
  LayoutDashboard, 
  Settings, 
  User, 
  LogOut, 
  Send, 
  Wallet, 
  Activity, 
  Globe,
  Plus,
  ArrowUpRight
} from 'lucide-react';
import Terminal from '@/components/Terminal';
import OrderForm from '@/components/OrderForm';
import CardManager from '@/components/CardManager';
import SafetyControls from '@/components/SafetyControls';
import MentalModel from '@/components/MentalModel';
import { ConciergeTask } from '@/types/locus';

// UI Components
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';

import Link from 'next/link';

export default function Home() {
  const [view, setView] = useState<'dashboard' | 'cards' | 'profile'>('dashboard');
  const [logs, setLogs] = useState<string[]>(['READY FOR MISSION INSTRUCTIONS...']);
  const [thoughts, setThoughts] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);
  
  // Modal states
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('50');

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await fetch('/api/locus/balance');
        const data = await res.json();
        if (data.balance) setBalance(data.balance);
      } catch (e) { }
    };
    fetchBalance();

    const interval = setInterval(fetchBalance, 30000);
    return () => clearInterval(interval);
  }, [loading]);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleTopUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTopUpOpen(false);
    
    try {
      const res = await fetch('/api/locus/fund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Number(topUpAmount) }),
      });
      const { url } = await res.json();
      if (url) window.open(url, '_blank');
    } catch (e) {
      // In a real app, use a custom Toast here
      alert('Top-up failed');
    }
  };

  const handleStartMission = async (data: { url: string; item: string; maxPrice: number }) => {
    setLoading(true);
    setLogs(['INITIALIZING MISSION: BUY ' + data.item.toUpperCase()]);
    setThoughts(['Analyzing acquisition request...', 'Setting up secure execution environment...']);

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

        if (mission.thoughts && mission.thoughts.length > thoughts.length) {
          setThoughts(mission.thoughts);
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
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30 font-sans">
      {/* Sidebar */}
      <aside className="w-80 border-r border-white/5 bg-muted/30 p-8 flex flex-col gap-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 opacity-20"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <Link href="/" className="flex flex-col gap-2 group">
            <div className="relative">
              <div className="p-2 bg-white/5 border border-white/10 rounded-2xl shadow-xl shadow-primary/5 transition-all group-hover:border-primary/20">
                <img 
                  src="/logo.png" 
                  alt="Concierge Logo" 
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 translate-x-1">
                <Badge variant="primary" size="sm" className="tracking-[0.2em] px-1.5 py-0.5 text-[7px] bg-primary shadow-lg shadow-primary/20 border-none">
                  V1
                </Badge>
              </div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 flex flex-col gap-3 relative z-10">
          <Button
            variant={view === 'dashboard' ? 'secondary' : 'ghost'}
            className={`justify-start h-12 px-4 gap-4 ${view === 'dashboard' ? 'bg-white/5 border border-white/10' : ''}`}
            onClick={() => setView('dashboard')}
          >
            <LayoutDashboard size={20} className={view === 'dashboard' ? 'text-primary' : 'text-foreground/40'} />
            <span className={view === 'dashboard' ? 'text-foreground' : 'text-foreground/60'}>Mission Control</span>
          </Button>
          
          <Button
            variant={view === 'cards' ? 'secondary' : 'ghost'}
            className={`justify-start h-12 px-4 gap-4 ${view === 'cards' ? 'bg-white/5 border border-white/10' : ''}`}
            onClick={() => setView('cards')}
          >
            <CreditCard size={20} className={view === 'cards' ? 'text-primary' : 'text-foreground/40'} />
            <span className={view === 'cards' ? 'text-foreground' : 'text-foreground/60'}>Card Vault</span>
          </Button>

          <Link href="/profile" className="contents">
            <Button
              variant="ghost"
              className="justify-start h-12 px-4 gap-4"
            >
              <User size={20} className="text-foreground/40" />
              <span className="text-foreground/60">User Profile</span>
            </Button>
          </Link>

          <Button
            variant="ghost"
            className="justify-start h-12 px-4 gap-4 opacity-40 cursor-not-allowed"
            disabled
          >
            <Settings size={20} className="text-foreground/40" />
            <span className="text-foreground/60">Agency Protocol</span>
          </Button>
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto pt-8 border-t border-white/5 flex flex-col gap-6 relative z-10">
          <Link href="/profile" className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center gap-4 hover:bg-white/[0.05] transition-colors cursor-pointer group">
            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-primary/30 transition-colors">
              <User size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate">Operator X-01</div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-emerald-500/80 font-black uppercase tracking-widest leading-none">Status: Linked</span>
              </div>
            </div>
            <LogOut size={16} className="text-foreground/20 hover:text-destructive transition-colors cursor-pointer" />
          </Link>
          
          <div className="flex flex-col gap-2">
            <Link href="/signin">
              <Button variant="outline" className="w-full text-xs font-black tracking-widest uppercase py-2 h-10 border-white/5 hover:border-primary/20">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-16 overflow-y-auto relative">
        <div className="max-w-7xl mx-auto">
          {view === 'dashboard' ? (
            <>
              <header className="mb-16 flex justify-between items-start animate-in fade-in slide-in-from-top-4 duration-700">
                <div>
                  <h2 className="text-5xl font-black mb-4 tracking-tighter text-glow leading-tight">Mission Control</h2>
                  <p className="text-primary/60 text-sm font-black uppercase tracking-[0.3em] mb-4 animate-in fade-in slide-in-from-left-4 duration-1000">
                    Autonomous procurement agents. Secure capital. Real-world execution.
                  </p>
                  <p className="text-foreground/40 text-xl max-w-2xl font-medium">Deploy Locus-vetted autonomous agents with digital capital to the legacy web infrastructure.</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="glass px-5 py-2.5 rounded-2xl flex items-center gap-3 text-sm font-bold border-white/10 shadow-xl">
                    <Globe size={16} className="text-primary animate-spin-[20s] transition-all" />
                    <span className="tracking-tight">Base Mainnet</span>
                    <Badge variant="success" size="sm" className="ml-2 bg-emerald-500/10">Active</Badge>
                  </div>
                </div>
              </header>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* Left Column: Input and Safety */}
                <div className="space-y-10">
                  <SafetyControls />

                  <Card variant="glass" padding="lg" className="relative group overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
                    <div className="flex items-center gap-3 mb-10">
                      <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                        <Plus size={20} />
                      </div>
                      <h3 className="text-2xl font-black tracking-tight">New Mission Deployment</h3>
                    </div>
                    <OrderForm onSubmit={handleStartMission} loading={loading} />
                  </Card>
                </div>

                {/* Right Column: Reasoning & Monitoring */}
                <div className="flex flex-col gap-10">
                  <MentalModel thoughts={thoughts} />
                  <Terminal logs={logs} />

                  <div className="grid grid-cols-2 gap-6">
                    <Card variant="glass" padding="md" className="group flex justify-between items-center hover:border-primary/20">
                      <div>
                        <div className="text-[10px] text-foreground/40 uppercase tracking-[0.2em] font-black mb-3">Total Capital Managed</div>
                        <div className="text-3xl font-black text-glow">
                          {balance !== null ? `$${balance.toLocaleString()}` : '---.--'} 
                          <span className="text-xs font-bold text-foreground/30 ml-2 tracking-widest">USDC</span>
                        </div>
                      </div>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setIsTopUpOpen(true)}
                        className="opacity-0 group-hover:opacity-100 transition-all p-2 rounded-xl"
                      >
                        <ArrowUpRight size={20} />
                      </Button>
                    </Card>
                    
                    <Card variant="glass" padding="md" className="hover:border-primary/20">
                      <div className="text-[10px] text-foreground/40 uppercase tracking-[0.2em] font-black mb-3">Active Operations</div>
                      <div className="flex items-end gap-3">
                        <div className="text-3xl font-black text-primary text-glow">{loading ? '1' : '0'}</div>
                        <div className="text-xs font-bold text-foreground/30 mb-1.5 tracking-widest uppercase">Executing</div>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <CardManager />
          )}
        </div>
      </main>

      {/* Modals */}
      <Modal 
        isOpen={isTopUpOpen} 
        onClose={() => setIsTopUpOpen(false)} 
        title="Fund Managed Capital"
      >
        <form onSubmit={handleTopUpSubmit} className="space-y-8">
          <p className="text-sm text-foreground/60 leading-relaxed">
            Specify the amount of USDC you'd like to fund for autonomous agent execution. Funds will be deposited to your vault on <strong>Base Mainnet</strong>.
          </p>
          
          <div className="p-6 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                <Wallet size={24} className="text-primary" />
              </div>
              <div>
                <div className="text-xs font-black text-foreground/30 uppercase tracking-[0.15em]">Network</div>
                <div className="text-sm font-bold">Base Mainnet</div>
              </div>
            </div>
            <Badge variant="success" size="sm">Online</Badge>
          </div>

          <Input
            label="Amount (USDC)"
            type="number"
            placeholder="50"
            value={topUpAmount}
            onChange={(e) => setTopUpAmount(e.target.value)}
            required
            autoFocus
          />
          
          <Button type="submit" className="w-full h-14">
            Proceed to Checkout
          </Button>
        </form>
      </Modal>

      {/* Global Background Glow */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vh] bg-primary/5 blur-[150px] -z-10 pointer-events-none rounded-full"></div>
      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vh] bg-accent/5 blur-[120px] -z-10 pointer-events-none rounded-full"></div>
    </div>
  );
}
