"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Mail, Lock, UserPlus, Sparkles, User, Hammer, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'CUSTOMER' | 'PRO'>('CUSTOMER');
    const [isPending, setIsPending] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsPending(true);

        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name,
                    role
                }
            }
        });

        if (error) {
            console.error("Registration failed:", error.message);
            router.push(role === 'PRO' ? '/pro' : '/');
        } else {
            router.push(role === 'PRO' ? '/pro' : '/');
        }

        setIsPending(false);
    };

    return (
        <main className="min-h-screen bg-cosmic-blue flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-cosmic-blue to-cosmic-blue">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-radiant-amber/10 blur-[150px] rounded-full"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-10">
                    <Link href="/" className="inline-block mb-6">
                        <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center border border-white/20 shadow-glow mx-auto">
                            <Sparkles className="text-radiant-amber" size={32} />
                        </div>
                    </Link>
                    <h1 className="text-3xl font-black text-white tracking-widest uppercase">Kaydol</h1>
                    <p className="text-ivory-white/40 mt-2 text-sm">Ayrıcalıklı HomeSync Dünyasına Katılın</p>
                </div>

                <div className="glass p-8 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
                    {/* Role Toggle */}
                    <div className="flex bg-white/5 p-1 rounded-2xl mb-8 relative">
                        <motion.div
                            animate={{ x: role === 'CUSTOMER' ? 0 : '100%' }}
                            className="absolute top-1 bottom-1 left-1 w-1/2 bg-white/10 rounded-xl"
                        />
                        <button
                            onClick={() => setRole('CUSTOMER')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors relative z-10 ${role === 'CUSTOMER' ? 'text-white' : 'text-white/40'}`}
                        >
                            <User size={14} /> Müşteri
                        </button>
                        <button
                            onClick={() => setRole('PRO')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors relative z-10 ${role === 'PRO' ? 'text-white' : 'text-white/40'}`}
                        >
                            <Hammer size={14} /> Montajcı
                        </button>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Ad Soyad</label>
                            <div className="relative group">
                                <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-radiant-amber transition-colors" size={18} />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="John Doe"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-radiant-amber/50 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-radiant-amber transition-colors" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@example.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-radiant-amber/50 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Şifre</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-radiant-amber transition-colors" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-radiant-amber/50 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <button
                            disabled={isPending}
                            className="w-full py-5 bg-radiant-amber text-cosmic-blue font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(255,191,0,0.2)] flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                        >
                            <AnimatePresence mode="wait">
                                {isPending ? (
                                    <motion.div
                                        initial={{ rotate: 0 }}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        className="w-5 h-5 border-2 border-cosmic-blue border-t-transparent rounded-full"
                                    />
                                ) : (
                                    <div className="flex items-center gap-2">
                                        ÜYE OL <UserPlus size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                )}
                            </AnimatePresence>
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-xs text-white/30">
                            Zaten üye misiniz? <Link href="/login" className="text-radiant-amber font-bold hover:underline">Giriş Yapın</Link>
                        </p>
                    </div>
                </div>

                <p className="text-center mt-12 text-[10px] text-white/10 uppercase tracking-[0.4em]">HomeSync • Security Re-imagined</p>
            </motion.div>
        </main>
    );
}
