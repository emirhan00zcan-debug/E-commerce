import React from 'react';
import { createClient } from '@/lib/supabase/server';
import KatalogClient from '@/components/KatalogClient';
import { PackageSearch } from 'lucide-react';
import Link from 'next/link';

export default async function KatalogPage() {
    const supabase = createClient();
    const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching catalog products:", error);
    }

    if (!products || products.length === 0) {
        return (
            <main className="min-h-screen bg-cosmic-blue flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-cosmic-blue to-cosmic-blue">
                <div className="max-w-xl w-full text-center">
                    <div className="w-24 h-24 glass rounded-[32px] border border-white/10 flex items-center justify-center mx-auto mb-10 shadow-glow animate-pulse">
                        <PackageSearch className="text-radiant-amber/40" size={48} />
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-6 uppercase">Henüz bi̇r ürün eklenmedi̇</h1>
                    <p className="text-ivory-white/40 text-lg leading-relaxed mb-10 font-medium">
                        Koleksiyonumuz şu an boş. Ürünlerinizi yükleyerek bu alanı canlandırabilirsiniz.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/dashboard/vendor">
                            <button className="px-10 py-5 bg-radiant-amber text-cosmic-blue font-black rounded-2xl hover:shadow-glow transition-all uppercase text-[10px] tracking-widest">
                                Satıcı Paneline Git
                            </button>
                        </Link>
                        <Link href="/">
                            <button className="px-10 py-5 glass border border-white/10 text-white font-black rounded-2xl hover:bg-white/5 transition-all uppercase text-[10px] tracking-widest">
                                Anasayfa
                            </button>
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return <KatalogClient initialProducts={products} />;
}
