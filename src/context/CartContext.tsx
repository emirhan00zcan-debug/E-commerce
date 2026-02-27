"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type CartItem = {
    id: string;
    slug: string;
    name: string;
    price: number;
    quantity: number;
    includeAssembly: boolean;
    vendorId?: string;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (product: Omit<CartItem, 'quantity' | 'includeAssembly'>, includeAssembly: boolean) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    cartCount: number;
    cartTotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initial load from localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('homesync_cart');
        if (savedCart) {
            try {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setCart(JSON.parse(savedCart));
            } catch (error) {
                console.error('Failed to parse cart from localStorage:', error);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage when cart changes, but only after initial load
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('homesync_cart', JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    const addToCart = React.useCallback((product: Omit<CartItem, 'quantity' | 'includeAssembly'>, includeAssembly: boolean) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1, includeAssembly }
                        : item
                );
            }
            return [
                ...prevCart,
                {
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    includeAssembly,
                    vendorId: product.vendorId,
                },
            ];
        });
    }, []);

    const removeFromCart = React.useCallback((id: string) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    }, []);

    const updateQuantity = React.useCallback((id: string, quantity: number) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
            )
        );
    }, []);

    const clearCart = React.useCallback(() => {
        setCart([]);
    }, []);

    const cartCount = React.useMemo(() =>
        cart.reduce((count, item) => count + item.quantity, 0),
        [cart]);

    const cartTotal = React.useMemo(() =>
        cart.reduce((total, item) => {
            const assemblyPrice = item.includeAssembly ? 1250 : 0;
            return total + (item.price + assemblyPrice) * item.quantity;
        }, 0),
        [cart]);

    const value = React.useMemo(() => ({
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
    }), [cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
