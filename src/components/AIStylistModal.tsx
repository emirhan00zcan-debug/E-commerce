"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeEffect } from '@/context/ThemeContext';
import { X, Upload, CheckCircle2, Sparkles, MoveRight } from 'lucide-react';

interface AIStylistModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AIStylistModal = ({ isOpen, onClose }: AIStylistModalProps) => {
    const { isLightOn } = useThemeEffect();
    const [step, setStep] = useState<'upload' | 'analyzing' | 'result'>('upload');
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (step === 'analyzing') {
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setStep('result'), 500);
                        return 100;
                    }
                    return prev + 2;
                });
            }, 50);
            return () => clearInterval(interval);
        }
    }, [step]);

    const handleUpload = () => {
        setStep('analyzing');
        setProgress(0);
    };

    const reset = () => {
        setStep('upload');
        setProgress(0);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={reset}
                        className="absolute inset-0 bg-cosmic-blue/60 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className={`relative w-full max-w-2xl overflow-hidden rounded-[2rem] border backdrop-blur-2xl shadow-2xl ${isLightOn
                            ? 'bg-white/80 border-black/5 text-cosmic-blue'
                            : 'bg-cosmic-blue/80 border-white/10 text-ivory-white'
                            }`}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-8 border-b border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-radiant-amber/20 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-radiant-amber" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black uppercase tracking-widest">Yapay Zeka Stilisti</h2>
                                    <p className="text-[10px] uppercase tracking-widest opacity-40">Mekan Analizi ve Tasarım</p>
                                </div>
                            </div>
                            <button
                                onClick={reset}
                                className="p-2 rounded-full hover:bg-white/5 transition-colors"
                            >
                                <X className="w-6 h-6 opacity-40" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-8 min-h-[400px] flex flex-col items-center justify-center text-center">
                            {step === 'upload' && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="w-full space-y-8"
                                >
                                    <div
                                        onClick={handleUpload}
                                        className={`group cursor-pointer border-2 border-dashed rounded-3xl p-12 transition-all duration-500 flex flex-col items-center gap-6 ${isLightOn
                                            ? 'border-cosmic-blue/10 hover:border-radiant-amber hover:bg-radiant-amber/5'
                                            : 'border-white/10 hover:border-radiant-amber hover:bg-radiant-amber/5'
                                            }`}
                                    >
                                        <div className="w-20 h-20 rounded-full bg-radiant-amber/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                            <Upload className="w-8 h-8 text-radiant-amber" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-lg font-bold">Odanızın Fotoğrafını Yükleyin</h3>
                                            <p className="text-sm opacity-50 max-w-sm mx-auto">AI, mekanın geometrisini ve ışık ihtiyacını analiz ederek size en uygun ürünleri önerecek.</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] opacity-30">Desteklenen formatlar: JPG, PNG • Max 10MB</p>
                                </motion.div>
                            )}

                            {step === 'analyzing' && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="w-full space-y-12"
                                >
                                    <div className="relative">
                                        {/* Scanner Effect */}
                                        <div className="w-64 h-40 mx-auto rounded-2xl bg-black/20 overflow-hidden relative border border-white/10">
                                            <motion.div
                                                animate={{ top: ['0%', '100%', '0%'] }}
                                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                className="absolute left-0 right-0 h-1 bg-radiant-amber shadow-[0_0_15px_#FFBF00] z-10"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                                <Sparkles className="w-12 h-12" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold uppercase tracking-widest animate-pulse">Analiz Ediliyor...</h3>
                                        <div className="w-full max-w-xs mx-auto h-1 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${progress}%` }}
                                                className="h-full bg-radiant-amber shadow-[0_0_10px_#FFBF00]"
                                            />
                                        </div>
                                        <p className="text-xs opacity-40 uppercase tracking-widest">
                                            {progress < 30 ? 'Işık açısı hesaplanıyor' : progress < 70 ? 'Mekan geometrisi taranıyor' : 'En uygun modeller seçiliyor'}
                                        </p>
                                    </div>
                                </motion.div>
                            )}

                            {step === 'result' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full space-y-8"
                                >
                                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto text-green-500">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black uppercase tracking-tighter">Analiz Tamamlandı!</h3>
                                        <p className="text-sm opacity-60">Mekanınız için 3 mükemmel uyumlu ürün bulduk.</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                                        <div className={`p-4 rounded-2xl border ${isLightOn ? 'bg-black/5 border-black/5' : 'bg-white/5 border-white/5'}`}>
                                            <h4 className="text-xs font-black text-radiant-amber uppercase tracking-widest mb-1">Tavsiye 01</h4>
                                            <p className="text-sm font-bold">Horizon Floating Chandelier</p>
                                        </div>
                                        <div className={`p-4 rounded-2xl border ${isLightOn ? 'bg-black/5 border-black/5' : 'bg-white/5 border-white/5'}`}>
                                            <h4 className="text-xs font-black text-radiant-amber uppercase tracking-widest mb-1">Tavsiye 02</h4>
                                            <p className="text-sm font-bold">Orbit Smart Sensor Wall Lamp</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={reset}
                                        className="mt-4 flex items-center gap-2 mx-auto text-xs font-black uppercase tracking-widest text-radiant-amber group"
                                    >
                                        Ürünleri İncele <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AIStylistModal;
