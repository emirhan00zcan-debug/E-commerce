"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useThemeEffect } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, User, Sparkles, LogOut, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import LightSlider from './LightSlider';

const Header = () => {
    const { user, logout } = useAuth();
    const { isLightOn } = useThemeEffect();
    const { cartCount } = useCart();

    return (
        <header className="fixed top-0 left-0 w-full z-[100] px-6 py-6 pointer-events-none">
            <div className="max-w-7xl mx-auto flex justify-between items-center bg-transparent">
                {/* Logo */}
                <Link href="/" className="pointer-events-auto group">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 glass rounded-xl flex items-center justify-center border border-white/20 group-hover:border-radiant-amber transition-colors shadow-glow">
                            <Sparkles className="text-radiant-amber" size={20} />
                        </div>
                        <span className={`text-sm font-black tracking-[0.3em] uppercase hidden md:block ${isLightOn ? 'text-cosmic-blue' : 'text-white'}`}>
                            HomeSync
                        </span>
                    </div>
                </Link>

                {/* Navigation Links */}
                <nav className="hidden lg:flex items-center gap-8 pointer-events-auto">
                    <Link href="/katalog" className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-radiant-amber ${isLightOn ? 'text-cosmic-blue' : 'text-ivory-white'}`}>
                        Katalog
                    </Link>
                    <Link href="/auth" className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-radiant-amber ${isLightOn ? 'text-cosmic-blue' : 'text-ivory-white'}`}>
                        Hesap Merkezi
                    </Link>
                </nav>

                {/* Navigation Actions */}
                <div className="flex items-center gap-4 pointer-events-auto">
                    {/* Theme Toggle Slider */}
                    <div className="hidden md:block">
                        <LightSlider />
                    </div>

                    {/* Cart Icon */}
                    <Link
                        href="/cart"
                        className={`w-12 h-12 glass rounded-full flex items-center justify-center border border-white/10 hover:border-radiant-amber transition-all relative ${isLightOn ? 'text-cosmic-blue bg-black/5' : 'text-white'
                            }`}
                    >
                        <ShoppingCart size={20} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-radiant-amber text-cosmic-blue text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-cosmic-blue">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* Auth Section */}
                    {user ? (
                        <div className="flex items-center gap-2">
                            <Link
                                href="/dashboard"
                                className={`glass px-4 h-12 rounded-full border border-white/10 flex items-center gap-2 hover:border-radiant-amber transition-all ${isLightOn ? 'text-cosmic-blue bg-black/5' : 'text-white'
                                    }`}
                            >
                                <LayoutDashboard size={18} />
                                <span className="text-[11px] font-black uppercase tracking-[0.2em] hidden md:block">
                                    KONTROL PANELİ
                                </span>
                            </Link>
                            <button
                                onClick={logout}
                                className="w-12 h-12 glass rounded-full flex items-center justify-center border border-white/10 hover:text-red-400 transition-all bg-white/5"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/auth"
                            className={`glass px-6 h-12 rounded-full border border-white/10 flex items-center gap-2 hover:border-radiant-amber transition-all font-bold text-[10px] uppercase tracking-[0.2em] ${isLightOn ? 'text-cosmic-blue bg-black/5' : 'text-white'
                                }`}
                        >
                            GİRİŞ YAP
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
