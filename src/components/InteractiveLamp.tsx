"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeEffect } from '@/context/ThemeContext';

const InteractiveChandelier = () => {
    const { isLightOn, toggleLight } = useThemeEffect();

    return (
        <div className="relative flex flex-col items-center justify-center p-40 transition-all duration-1000 pointer-events-none perspective-[1000px]">

            {/* 1. Structural Ceiling Mount */}
            <div className="absolute top-0 w-full flex flex-col items-center pointer-events-none">
                <div className={`w-24 h-2 rounded-b-lg border-x border-b transition-colors duration-1000 ${isLightOn ? 'bg-white/30 border-white/40' : 'bg-white/10 border-white/20'
                    }`} />
                <div className={`w-[1px] h-32 bg-gradient-to-b from-white/40 transition-all duration-1000 ${isLightOn ? 'to-radiant-amber' : 'to-white/10'
                    }`} />
            </div>

            {/* 2. The Grand Chandelier Body (Material Realistic CSS) */}
            <motion.div
                animate={{
                    y: [0, -15, 0],
                    rotateZ: [0, 1, 0, -1, 0]
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="relative mt-24"
            >
                <motion.button
                    onClick={toggleLight}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative z-20 pointer-events-auto group focus:outline-none flex flex-col items-center"
                >
                    {/* The Brass Header (Hardware) */}
                    <div className={`w-40 h-8 rounded-t-3xl border transition-all duration-1000 relative overflow-hidden ${isLightOn ? 'bg-white/30 border-white/40 shadow-glow-sm' : 'bg-white/10 border-white/20'
                        }`}>
                        {/* Metallic Highlights */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                    </div>

                    {/* The Glass Cylinder (Thick Walled) */}
                    <div className={`w-40 h-80 rounded-b-3xl transition-all duration-1000 relative overflow-hidden border-x border-b flex items-center justify-center ${isLightOn
                        ? 'bg-white/[0.15] border-white/40 backdrop-blur-md shadow-[0_50px_100px_rgba(255,191,0,0.4)]'
                        : 'bg-white/[0.05] border-white/10 backdrop-blur-sm'
                        }`}>
                        {/* Realistic Glass Edge Refraction */}
                        <div className="absolute inset-y-0 left-0 w-2 bg-white/5" />
                        <div className="absolute inset-y-0 right-0 w-2 bg-white/5" />

                        {/* Internal Emissive Light Pipe */}
                        <div className={`w-4 h-[70%] rounded-full transition-all duration-1000 relative overflow-hidden ${isLightOn ? 'bg-radiant-amber shadow-[0_0_40px_#FFBF00]' : 'bg-white/10'
                            }`}>
                            {isLightOn && (
                                <motion.div
                                    animate={{ y: [-100, 300] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="absolute w-full h-20 bg-white/40 blur-xl"
                                />
                            )}
                        </div>

                        {/* Surface Reflections */}
                        <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none transition-opacity duration-1000 ${isLightOn ? 'opacity-100' : 'opacity-20'
                            }`} />
                    </div>

                    {/* Interaction Hint */}
                    <p className={`mt-6 text-[8px] font-black uppercase tracking-[0.4em] transition-all duration-1000 ${isLightOn ? 'text-radiant-amber opacity-100' : 'text-white/20'
                        }`}>
                        {isLightOn ? 'Atmosphere: Active' : 'Touch to Illuminate'}
                    </p>
                </motion.button>
            </motion.div>

            {/* 3. Global Volumetric Glow */}
            <AnimatePresence>
                {isLightOn && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none"
                    >
                        <div className="absolute w-[800px] h-[800px] bg-radiant-amber/[0.1] blur-[150px] rounded-full animate-pulse-glow" />
                        <div className="absolute w-[400px] h-[400px] bg-radiant-amber/[0.15] blur-[80px] rounded-full" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chandelier ID */}
            <div className="mt-12 text-center opacity-10">
                <p className="text-[7px] font-bold tracking-[1em] uppercase">HS-MAX-SERIES • 2026 Architectural</p>
            </div>
        </div>
    );
};

export default InteractiveChandelier;
