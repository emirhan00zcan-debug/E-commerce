"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, CheckCircle2, AlertCircle, Calendar, ChevronRight, Briefcase, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function TechnicianDashboard() {
    const { user } = useAuth();

    return (
        <div className="p-8 lg:p-12">
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
                <div>
                    <p className="text-radiant-amber text-[10px] font-black uppercase tracking-[0.4em] mb-3">Installer Portal</p>
                    <h1 className="text-5xl font-black text-white tracking-tighter">{user?.name}</h1>
                </div>
                <div className="flex gap-4">
                    <div className="glass px-6 py-4 rounded-3xl border border-white/10 bg-white/5">
                        <p className="text-[10px] uppercase font-bold text-white/40 mb-1">Status</p>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <p className="text-lg font-black text-white uppercase tracking-widest text-[12px]">Available</p>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                    { label: "Jobs Completed", value: "128", icon: CheckCircle2, color: "text-green-400" },
                    { label: "Earnings (Feb)", value: "18.400 ₺", icon: Zap, color: "text-radiant-amber" },
                    { label: "Avg. Customer Rating", value: "4.9/5", icon: Briefcase, color: "text-blue-400" },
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
                {/* Available Jobs */}
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Job Board</h4>
                        <span className="bg-radiant-amber/10 text-radiant-amber px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">3 New Requests</span>
                    </div>
                    <div className="space-y-4">
                        {[1, 2].map((_, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                className="glass p-8 rounded-[32px] border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer border-l-4 border-l-radiant-amber"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h5 className="font-bold text-xl text-white mb-2">Smart High-Ceiling Installation</h5>
                                        <p className="text-xs text-white/40 flex items-center gap-1">
                                            <MapPin size={12} className="text-radiant-amber" /> Beşiktaş, İstanbul
                                        </p>
                                    </div>
                                    <span className="text-2xl font-black text-radiant-amber">1.450 ₺</span>
                                </div>
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/60">
                                        <Clock size={14} className="text-radiant-amber" /> Today, 15:30
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/60">
                                        <AlertCircle size={14} className="text-blue-400" /> Professional Level
                                    </div>
                                </div>
                                <button className="w-full py-4 bg-white/5 hover:bg-radiant-amber hover:text-cosmic-blue font-black rounded-2xl transition-all uppercase text-[10px] tracking-widest">
                                    Accept Assignment
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Calendar & Availability */}
                <div className="space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Availability Console</h4>
                    <div className="glass p-8 rounded-[40px] border border-white/5 bg-black/20 h-full">
                        <div className="flex items-center justify-between mb-8">
                            <h5 className="text-lg font-bold text-white">This Week</h5>
                            <button className="p-2 glass rounded-xl border border-white/10 text-white/40 hover:text-radiant-amber transition-colors">
                                <Calendar size={20} />
                            </button>
                        </div>
                        <div className="grid grid-cols-7 gap-3 mb-8">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                <div key={i} className="flex flex-col items-center gap-3">
                                    <span className="text-[10px] font-black text-white/20 uppercase">{day}</span>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${i === 0 ? 'bg-radiant-amber text-cosmic-blue shadow-glow' : 'glass border border-white/10 text-white/40 hover:border-white/20 cursor-pointer'
                                        }`}>
                                        {23 + i}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/5">
                            <h6 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-4">Daily Schedule</h6>
                            <div className="space-y-3">
                                <div className="flex items-center gap-4 text-xs font-bold text-white/60">
                                    <span className="w-12 text-radiant-amber">09:00</span>
                                    <div className="flex-1 h-px bg-white/10" />
                                    <span>Morning Briefing</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-bold text-white">
                                    <span className="w-12 text-radiant-amber">11:30</span>
                                    <div className="flex-1 h-px bg-white/10" />
                                    <span className="text-radiant-amber">Job #42 - On Site</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
