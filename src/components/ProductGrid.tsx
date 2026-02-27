"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
    return (
        <section id="products-section" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                <div>
                    <span className="text-radiant-amber text-sm font-bold tracking-[0.2em] uppercase mb-2 block">
                        Multi-Vendor Collection
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold">Öne Çıkan Tasarımlar</h2>
                </div>
                <button className="text-[10px] font-black uppercase tracking-[0.3em] border-b border-radiant-amber pb-1 hover:text-radiant-amber transition-colors">
                    Tüm Koleksiyonları Gör
                </button>
            </div>

            {products.length === 0 ? (
                <div className="w-full py-32 flex flex-col items-center justify-center text-center glass rounded-[40px] border border-white/10 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-radiant-amber/10 blur-[80px] rounded-full" />
                    <div className="relative z-10 space-y-6">
                        <div className="w-20 h-20 glass rounded-full flex items-center justify-center border border-white/20 mx-auto animate-pulse-glow">
                            <span className="text-radiant-amber text-3xl">✨</span>
                        </div>
                        <h3 className="text-2xl font-black uppercase tracking-widest text-white">Çok Yakında!</h3>
                        <p className="text-white/40 max-w-md mx-auto text-sm leading-relaxed">Yeni nesil tasarım ürünlerimiz şu an mimarlarımız tarafından hazırlanıyor. Çok yakında muhteşem bir koleksiyonla karşınızda olacağız.</p>
                    </div>
                </div>
            ) : (
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </section>
    );
};

export default ProductGrid;

