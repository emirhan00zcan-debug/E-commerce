"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Package, Database, CheckCircle2, AlertCircle } from 'lucide-react';
import { useThemeEffect } from '@/context/ThemeContext';

export default function VendorDashboard() {
    const { isLightOn } = useThemeEffect();
    const [dragActive, setDragActive] = useState(false);
    const [uploaded, setUploaded] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            // handle files
            setUploaded(true);
            setTimeout(() => setUploaded(false), 3000);
        }
    };

    return (
        <div className={`min-h-screen pt-32 pb-20 px-6 md:px-12 transition-all duration-1000 ${isLightOn ? 'bg-ivory-white text-cosmic-blue' : 'bg-cosmic-blue text-ivory-white'
            }`}>
            <div className="max-w-6xl mx-auto">
                <header className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <Database className="text-radiant-amber" size={32} />
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight">Vendor Management</h1>
                    </div>
                    <p className="opacity-60 max-w-2xl">
                        Manufacturer Dashboard. Upload your product catalog (CSV/JSON) and high-resolution assets directly to our synchronized inventory system.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Upload Section */}
                    <div className="lg:col-span-2 space-y-8">
                        <div
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            className={`relative border-2 border-dashed rounded-[40px] p-12 transition-all duration-500 flex flex-col items-center justify-center text-center cursor-pointer ${dragActive
                                    ? 'border-radiant-amber bg-radiant-amber/10 scale-[0.99]'
                                    : isLightOn ? 'border-black/10 bg-black/[0.02] hover:bg-black/[0.04]' : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'
                                }`}
                        >
                            <div className={`w-20 h-20 rounded-full mb-6 flex items-center justify-center transition-all duration-500 ${uploaded ? 'bg-green-500' : 'bg-radiant-amber'
                                }`}>
                                {uploaded ? <CheckCircle2 className="text-white" size={32} /> : <Upload className="text-cosmic-blue" size={32} />}
                            </div>

                            <h3 className="text-xl font-bold mb-2">
                                {uploaded ? "Data Received Successfully" : "Drop Product Catalog"}
                            </h3>
                            <p className="text-sm opacity-50 mb-8 max-w-xs mx-auto">
                                Supporting .csv, .json, and .xlsx formats. Ensure high-quality manufacturer renders are bundled.
                            </p>

                            <button className={`px-8 py-3 rounded-full font-black uppercase tracking-widest text-[10px] transition-all ${isLightOn ? 'bg-cosmic-blue text-white shadow-xl' : 'bg-white text-cosmic-blue shadow-glow-sm'
                                }`}>
                                Select Files
                            </button>
                        </div>

                        {/* Recent Activities */}
                        <div className={`rounded-[40px] p-8 border transition-all duration-700 ${isLightOn ? 'bg-white border-black/5 shadow-xl' : 'bg-white/5 border-white/10 shadow-2xl backdrop-blur-xl'
                            }`}>
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
                                <FileText size={20} className="text-radiant-amber" />
                                Current Synchronization
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { name: "Luxury_Chandelier_V2.json", status: "Active", items: "12 Products" },
                                    { name: "Smart_Control_Assets.zip", status: "Active", items: "45 Images" },
                                    { name: "Pricing_Correction_March.csv", status: "Processed", items: "Updated 86 SKUs" }
                                ].map((item, i) => (
                                    <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${isLightOn ? 'bg-black/[0.02] border-black/5' : 'bg-white/5 border-white/5 hover:bg-white/[0.08]'
                                        }`}>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-radiant-amber/20 flex items-center justify-center">
                                                <Package size={18} className="text-radiant-amber" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{item.name}</p>
                                                <p className="text-[10px] opacity-40 uppercase tracking-widest leading-none">{item.items}</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${item.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Stats Sidebar */}
                    <div className="space-y-8">
                        <div className={`rounded-[40px] p-8 border transition-all duration-700 ${isLightOn ? 'bg-radiant-amber shadow-2xl text-cosmic-blue' : 'bg-radiant-amber/20 border-radiant-amber/30 text-radiant-amber'
                            }`}>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 opacity-60">Total Managed SKUs</h4>
                            <p className="text-6xl font-black mb-4">142</p>
                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                <CheckCircle2 size={12} />
                                <span>ALL ASSETS SYNCHRONIZED</span>
                            </div>
                        </div>

                        <div className={`rounded-[40px] p-8 border transition-all duration-700 ${isLightOn ? 'bg-white border-black/5 shadow-xl' : 'bg-white/5 border-white/10 shadow-2xl backdrop-blur-xl'
                            }`}>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-40">System Alerts</h4>
                            <div className="flex gap-4 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 mb-4 transition-all hover:scale-[1.02]">
                                <AlertCircle size={20} className="shrink-0" />
                                <p className="text-[11px] font-bold leading-relaxed">
                                    3 Products are missing installation specifications. Please update the technical sheet.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
