"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useThemeEffect } from '@/context/ThemeContext';
import { LayoutGrid, Users, Lightbulb, Zap, ShieldCheck } from 'lucide-react';

interface CategoryBarProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}

const CategoryBar = ({ selectedCategory, onCategoryChange }: CategoryBarProps) => {
    const { isLightOn } = useThemeEffect();

    const categories = [
        { name: 'Tümü', id: 'all', icon: <LayoutGrid size={16} /> },
        { name: 'Avizeler', id: 'chandeliers', icon: <Lightbulb size={16} /> },
        { name: 'Akıllı Ev', id: 'smart', icon: <Zap size={16} /> },
        { name: 'Ustalar', id: 'pros', icon: <Users size={16} /> },
        { name: 'Hizmetler', id: 'services', icon: <ShieldCheck size={16} /> },
    ];

    return (
        <div className="w-full flex justify-center mb-16">
            <div className={`glass px-3 py-2 rounded-[24px] border flex items-center gap-1 md:gap-3 transition-all duration-700 ${isLightOn ? 'bg-black/[0.03] border-black/10' : 'bg-white/5 border-white/10 shadow-glow-sm backdrop-blur-xl'
                }`}>
                {categories.map((cat) => (
                    <motion.button
                        key={cat.id}
                        onClick={() => onCategoryChange(cat.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-[0.2em] transition-all relative ${selectedCategory === cat.id
                                ? 'text-cosmic-blue'
                                : `${isLightOn ? 'text-cosmic-blue/40' : 'text-ivory-white/40 hover:text-ivory-white'}`
                            }`}
                    >
                        {selectedCategory === cat.id && (
                            <motion.div
                                layoutId="active-cat"
                                className="absolute inset-0 bg-radiant-amber rounded-2xl shadow-glow-sm -z-10"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className={selectedCategory === cat.id ? 'text-cosmic-blue' : 'text-radiant-amber'}>{cat.icon}</span>
                        <span className="hidden sm:inline">{cat.name}</span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};

export default CategoryBar;
