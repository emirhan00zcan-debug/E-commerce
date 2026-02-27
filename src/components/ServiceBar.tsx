"use client";

import React from 'react';
import { useThemeEffect } from '@/context/ThemeContext';

const ServiceBar = () => {
  const { isLightOn } = useThemeEffect();

  return (
    <div className={`w-full py-8 px-8 border-y transition-all duration-1000 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden backdrop-blur-3xl ${isLightOn ? 'bg-white/40 border-black/5 shadow-sm' : 'bg-white/5 border-white/10 shadow-2xl'
      }`}>
      <div className="flex items-center gap-6">
        <div className="relative flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-radiant-amber shadow-[0_0_20px_#FFBF00] animate-pulse" />
          <div className="absolute w-8 h-8 rounded-full border border-radiant-amber/20 animate-[ping_3s_infinite]" />
          <div className="absolute w-12 h-12 rounded-full border border-radiant-amber/10 animate-[ping_4s_infinite]" />
        </div>
        <div>
          <p className={`text-md md:text-xl font-black tracking-tight uppercase ${isLightOn ? 'text-cosmic-blue' : 'text-ivory-white'}`}>
            Montaj Dahil
          </p>
          <p className="text-[10px] tracking-[0.2em] font-bold text-radiant-amber uppercase">
            Sertifikalı Uzmanlar Kuruluma Hazır
          </p>
        </div>
      </div>

      <div className={`flex flex-wrap justify-center items-center gap-8 text-[9px] tracking-[0.4em] uppercase font-black ${isLightOn ? 'text-cosmic-blue/40' : 'text-ivory-white/40'}`}>
        <span className="hover:text-radiant-amber transition-all cursor-default scale-100 hover:scale-105">Premium Kalite</span>
        <span className="opacity-20">•</span>
        <span className="hover:text-radiant-amber transition-all cursor-default scale-100 hover:scale-105">Akıllı Ev Uyumlu</span>
        <span className="opacity-20">•</span>
        <span className="hover:text-radiant-amber transition-all cursor-default scale-100 hover:scale-105">Ömür Boyu Destek</span>
      </div>
    </div>
  );
};

export default ServiceBar;
