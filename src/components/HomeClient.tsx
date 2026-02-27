"use client";

import React, { useState, useMemo } from "react";
import Hero from "@/components/Hero";
import ServiceBar from "@/components/ServiceBar";
import CategoryBar from "@/components/CategoryBar";
import ProductGrid from "@/components/ProductGrid";
import { useThemeEffect } from "@/context/ThemeContext";
import AIStylist from "@/components/AIStylist";
import OrchestrationSection from "@/components/OrchestrationSection";

import { Product } from '@/types';

interface HomeClientProps {
    initialProducts: Product[];
}

export default function HomeClient({ initialProducts }: HomeClientProps) {
    const { isLightOn } = useThemeEffect();
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredProducts = useMemo(() => {
        if (selectedCategory === "all") return initialProducts;

        return initialProducts.filter(product => {
            if (selectedCategory === "chandeliers") {
                return product.category === "Chandeliers" || product.name.toLowerCase().includes("avize") || product.name.toLowerCase().includes("lambader");
            }
            if (selectedCategory === "smart") {
                return product.category === "Smart" || product.name.toLowerCase().includes("akıllı") || product.name.toLowerCase().includes("sensör");
            }
            return product.category === selectedCategory;
        });
    }, [selectedCategory, initialProducts]);

    return (
        <main
            className={`relative min-h-screen transition-all duration-1000 overflow-x-hidden ${isLightOn ? 'bg-ivory-white text-cosmic-blue' : 'bg-cosmic-blue text-ivory-white'
                }`}
        >
            <AIStylist />
            <Hero />

            <div id="services-section" className="relative z-10">
                <ServiceBar />
            </div>

            <OrchestrationSection />

            <div className="pt-12 px-6 md:px-12 max-w-7xl mx-auto">
                <CategoryBar
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />
            </div>

            <ProductGrid products={filteredProducts} />

            <footer className={`py-40 border-t text-center px-6 ${isLightOn ? 'border-black/5' : 'border-white/5'}`}>
                <p className="opacity-20 text-[10px] font-black tracking-[0.5em] uppercase mb-8">HomeSync Luxury Interiors • 2026</p>
                <div className="max-w-xl mx-auto space-y-4">
                    <p className="opacity-60 text-sm leading-relaxed italic">
                        &quot;Geleceğin ışığını yerçekiminden özgür bıraktık.&quot;
                    </p>
                    <div className="w-12 h-[1px] bg-radiant-amber mx-auto" />
                    <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">Istanbul • London • Dubai</p>
                </div>
            </footer>
        </main>
    );
}
