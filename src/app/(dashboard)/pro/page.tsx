"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { Hammer, Briefcase, Clock, CheckCircle, MapPin, ChevronRight, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import Link from 'next/link';

export default function ProDashboard() {
    const { user, logout } = useAuth();

    const mockJobs = [
        { id: 1, product: "Orion Kristal Avize", location: "Kadıköy, İstanbul", date: "24 Feb, 14:00", price: 1250 },
        { id: 2, product: "Nebula Lambader", location: "Beşiktaş, İstanbul", date: "25 Feb, 10:30", price: 850 },
    ];

    return (
        <main className="min-h-screen bg-cosmic-blue flex">
            {/* Sidebar */}
            <aside className="w-20 md:w-64 border-r border-white/10 flex flex-col p-6 sticky top-0 h-screen">
                <Link href="/" className="mb-12 flex items-center gap-3">
                    <div className="w-10 h-10 glass rounded-xl flex items-center justify-center border border-white/20">
                        <Hammer className="text-radiant-amber" size={20} />
                    </div>
                    <span className="hidden md:block font-black text-white tracking-widest text-sm uppercase">Pro Panel</span>
                </Link>

                <nav className="flex-1 space-y-2">
                    {[
                        { icon: LayoutDashboard, label: "Panel", active: true },
                        { icon: Briefcase, label: "İş Talepleri", active: false },
                        { icon: CheckCircle, label: "Tamamlananlar", active: false },
                        { icon: Settings, label: "Ayarlar", active: false },
                    ].map((item, i) => (
                        <button key={i} className={`w-full flex items-center justify-center md:justify-start gap-4 px-3 py-4 rounded-2xl transition-all ${item.active ? 'bg-radiant-amber text-cosmic-blue font-bold shadow-glow' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}>
                            <item.icon size={20} />
                            <span className="hidden md:block text-xs uppercase tracking-wider">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <button
                    onClick={logout}
                    className="flex items-center justify-center md:justify-start gap-4 px-3 py-4 rounded-2xl text-red-400/60 hover:text-red-400 hover:bg-red-400/10 transition-all"
                >
                    <LogOut size={20} />
                    <span className="hidden md:block text-xs uppercase tracking-wider">Çıkış Yap</span>
                </button>
            </aside>

            {/* Main Content */}
            <section className="flex-1 p-6 md:p-12 overflow-y-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <p className="text-radiant-amber text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Hoş Geldin, Sertifikalı Usta</p>
                        <h1 className="text-4xl font-black text-white">{user?.name || 'Mustafa Y.'}</h1>
                    </div>
                    <div className="flex gap-4">
                        <div className="glass px-6 py-4 rounded-3xl border border-white/10 bg-white/5">
                            <p className="text-[10px] uppercase font-bold text-white/40 mb-1">Toplam Kazanç</p>
                            <p className="text-2xl font-black text-radiant-amber">12.450 ₺</p>
                        </div>
                        <div className="glass px-6 py-4 rounded-3xl border border-white/10 bg-white/5">
                            <p className="text-[10px] uppercase font-bold text-white/40 mb-1">Puan</p>
                            <p className="text-2xl font-black text-white">4.9/5</p>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* New Requests */}
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30">Bekleyen Talepler</h4>
                            <span className="bg-radiant-amber/10 text-radiant-amber px-3 py-1 rounded-full text-[10px] font-bold">2 YENİ</span>
                        </div>

                        {mockJobs.map((job) => (
                            <motion.div
                                key={job.id}
                                whileHover={{ y: -5 }}
                                className="glass p-6 rounded-[32px] border border-white/10 bg-white/5 hover:border-radiant-amber/30 transition-all cursor-pointer group"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h5 className="font-bold text-lg mb-1">{job.product}</h5>
                                        <p className="text-xs text-white/40 flex items-center gap-1">
                                            <MapPin size={12} /> {job.location}
                                        </p>
                                    </div>
                                    <span className="text-xl font-black text-radiant-amber">{job.price} ₺</span>
                                </div>

                                <div className="flex items-center gap-6 mb-8 text-[11px] font-bold text-white/60">
                                    <span className="flex items-center gap-2">
                                        <Clock size={14} className="text-radiant-amber" /> {job.date}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <CheckCircle size={14} className="text-green-400" /> Sertifikalı Montaj
                                    </span>
                                </div>

                                <button className="w-full py-4 bg-white/10 hover:bg-radiant-amber hover:text-cosmic-blue font-bold rounded-2xl transition-all flex items-center justify-center gap-2 uppercase text-xs tracking-widest">
                                    İşi Kabul Et <ChevronRight size={16} />
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Active Project Hint */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/30">Aktif Proje</h4>
                        <div className="glass p-8 rounded-[40px] border border-radiant-amber/20 bg-radiant-amber/[0.02] flex flex-col justify-center items-center text-center h-[300px]">
                            <div className="w-16 h-16 rounded-full bg-radiant-amber/10 flex items-center justify-center mb-6">
                                <Briefcase className="text-radiant-amber" size={32} />
                            </div>
                            <p className="text-lg font-bold mb-2">Şu an aktif bir işiniz yok.</p>
                            <p className="text-xs text-white/40 max-w-xs mx-auto mb-8">Yeni talepleri kabul ederek kazanç sağlamaya başlayabilirsiniz.</p>
                            <button className="text-sm font-bold border-b border-radiant-amber pb-1 hover:text-radiant-amber transition-all uppercase tracking-widest">İşleri İncele</button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
