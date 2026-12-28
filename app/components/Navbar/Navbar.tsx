"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { NAME, PATHS, THEMES } from "@/app/constants";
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

import MoonIcon from "./MoonIcon";
import SunIcon from "./SunIcon";
import ThemePlaceholder from "./ThemePlaceholder";

const navigationItems = [
    { label: "Home", href: PATHS.HOME },
    { label: "Portfolio", href: PATHS.PORTFOLIO },
    { label: "Contact", href: PATHS.CONTACT },
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    const { mode, initialized, toggleTheme } = useThemeMode();

    return (
        <NavbarContainer>
            <NavbarContent>
                <Logo href={PATHS.HOME}>
                    {NAME}
                    <span>.</span>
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
                            disabled={!initialized}
                            onClick={toggleTheme}
                            aria-label={`Switch to ${mode === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT} theme`}
                            title={`Switch to ${mode === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT} theme`}
                        >
                            {initialized ? (
                                mode === THEMES.LIGHT ? (
                                    <MoonIcon />
                                ) : (
                                    <SunIcon />
                                )
                            ) : (
                                <ThemePlaceholder />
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
