"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { ThemeProvider as StyledThemeProvider } from "styled-components";
import theme from "./theme";

type ThemeMode = "light" | "dark";

interface ThemeContextType {
    mode: ThemeMode;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined
);

export function useThemeMode(): ThemeContextType {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useThemeMode must be used within ThemeProvider"
        );
    }

    return context;
}

export default function ThemeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mode, setMode] = useState<ThemeMode>("light");
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light" || savedTheme === "dark") {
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
            current === "light" ? "dark" : "light"
        );
    };

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            <StyledThemeProvider theme={theme}>
                {children}
            </StyledThemeProvider>
        </ThemeContext.Provider>
    );
}
