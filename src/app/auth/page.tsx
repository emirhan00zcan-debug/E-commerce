"use client";

import React, { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
    Mail,
    Lock,
    LogIn,
    Sparkles,
    User,
    Package,
    Hammer,
    ChevronRight,
    ArrowLeft,
    ShieldCheck
} from 'lucide-react';
import Link from 'next/link';

type Role = 'CUSTOMER' | 'VENDOR' | 'TECHNICIAN' | 'ADMIN';

function AuthContent() {
    const searchParams = useSearchParams();
    const initialMode = searchParams.get('mode') as 'LOGIN' | 'REGISTER' | null;
    const callbackUrl = searchParams.get('callbackUrl');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<Role>('CUSTOMER');
    const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>(initialMode || 'LOGIN');
    const [isPending, setIsPending] = useState(false);

    const router = useRouter();
    const supabase = createClient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsPending(true);

        try {
            if (mode === 'REGISTER') {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            role: role,
                            name: email.split('@')[0], // Basic default
                        }
                    }
                });

                if (error) throw error;
                // Auto login might happen or require verification based on Supabase settings.
                // Assuming auto-login for now.
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password
                });

                if (error) throw error;
            }

            // Route based on role (handled mostly by middleware now, but we can fast-route)
            const resolvedUrl = callbackUrl || (role === 'ADMIN' ? '/dashboard/admin' : role === 'VENDOR' ? '/dashboard/vendor' : '/dashboard/customer');

            // Small delay to let Supabase cookies propagate to Next.js server smoothly
            setTimeout(() => {
                router.push(resolvedUrl);
                router.refresh();
            }, 500);

        } catch (error) {
            const message = error instanceof Error ? error.message : "Bilinmeyen bir hata oluştu";
            console.error("Auth Error:", message);
            alert("Doğrulama Hatası: " + message); // Simple alert for demo
            setIsPending(false);
        }
    };

    return (
        <main className="min-h-screen bg-cosmic-blue flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Ambient Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-radiant-amber/5 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full" />
            </div>

            <div className="w-full max-w-xl relative z-10 flex flex-col items-center">
                {/* Logo Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 text-center"
                >
                    <Link href="/" className="inline-block mb-6 group">
                        <div className="w-16 h-16 glass rounded-[24px] flex items-center justify-center border border-white/20 group-hover:border-radiant-amber/50 transition-all duration-500 group-hover:shadow-glow">
                            <Sparkles className="text-radiant-amber" size={32} />
                        </div>
                    </Link>
                    <h1 className="text-3xl font-black text-white tracking-widest uppercase">HomeSync <span className="text-radiant-amber">Hub</span></h1>
                    <p className="text-white/30 mt-3 text-xs font-bold uppercase tracking-[0.3em]">Architectural Lighting Ecosystem</p>
                </motion.div>

                <div className="w-full glass p-10 rounded-[48px] border border-white/10 shadow-3xl bg-white/[0.01] backdrop-blur-2xl">

                    {/* Role Selector Tabs */}
                    <div className="grid grid-cols-3 gap-3 mb-10 p-2 bg-white/5 rounded-[32px] border border-white/5">
                        {[
                            { id: 'CUSTOMER', label: 'Alıcı', icon: User },
                            { id: 'VENDOR', label: 'Satıcı', icon: Package },
                            { id: 'TECHNICIAN', label: 'Usta', icon: Hammer },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setRole(item.id as Role)}
                                className={`flex flex-col items-center gap-2 py-4 rounded-[24px] transition-all duration-500 relative ${role === item.id
                                    ? 'bg-radiant-amber text-cosmic-blue shadow-glow scale-[1.05] z-10'
                                    : 'text-white/30 hover:text-white/60'
                                    }`}
                            >
                                <item.icon size={20} />
                                <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                                {role === item.id && (
                                    <motion.div
                                        layoutId="role-bg"
                                        className="absolute inset-0 bg-radiant-amber rounded-[24px] -z-10"
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Mode Toggle (Login/Register) */}
                    <div className="flex justify-center gap-8 mb-10">
                        <button
                            onClick={() => setMode('LOGIN')}
                            className={`text-xs font-black uppercase tracking-widest transition-all ${mode === 'LOGIN' ? 'text-white border-b-2 border-radiant-amber pb-1' : 'text-white/20'}`}
                        >
                            Giriş Yap
                        </button>
                        <button
                            onClick={() => setMode('REGISTER')}
                            className={`text-xs font-black uppercase tracking-widest transition-all ${mode === 'REGISTER' ? 'text-white border-b-2 border-radiant-amber pb-1' : 'text-white/20'}`}
                        >
                            Kayıt Ol
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${role}-${mode}`}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                {/* Common Fields */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">E-posta Adresi</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-radiant-amber transition-colors" size={20} />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="ornek@homesync.com"
                                            className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 pl-14 pr-6 text-white focus:outline-none focus:border-radiant-amber/40 transition-all font-medium placeholder:text-white/5"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Şifre</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-radiant-amber transition-colors" size={20} />
                                        <input
                                            type="password"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 pl-14 pr-6 text-white focus:outline-none focus:border-radiant-amber/40 transition-all font-medium placeholder:text-white/5"
                                        />
                                    </div>
                                </div>

                                {/* Role Specific Fields for Registration */}
                                {mode === 'REGISTER' && (
                                    <>
                                        {role === 'VENDOR' && (
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Üretici / Marka Adı</label>
                                                <input
                                                    type="text"
                                                    placeholder="Marka Adınız"
                                                    className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white focus:outline-none focus:border-radiant-amber/40 transition-all font-medium placeholder:text-white/5"
                                                />
                                            </div>
                                        )}
                                        {role === 'TECHNICIAN' && (
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Uzmanlık Alanı</label>
                                                <select className="w-full bg-white/5 border border-white/10 rounded-[24px] py-5 px-6 text-white/60 focus:outline-none focus:border-radiant-amber/40 transition-all font-medium appearance-none">
                                                    <option className="bg-cosmic-blue">Kristal Avize Montajı</option>
                                                    <option className="bg-cosmic-blue">Akıllı Ev Sistemleri</option>
                                                    <option className="bg-cosmic-blue">Dış Mekan Aydınlatma</option>
                                                </select>
                                            </div>
                                        )}
                                    </>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        <div className="pt-4">
                            <button
                                disabled={isPending}
                                className="w-full py-6 bg-radiant-amber text-cosmic-blue font-black rounded-[24px] hover:shadow-glow active:scale-[0.98] transition-all duration-500 uppercase text-[11px] tracking-[0.3em] flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {isPending ? (
                                    <div className="w-5 h-5 border-2 border-cosmic-blue border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <>
                                        {mode === 'LOGIN' ? 'Sisteme Bağlan' : 'Aramıza Katıl'}
                                        <ChevronRight size={18} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Role Disclaimer */}
                    <div className="mt-10 p-5 rounded-[24px] bg-white/[0.02] border border-white/5 flex items-start gap-4">
                        <ShieldCheck className="text-radiant-amber/40 flex-shrink-0" size={20} />
                        <p className="text-[10px] text-white/30 leading-relaxed font-bold uppercase tracking-wider">
                            {role === 'CUSTOMER' && "Alıcı olarak HomeSync'in geniş koleksiyonuna ve yapay zeka destekli tasarımcıya erişin."}
                            {role === 'VENDOR' && "Satıcı/Üretici olarak envanterinizi yönetin ve kurumsal müşterilere doğrudan ulaşın."}
                            {role === 'TECHNICIAN' && "Sertifikalı usta olarak montaj taleplerini alın ve gelirinizi profesyonelce yönetin."}
                        </p>
                    </div>
                </div>

                {/* Back to Home Link */}
                <Link href="/" className="mt-12 flex items-center gap-2 text-white/20 hover:text-white/60 transition-colors group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Anasayfaya Dön</span>
                </Link>
            </div>
        </main>
    );
}

export default function AuthPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-cosmic-blue flex items-center justify-center"><div className="w-10 h-10 border-4 border-radiant-amber border-t-transparent rounded-full animate-spin" /></div>}>
            <AuthContent />
        </Suspense>
    );
}
