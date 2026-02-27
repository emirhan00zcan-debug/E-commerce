"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeContextType = {
    isLightOn: boolean;
    toggleLight: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLightOn, setIsLightOn] = useState(false);

    useEffect(() => {
        // Initial theme setup
        document.documentElement.setAttribute('data-theme', isLightOn ? 'light' : 'dark');
    }, [isLightOn]);

    const toggleLight = () => {
        setIsLightOn((prev) => !prev);
    };

    return (
        <ThemeContext.Provider value={{ isLightOn, toggleLight }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useThemeEffect = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useThemeEffect must be used within a ThemeProvider');
    }
    return context;
};
