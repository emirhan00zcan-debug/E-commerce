"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    CheckCircle2,
    AlertCircle,
    ShieldCheck
} from 'lucide-react';
import { useThemeEffect } from '@/context/ThemeContext';
import { createProduct } from '@/app/actions/product';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import ProductForm from '@/components/ProductForm';

export default function AddProductPage() {
    const { isLightOn } = useThemeEffect();
    const { user } = useAuth();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const handleFormSubmit = async (formData: FormData) => {
        setIsSubmitting(true);
        setStatus({ type: null, message: '' });

        if (user) formData.append('vendorId', user.id);

        const result = await createProduct(formData);

        if (result && result.success) {
            setStatus({ type: 'success', message: 'Ürün başarıyla oluşturuldu! Yönlendiriliyorsunuz...' });
            return { success: true };
        } else if (result && !result.success) {
            setStatus({ type: 'error', message: result.error || 'Bir hata oluştu.' });
            setIsSubmitting(false);
            return { success: false, error: result.error };
        }

        // If result is undefined, it's likely a redirect is happening
        return { success: true };
    };

    return (
        <main className={`relative min-h-screen pt-32 pb-24 px-6 transition-all duration-1000 ${isLightOn ? 'bg-ivory-white text-cosmic-blue' : 'bg-cosmic-blue text-ivory-white'}`}>
            <div className="max-w-4xl mx-auto relative z-10">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                    <div>
                        <Link href="/dashboard/vendor" className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2 mb-4 group pointer-events-auto">
                            <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Geri Dön
                        </Link>
                        <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">
                            Yeni Ürün <span className="text-radiant-amber italic">Yükle</span>
                        </h1>
                        <p className="mt-4 opacity-40 text-sm font-medium">Satıcı portalı üzerinden koleksiyonunuza yeni bir parça ekleyin.</p>
                    </div>
                </div>

                {/* Main Form Container */}
                <div className="glass p-12 rounded-[48px] border border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-radiant-amber/5 blur-[100px] pointer-events-none" />

                    <ProductForm onSubmit={handleFormSubmit} isSubmitting={isSubmitting} />

                    {/* Status Messages */}
                    <AnimatePresence>
                        {status.type && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className={`mt-8 p-6 rounded-[24px] border flex items-center gap-4 ${status.type === 'success'
                                    ? 'bg-green-400/10 border-green-400/20 text-green-400'
                                    : 'bg-red-400/10 border-red-400/20 text-red-400'
                                    }`}
                            >
                                {status.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                                <span className="text-sm font-bold uppercase tracking-widest">{status.message}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Secure Badge */}
                <div className="mt-20 flex items-center justify-center gap-4 opacity-20">
                    <ShieldCheck size={20} />
                    <span className="text-[10px] font-black uppercase tracking-[0.5em]">Secure Vendor Portal Implementation</span>
                </div>
            </div>

            {/* Background Glows */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-1/4 -left-24 w-96 h-96 bg-radiant-amber/5 blur-[120px]" />
                <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-radiant-amber/5 blur-[120px]" />
            </div>
        </main>
    );
}
