import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
    // Check localStorage and system preference for initial theme
    const getInitialTheme = () => {
        // Check localStorage first
        const savedTheme = localStorage.getItem('olw-theme');
        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }
        // Default to light mode as per requirements
        return 'light';
    };

    const [theme, setTheme] = useState(getInitialTheme);
    const [mounted, setMounted] = useState(false);

    // Apply theme to document
    useEffect(() => {
        setMounted(true);
        const root = document.documentElement;

        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        // Save to localStorage
        localStorage.setItem('olw-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const setLightTheme = () => setTheme('light');
    const setDarkTheme = () => setTheme('dark');

    const isDark = theme === 'dark';
    const isLight = theme === 'light';

    // Prevent flash of wrong theme
    if (!mounted) {
        return null;
    }

    return (
        <ThemeContext.Provider value={{
            theme,
            toggleTheme,
            setLightTheme,
            setDarkTheme,
            isDark,
            isLight
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export default ThemeContext;
