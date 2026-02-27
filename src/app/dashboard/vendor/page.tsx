"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Plus, BarChart3, TrendingUp, DollarSign, ChevronRight, Upload, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import VendorForm from '@/components/VendorForm';

export default function VendorDashboard() {
    const { user } = useAuth();
    const [showUploadForm, setShowUploadForm] = useState(false);

    return (
        <div className="p-8 lg:p-12">
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <p className="text-radiant-amber text-[10px] font-black uppercase tracking-[0.4em] mb-3">Manufacturer Portal</p>
                    <h1 className="text-5xl font-black text-white tracking-tighter">{user?.name}</h1>
                </motion.div>

                <button
                    onClick={() => setShowUploadForm(!showUploadForm)}
                    className="flex items-center gap-3 px-8 py-4 bg-radiant-amber text-cosmic-blue font-black rounded-2xl hover:shadow-glow transition-all duration-500 scale-100 active:scale-95 uppercase text-[11px] tracking-widest group"
                >
                    {showUploadForm ? (
                        <>
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Geri Dön
                        </>
                    ) : (
                        <>
                            <Plus size={18} /> Yeni Ürün Ekle
                        </>
                    )}
                </button>
            </header>

            <AnimatePresence mode="wait">
                {showUploadForm ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <VendorForm />
                    </motion.div>
                ) : (
                    <motion.div
                        key="dashboard"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                            {[
                                { label: "Active Products", value: "24", icon: Package, color: "text-blue-400" },
                                { label: "Monthly Revenue", value: "142.000 ₺", icon: DollarSign, color: "text-green-400" },
                                { label: "Orders in Queue", value: "8", icon: TrendingUp, color: "text-radiant-amber" },
                                { label: "Avg. Review", value: "4.8", icon: BarChart3, color: "text-purple-400" },
                            ].map((stat, i) => (
                                <div key={i} className="glass p-8 rounded-[32px] border border-white/5 bg-white/[0.02] flex flex-col justify-between h-[180px]">
                                    <stat.icon className={`${stat.color} mb-4`} size={28} />
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{stat.label}</p>
                                        <p className="text-2xl font-black text-white">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Inventory Snapshot */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Current Inventory</h4>
                                    <button className="text-[10px] font-black uppercase tracking-widest text-radiant-amber hover:opacity-70 transition-opacity">Manage All</button>
                                </div>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((_, i) => (
                                        <div key={i} className="glass p-6 rounded-[32px] border border-white/5 bg-white/[0.02] flex items-center gap-6 group hover:border-white/10 transition-all duration-500">
                                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 overflow-hidden relative">
                                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                                            </div>
                                            <div className="flex-1">
                                                <h5 className="font-bold text-white mb-1">Stellar Pendant L-0{i + 1}</h5>
                                                <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Category: Chandeliers</p>
                                            </div>
                                            <div className="text-center px-6">
                                                <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">Stock</p>
                                                <p className="text-lg font-black text-white">12</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-lg font-black text-radiant-amber">2.850 ₺</p>
                                                <button className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors">Edit Product</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Data Import Portal Preview */}
                            <div className="space-y-6">
                                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Bulk Operations</h4>
                                <div className="glass p-8 rounded-[40px] border border-white/5 bg-white/[0.01] h-full flex flex-col items-center justify-center text-center border-dashed border-2 hover:border-radiant-amber/30 transition-all duration-700 cursor-pointer group">
                                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                        <Upload className="text-white/20 group-hover:text-radiant-amber transition-colors" size={32} />
                                    </div>
                                    <h5 className="text-lg font-bold text-white mb-2">Sync Inventory</h5>
                                    <p className="text-[11px] text-white/30 uppercase tracking-[0.2em] mb-8 leading-loose">Upload CSV or JSON to bulk update prices, stocks, and technical specifications.</p>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="w-0 h-full bg-radiant-amber transition-all duration-1000" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
