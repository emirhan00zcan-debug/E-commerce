"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';

type User = {
    id: string;
    email: string;
    name?: string;
    role: 'ADMIN' | 'CUSTOMER' | 'VENDOR' | 'TECHNICIAN';
};

type AuthContextType = {
    user: User | null;
    isLoading: boolean;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    const mapSupabaseUser = (sbUser: SupabaseUser) => {
        setUser({
            id: sbUser.id,
            email: sbUser.email || '',
            name: sbUser.user_metadata?.name || sbUser.email?.split('@')[0] || 'Kullanıcı',
            role: sbUser.user_metadata?.role || 'CUSTOMER'
        });
    }

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { session }, error } = await supabase.auth.getSession();

            if (session?.user) {
                mapSupabaseUser(session.user);
            } else {
                setUser(null);
            }
            setIsLoading(false);
        };

        fetchUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (session?.user) {
                    mapSupabaseUser(session.user);
                } else {
                    setUser(null);
                }
                setIsLoading(false);
            }
        );

        return () => subscription.unsubscribe();
    }, [supabase.auth]);

    const logout = async () => {
        await supabase.auth.signOut();
        // Redirect will be handled by components or middleware
        if (typeof window !== 'undefined') {
            window.location.href = '/';
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
