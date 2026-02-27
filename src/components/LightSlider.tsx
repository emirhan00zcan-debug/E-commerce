"use client";

import { useThemeEffect } from '@/context/ThemeContext';

const LightSlider = () => {
    const { isLightOn, toggleLight } = useThemeEffect();
    const isDark = !isLightOn;


    return (
        <div className="fixed top-8 right-8 z-50 flex items-center gap-4 bg-white/5 backdrop-blur-xl p-2 rounded-full border border-white/10 shadow-2xl">
            <span className={`text-[10px] uppercase tracking-widest font-bold transition-opacity ${!isDark ? 'text-cosmic-blue opacity-100' : 'text-ivory-white opacity-40'}`}>
                Gündüz
            </span>

            <button
                onClick={toggleLight}
                className="relative w-14 h-8 bg-cosmic-blue/20 rounded-full p-1 border border-white/10 cursor-pointer overflow-hidden transition-all duration-500"
            >
                <div
                    className={`absolute top-1 left-1 w-6 h-6 rounded-full transition-transform duration-500 ease-in-out shadow-[0_0_15px_rgba(255,191,0,0.5)] ${isDark ? 'translate-x-6 bg-radiant-amber' : 'translate-x-0 bg-ivory-white'}`}
                >
                    {/* Subtle Moon/Sun icon details can be added here */}
                    <div className={`absolute inset-0 flex items-center justify-center`}>
                        {!isDark ? (
                            <div className="w-3 h-3 bg-cosmic-blue/10 rounded-full border border-cosmic-blue/20"></div>
                        ) : (
                            <div className="w-1.5 h-1.5 bg-black/10 rounded-full"></div>
                        )}
                    </div>
                </div>
            </button>

            <span className={`text-[10px] uppercase tracking-widest font-bold transition-opacity ${isDark ? 'text-radiant-amber opacity-100' : 'text-ivory-white opacity-40'}`}>
                Gece
            </span>
        </div>
    );
};

export default LightSlider;
