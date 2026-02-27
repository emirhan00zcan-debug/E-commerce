"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useThemeEffect } from '@/context/ThemeContext';
import { Zap, ShieldCheck, Ruler, Lightbulb } from 'lucide-react';

import Link from 'next/link';

import { Product } from '@/types';

interface ProductProps {
    product: Product;
}

const ProductCard: React.FC<ProductProps> = ({ product }) => {
    const { isLightOn } = useThemeEffect();

    return (
        <Link href={`/product/${product.slug}`} className="block group">
            <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                className={`relative rounded-[40px] p-2 transition-all duration-700 ${isLightOn
                    ? 'bg-white/40 border border-black/5 backdrop-blur-xl shadow-xl hover:shadow-2xl'
                    : 'bg-white/5 border border-white/10 backdrop-blur-2xl hover:border-radiant-amber/30'
                    }`}
            >
                {/* Manufacturer Badge */}
                <div className="absolute top-6 left-6 z-20">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-md border transition-all duration-700 ${isLightOn ? 'bg-black/5 border-black/10 text-cosmic-blue/60' : 'bg-white/5 border-white/10 text-white/40 group-hover:text-radiant-amber group-hover:border-radiant-amber/20'
                        }`}>
                        {product.manufacturer || 'HomeSync Premium'}
                    </span>
                </div>

                {/* Product Image Container */}
                <div className={`relative aspect-[4/5] rounded-[32px] overflow-hidden transition-all duration-700 ${isLightOn ? 'bg-gradient-to-tr from-black/5 via-transparent to-transparent' : 'bg-gradient-to-tr from-white/5 via-transparent to-transparent'
                    }`}>
                    <div className="absolute inset-0 flex items-center justify-center p-12 transition-transform duration-1000 group-hover:scale-110 ease-[cubic-bezier(0.23,1,0.32,1)]">
                        {/* Placeholder for Product Image / 3D Model Render */}
                        <div className={`w-full h-full rounded-2xl border transition-all duration-700 ${isLightOn ? 'bg-white/50 border-black/5 shadow-inner' : 'bg-black/20 border-white/5 shadow-2xl'
                            }`}>
                            {/* Interactive Glow */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                    opacity: [0.2, 0.4, 0.2]
                                }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className={`absolute inset-0 m-auto w-1/2 h-1/2 rounded-full blur-[60px] ${isLightOn ? 'bg-radiant-amber/10' : 'bg-radiant-amber/30'
                                    }`}
                            />
                        </div>
                    </div>

                    {/* Installation Badge Overlay */}
                    {product.isInstallationIncluded && (
                        <div className="absolute bottom-6 left-6 right-6 transform transition-all duration-700 ease-out group-hover:translate-y-0 opacity-40 group-hover:opacity-100 translate-y-2">
                            <div className="glass px-3 py-2 rounded-xl border border-white/10 flex items-center justify-center gap-2 shadow-xl backdrop-blur-md bg-white/5">
                                <ShieldCheck size={12} className="text-radiant-amber" />
                                <span className="text-[8px] font-black uppercase tracking-[0.15em] text-white/80 group-hover:text-white">
                                    PROFESYONEL MONTAJ DAHİL
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Content Area */}
                <div className="p-6">
                    <div className="flex justify-between items-start mb-4 gap-4">
                        <h3 className={`text-xl font-bold leading-tight group-hover:text-radiant-amber transition-colors ${isLightOn ? 'text-cosmic-blue' : 'text-ivory-white'
                            }`}>
                            {product.name}
                        </h3>
                        <p className="text-lg font-black text-radiant-amber whitespace-nowrap">
                            {product.price.toLocaleString('tr-TR')} ₺
                        </p>
                    </div>

                    {/* Technical Specs Table */}
                    <div className={`grid grid-cols-2 gap-2 mt-6 p-4 rounded-3xl border transition-all duration-700 ${isLightOn ? 'bg-black/5 border-black/5' : 'bg-white/5 border-white/5 group-hover:bg-white/[0.08]'
                        }`}>
                        <div className="flex items-center gap-2">
                            <Lightbulb size={12} className="text-radiant-amber opacity-60" />
                            <span className="text-[10px] font-medium opacity-60">{product.lumens || 1200} lm</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap size={12} className="text-radiant-amber opacity-60" />
                            <span className="text-[10px] font-medium opacity-60">{product.wattage || 15}W</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Ruler size={12} className="text-radiant-amber opacity-60" />
                            <span className="text-[10px] font-medium opacity-60 truncate">{product.material || 'Aluminum'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            <span className="text-[10px] font-medium opacity-60">Kuruluma Hazır</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default ProductCard;
