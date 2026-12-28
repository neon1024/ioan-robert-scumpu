"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { THEMES } from "../constants";
import theme from "./theme";

type ThemeMode = (typeof THEMES)[keyof typeof THEMES];

interface ThemeContextType {
    mode: ThemeMode;
    initialized: boolean;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useThemeMode(): ThemeContextType {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useThemeMode must be used within ThemeProvider");
    }

    return context;
}

export default function ThemeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mode, setMode] = useState<ThemeMode>(THEMES.LIGHT);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === THEMES.LIGHT || savedTheme === THEMES.DARK) {
            setMode(savedTheme);
        }

        setInitialized(true);
    }, []);

    useEffect(() => {
        if (!initialized) return;

        document.documentElement.dataset.theme = mode;
        localStorage.setItem("theme", mode);
    }, [mode, initialized]);

    const toggleTheme = () => {
        setMode((current) =>
            current === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT,
        );
    };

    return (
        <ThemeContext.Provider value={{ mode, initialized, toggleTheme }}>
            <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
        </ThemeContext.Provider>
    );
}
