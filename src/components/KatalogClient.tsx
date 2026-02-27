"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeEffect } from '@/context/ThemeContext';
import ProductGrid from '@/components/ProductGrid';
import CategoryBar from '@/components/CategoryBar';

import { Product } from '@/types';

interface KatalogClientProps {
    initialProducts: Product[];
}

export default function KatalogClient({ initialProducts }: KatalogClientProps) {
    const { isLightOn } = useThemeEffect();
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredProducts = initialProducts.filter(product => {
        if (selectedCategory === "all") return true;
        return product.category === selectedCategory;
    });

    return (
        <main className={`min-h-screen pt-32 pb-20 transition-all duration-1000 ${isLightOn ? 'bg-ivory-white text-cosmic-blue' : 'bg-cosmic-blue text-ivory-white'
            }`}>
            <div className="max-w-7xl mx-auto px-6">
                <header className="mb-16">
                    <span className="text-radiant-amber text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">
                        Full Collection 2026
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
                        Katalog
                    </h1>
                    <CategoryBar
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                    />
                </header>

                <ProductGrid products={filteredProducts} />
            </div>
        </main>
    );
}
