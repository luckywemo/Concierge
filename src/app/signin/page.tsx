'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function SignIn() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-primary/5 blur-[150px] -z-10 pointer-events-none rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-accent/5 blur-[120px] -z-10 pointer-events-none rounded-full"></div>
            
            <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-700">
                <div className="flex flex-col items-center mb-10">
                    <Link href="/" className="group mb-8">
                        <img 
                            src="/logo.png" 
                            alt="Concierge Logo" 
                            className="h-24 w-auto object-contain rounded-2xl shadow-2xl transition-transform group-hover:scale-105 duration-500"
                        />
                    </Link>
                    <h1 className="text-4xl font-black tracking-tighter text-glow mb-2">Welcome Back</h1>
                    <p className="text-foreground/40 text-center font-medium">Continue your autonomous procurement missions.</p>
                </div>

                <Card variant="glass" padding="lg" className="shadow-2xl border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 rounded-full"></div>
                    
                    <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                        <Input 
                            label="Operator Email" 
                            type="email" 
                            placeholder="operator@locus.sys" 
                            required
                        />
                        <Input 
                            label="Protocol Password" 
                            type="password" 
                            placeholder="••••••••" 
                            required
                        />
                        
                        <div className="flex items-center justify-end">
                            <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-primary/60 hover:text-primary transition-colors">
                                Reset Credentials
                            </Link>
                        </div>

                        <Button className="w-full h-14 group">
                            Establish Link 
                            <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </form>
                </Card>

                <p className="mt-8 text-center text-sm text-foreground/40">
                    New operator?{' '}
                    <Link href="/signup" className="text-primary font-bold hover:underline">
                        Register Protocol
                    </Link>
                </p>
            </div>

            {/* Footer Branding */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center opacity-20 select-none">
                <p className="text-[10px] font-black uppercase tracking-[0.5em]">Locus Synthesis Protocol v1.0</p>
            </div>
        </div>
    );
}
