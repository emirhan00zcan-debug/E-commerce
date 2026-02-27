"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, X, Brain, Sparkles, MessageSquare, ChevronRight } from 'lucide-react';

export default function AIConsultant() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState<string | null>(null);

    const runAnalysis = async () => {
        setIsAnalyzing(true);
        // Mock analysis logic
        await new Promise(resolve => setTimeout(resolve, 2500));
        setAnalysis("Favorilerindeki minimal avize ve modern lambader seçimlerin, salonunda 'Futuristic Minimalist' bir doku oluşturuyor. Tavan yüksekliğine uygun olarak Nebula serisini eklemeni öneririm, bu sayede hacimsel bir ışık dengesi yakalayabilirsin.");
        setIsAnalyzing(false);
    };

    return (
        <div className="fixed bottom-10 right-10 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
                        className="absolute bottom-24 right-0 w-[400px] glass rounded-[40px] border border-radiant-amber/20 bg-cosmic-blue/80 backdrop-blur-3xl shadow-2xl overflow-hidden shadow-radiant-amber/10"
                    >
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-radiant-amber/20 flex items-center justify-center">
                                        <Brain className="text-radiant-amber" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black text-white tracking-tighter">AI Consultant</h4>
                                        <p className="text-[9px] text-radiant-amber font-black uppercase tracking-widest">Atmosphere Analyzer</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 glass rounded-full border border-white/10 hover:text-red-400 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {isAnalyzing ? (
                                    <div className="py-12 flex flex-col items-center gap-6">
                                        <div className="relative">
                                            <div className="w-16 h-16 border-2 border-radiant-amber/20 rounded-full animate-ping" />
                                            <Sparkles className="absolute inset-0 m-auto text-radiant-amber animate-pulse" size={32} />
                                        </div>
                                        <p className="text-xs font-black uppercase tracking-[0.3em] text-white/40 animate-pulse">Analyzing Favorites...</p>
                                    </div>
                                ) : analysis ? (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="space-y-6"
                                    >
                                        <div className="p-6 rounded-3xl bg-white/5 border border-white/5 italic text-sm text-white/70 leading-relaxed font-light">
                                            &quot;{analysis}&quot;
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button className="py-4 glass border border-white/10 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-radiant-amber transition-all">
                                                Recommendations
                                            </button>
                                            <button className="py-4 bg-radiant-amber text-cosmic-blue rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-glow transition-all">
                                                Cart Analysis
                                            </button>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <div className="space-y-6">
                                        <p className="text-sm text-white/60 leading-relaxed tracking-wide">
                                            Hello! I can analyze the items in your &quot;Favorites&quot; to suggest the perfect ambient lighting setup for your specific home environment.
                                        </p>
                                        <button
                                            onClick={runAnalysis}
                                            className="w-full py-5 bg-white/5 hover:bg-radiant-amber hover:text-cosmic-blue font-black rounded-2xl transition-all duration-700 flex items-center justify-center gap-3 uppercase text-[11px] tracking-[0.2em] border border-white/10"
                                        >
                                            Start Analysis <Sparkles size={16} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="bg-white/5 p-4 text-center border-t border-white/5">
                            <p className="text-[8px] font-black uppercase tracking-widest text-white/20">Powered by HomeSync Intelligence</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-[24px] flex items-center justify-center border transition-all duration-700 shadow-2xl ${isOpen
                    ? 'bg-radiant-amber border-radiant-amber text-cosmic-blue shadow-glow'
                    : 'glass border-white/10 text-radiant-amber bg-cosmic-blue/50'
                    }`}
            >
                {isOpen ? <MessageSquare size={28} /> : <Zap size={28} />}
            </motion.button>
        </div>
    );
}
