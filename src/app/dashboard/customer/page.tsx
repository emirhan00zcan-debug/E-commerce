"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, CreditCard, Clock, ChevronRight, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function CustomerDashboard() {
    const { user } = useAuth();

    return (
        <div className="p-8 lg:p-12">
            <header className="mb-12">
                <p className="text-radiant-amber text-[10px] font-black uppercase tracking-[0.4em] mb-3">Customer Portal</p>
                <h1 className="text-5xl font-black text-white tracking-tighter">Welcome back, {user?.name}</h1>
                <p className="text-white/40 text-sm mt-4 tracking-wide max-w-lg">Manage your premium lighting orders, track installations, and explore your curated favorites.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                    { label: "Active Orders", value: "2", icon: ShoppingBag, color: "text-blue-400" },
                    { label: "Saved Designs", value: "14", icon: Heart, color: "text-red-400" },
                    { label: "Installations", value: "1", icon: Zap, color: "text-radiant-amber" },
                ].map((stat, i) => (
                    <div key={i} className="glass p-8 rounded-[32px] border border-white/5 bg-white/[0.02] flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{stat.label}</p>
                            <p className="text-3xl font-black text-white">{stat.value}</p>
                        </div>
                        <stat.icon className={stat.color} size={32} />
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Orders */}
                <div className="space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Order History</h4>
                    <div className="space-y-4">
                        {[1, 2].map((_, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ x: 10 }}
                                className="glass p-6 rounded-[32px] border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer flex items-center gap-6"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    <ShoppingBag className="text-white/20" size={24} />
                                </div>
                                <div className="flex-1">
                                    <h5 className="font-bold text-white mb-1">Aura Smart Chandelier</h5>
                                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Ordered on Feb 20, 2026</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-black text-radiant-amber">4.200 ₺</p>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-green-400">In Transit</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* AI Stylist Suggestion Preview */}
                <div className="space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">AI Stylist Insights</h4>
                    <div className="glass p-8 rounded-[40px] border border-radiant-amber/10 bg-radiant-amber/[0.02] h-full flex flex-col justify-center">
                        <div className="w-14 h-14 rounded-2xl bg-radiant-amber/10 flex items-center justify-center mb-6">
                            <Zap className="text-radiant-amber" size={28} />
                        </div>
                        <h5 className="text-xl font-bold text-white mb-2">Analyzing your favorites...</h5>
                        <p className="text-sm text-white/40 mb-8 leading-relaxed italic">&quot;Based on your preference for minimalist glass designs, I recommend the **Nebula Series** to complement your living room&apos;s high ceilings.&quot;</p>
                        <button className="w-fit px-8 py-3 bg-white/5 hover:bg-radiant-amber hover:text-cosmic-blue font-black rounded-xl transition-all duration-500 uppercase text-[10px] tracking-[0.2em] border border-white/10">
                            View Full Analysis
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
