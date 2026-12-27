"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { PATHS } from "@/app/constants";
import { useThemeMode } from "@/app/styles/ThemeProvider";

import {
    Logo,
    MobileMenuButton,
    MobileNavigation,
    NavbarActions,
    NavbarContainer,
    NavbarContent,
    NavbarMenuItems,
    Navigation,
    NavLink,
    ThemeToggleButton,
} from "./styles";

const navigationItems = [
    { label: "Home", href: PATHS.HOME },
    { label: "Portfolio", href: PATHS.PORTFOLIO },
    { label: "Contact", href: PATHS.CONTACT },
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    const { mode, toggleTheme } = useThemeMode();

    return (
        <NavbarContainer>
            <NavbarContent>
                <Logo href={PATHS.HOME}>
                    Ioan Robert Scumpu<span>.</span>
                </Logo>

                <NavbarMenuItems>
                    <Navigation>
                        {navigationItems.map((item) => (
                            <NavLink
                                key={item.label}
                                href={item.href}
                                $active={pathname === item.href}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </Navigation>

                    <NavbarActions>
                        <ThemeToggleButton
                            type="button"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${mode === "light" ? "dark" : "light"} theme`}
                            title={`Switch to ${mode === "light" ? "dark" : "light"} theme`}
                        >
                            {mode === "light" ? (
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="4"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                    />
                                    <path
                                        d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            )}
                        </ThemeToggleButton>

                        <MobileMenuButton
                            type="button"
                            aria-label={
                                menuOpen
                                    ? "Close navigation"
                                    : "Open navigation"
                            }
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setMenuOpen((previous) => !previous)}
                            $open={menuOpen}
                        >
                            <span />
                        </MobileMenuButton>
                    </NavbarActions>
                </NavbarMenuItems>
            </NavbarContent>

            <MobileNavigation id="mobile-navigation" $open={menuOpen}>
                {navigationItems.map((item) => (
                    <NavLink
                        key={item.label}
                        href={item.href}
                        $active={pathname === item.href}
                        onClick={() => setMenuOpen(false)}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </MobileNavigation>
        </NavbarContainer>
    );
}
