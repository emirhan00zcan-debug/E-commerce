"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Package, ShoppingCart, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const navItems = [
        { name: 'Genel Bakış', href: '/dashboard/admin', icon: LayoutDashboard },
        { name: 'Satıcılar', href: '/dashboard/admin/vendors', icon: Users },
        { name: 'Ürünler', href: '/dashboard/admin/products', icon: Package },
        { name: 'Siparişler', href: '/dashboard/admin/orders', icon: ShoppingCart },
        { name: 'Ayarlar', href: '/dashboard/admin/settings', icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-cosmic-blue text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 glass border-r border-white/10 flex flex-col relative z-20 shrink-0 bg-white/5 backdrop-blur-2xl">
                <div className="p-6 border-b border-white/10 flex-shrink-0">
                    <Link href="/dashboard/admin" className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-radiant-amber flex items-center justify-center font-black text-cosmic-blue shadow-[0_0_15px_rgba(255,191,0,0.5)]">
                            HS
                        </div>
                        <div>
                            <h2 className="font-black tracking-widest uppercase text-sm">Anti-Gravity</h2>
                            <p className="text-[10px] text-radiant-amber uppercase tracking-[0.2em] opacity-80 font-bold">Admin Panel</p>
                        </div>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
                                        ? 'bg-radiant-amber/10 text-radiant-amber shadow-glow border border-radiant-amber/20'
                                        : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                                    }`}
                            >
                                <Icon size={18} className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                <span className="font-medium text-sm">{item.name}</span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-white/10 flex-shrink-0">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                        <LogOut size={18} />
                        <span className="font-medium text-sm">Çıkış Yap</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto relative custom-scrollbar bg-black/20">
                {/* Accent Glows */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-radiant-amber/5 blur-[200px] pointer-events-none rounded-full" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[200px] pointer-events-none rounded-full" />

                <div className="relative z-10 p-8 min-h-full">
                    {children}
                </div>
            </main>
        </div>
    );
}
