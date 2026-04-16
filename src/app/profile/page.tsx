'use client';

import React from 'react';
import Link from 'next/link';
import { 
  User, 
  Shield, 
  Key, 
  Wallet, 
  Settings, 
  ArrowLeft, 
  Bell, 
  Globe,
  Activity,
  CreditCard,
  LogOut
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';

export default function Profile() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 font-sans p-8 md:p-16 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-primary/5 blur-[150px] -z-10 pointer-events-none rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-accent/5 blur-[120px] -z-10 pointer-events-none rounded-full"></div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-6">
            <Link href="/">
              <Button variant="ghost" size="sm" className="p-2.5 rounded-xl border border-white/5 hover:border-primary/20">
                <ArrowLeft size={20} />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-glow mb-1">Operator Profile</h1>
              <p className="text-foreground/40 font-medium">Manage your autonomous execution protocols and security tiers.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="primary" size="sm" className="px-3 py-1 text-[10px] tracking-[0.2em] font-black uppercase">
              Access Tier: Sovereign
            </Badge>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: User Identity & Stats */}
          <div className="lg:col-span-4 space-y-8">
            <Card variant="glass" padding="lg" className="text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 rounded-full group-hover:bg-primary/10 transition-colors"></div>
              <div className="mb-6 relative inline-block">
                <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl relative z-10">
                  <User size={48} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-2xl flex items-center justify-center border-4 border-background z-20 shadow-lg">
                  <Shield size={14} className="text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-black mb-1">Operator X-01</h2>
              <p className="text-sm text-foreground/40 font-medium mb-6">operator@locus.sys</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
                  <div className="text-[10px] text-foreground/30 uppercase tracking-widest font-black mb-1">Missions</div>
                  <div className="text-xl font-black">124</div>
                </div>
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
                  <div className="text-[10px] text-foreground/30 uppercase tracking-widest font-black mb-1">Success Rate</div>
                  <div className="text-xl font-black text-emerald-500">98.2%</div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5 space-y-3">
                <Button variant="outline" className="w-full text-xs font-black tracking-widest uppercase border-white/5 hover:border-primary/20 h-11">
                  Edit Identity
                </Button>
                <Link href="/signin">
                  <Button variant="ghost" className="w-full text-xs font-black tracking-widest uppercase text-destructive/60 hover:text-destructive hover:bg-destructive/5 h-11">
                    <LogOut size={14} className="mr-2" /> Disconnect Protocol
                  </Button>
                </Link>
              </div>
            </Card>

            <Card variant="glass" padding="md" className="border-primary/10">
              <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                <Activity size={16} className="text-primary" /> Active Nodes
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Core Engine', status: 'Optimal', color: 'bg-emerald-500' },
                  { name: 'Locus Gateway', status: 'Online', color: 'bg-emerald-500' },
                  { name: 'Safety Guard', status: 'Active', color: 'bg-emerald-500' },
                  { name: 'Bridge Sync', status: 'Delayed', color: 'bg-amber-500' },
                ].map((node, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                    <span className="text-sm font-bold text-foreground/60">{node.name}</span>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">{node.status}</span>
                       <div className={`w-1.5 h-1.5 rounded-full ${node.color} animate-pulse`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Settings & Security */}
          <div className="lg:col-span-8 space-y-10">
            <section>
              <h2 className="text-xl font-black tracking-tight mb-6 flex items-center gap-3">
                <Settings size={20} className="text-primary" /> Protocol Settings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card variant="glass" padding="md" className="hover:border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-primary/10 rounded-xl text-primary">
                      <Bell size={18} />
                    </div>
                    <Badge variant="success" size="sm">Enabled</Badge>
                  </div>
                  <h4 className="font-bold mb-1">Execution Notifications</h4>
                  <p className="text-xs text-foreground/40 leading-relaxed">Receive real-time updates via push or email when agent steps are completed.</p>
                </Card>

                <Card variant="glass" padding="md" className="hover:border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-primary/10 rounded-xl text-primary">
                      <Globe size={18} />
                    </div>
                    <div className="text-[10px] text-foreground/30 font-black uppercase tracking-widest">UTC-8</div>
                  </div>
                  <h4 className="font-bold mb-1">Regional Protocols</h4>
                  <p className="text-xs text-foreground/40 leading-relaxed">Adjust execution windows and merchant search localization.</p>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-black tracking-tight mb-6 flex items-center gap-3">
                <Shield size={20} className="text-primary" /> Security & Capital
              </h2>
              <div className="space-y-6">
                 <Card variant="glass" padding="lg">
                    <div className="flex items-start justify-between mb-8">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                             <Key size={24} />
                          </div>
                          <div>
                             <h4 className="font-bold">Locus API Access</h4>
                             <p className="text-xs text-foreground/40">Secure key for programatic agent deployment.</p>
                          </div>
                       </div>
                       <Button variant="outline" size="sm" className="text-[10px] font-black uppercase tracking-widest border-white/5 py-1 h-9 px-4">Rotate Key</Button>
                    </div>
                    <div className="p-4 bg-muted/50 border border-white/10 rounded-2xl font-mono text-sm text-foreground/60 break-all flex items-center justify-between gap-4">
                        <span>sk_live_v1_••••••••••••••••••••••••••••••••••4f92</span>
                        <Button variant="ghost" size="sm" className="hover:text-primary p-0 h-auto">COPY</Button>
                    </div>
                 </Card>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card variant="glass" padding="md" className="flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-primary/30 transition-colors">
                             <Wallet size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                          </div>
                          <div>
                            <div className="text-[10px] text-foreground/30 font-black uppercase tracking-widest mb-0.5">Linked Wallet</div>
                            <div className="text-sm font-bold">0x7a2...f0e1</div>
                          </div>
                       </div>
                       <Badge variant="primary" size="sm" className="bg-primary/10 text-primary border-none">Base</Badge>
                    </Card>

                    <Card variant="glass" padding="md" className="flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-primary/30 transition-colors">
                             <CreditCard size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                          </div>
                          <div>
                            <div className="text-[10px] text-foreground/30 font-black uppercase tracking-widest mb-0.5">Default Card</div>
                            <div className="text-sm font-bold">Virtual Card ••42</div>
                          </div>
                       </div>
                       <Badge variant="outline" size="sm" className="text-foreground/40 border-white/5">Managed</Badge>
                    </Card>
                 </div>
              </div>
            </section>

            <section className="pt-10 border-t border-white/5">
               <div className="p-8 rounded-[2rem] bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -mr-32 -mt-32 rounded-full pointer-events-none"></div>
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                     <div className="text-center md:text-left">
                        <h3 className="text-2xl font-black mb-2 tracking-tight">Need higher capital tiers?</h3>
                        <p className="text-foreground/40 font-medium max-w-sm">Upgrade to Enterprise protocols for team management and multi-sig execution controls.</p>
                     </div>
                     <Button className="h-14 px-8 shadow-xl shadow-primary/20">Upgrade Protocol</Button>
                  </div>
               </div>
            </section>
          </div>
        </div>

        {/* Footer Branding */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-20 select-none pb-12">
          <p className="text-[10px] font-black uppercase tracking-[0.5em]">Locus Synthesis Protocol v1.0</p>
          <div className="flex items-center gap-8">
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">Privacy</span>
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">Terms</span>
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">Documentation</span>
          </div>
        </div>
      </div>
    </div>
  );
}
