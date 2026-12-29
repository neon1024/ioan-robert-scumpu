import Link from "next/link";
import styled from "styled-components";

export const NavbarContainer = styled.header`
    position: sticky;
    top: 0;

    z-index: 10;
    width: 100%;

    background: ${({ theme }) => theme.colors.background};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const NavbarContent = styled.div`
    width: min(100% - 64px, 1200px);
    min-height: 88px;
    margin: 0 auto;

    display: flex;
    align-items: center;
    justify-content: space-between;

    @media (max-width: 640px) {
        width: calc(100% - 40px);
        min-height: 72px;
    }
`;

export const Logo = styled(Link)`
    display: inline-flex;
    align-items: baseline;

    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.8px;
    text-decoration: none;
    white-space: nowrap;

    span {
        color: ${({ theme }) => theme.colors.accent};
    }

    transition: opacity 180ms ease;

    &:hover {
        opacity: 0.7;
    }

    @media (max-width: 380px) {
        font-size: 17px;
    }
`;

export const NavbarMenuItems = styled.div`
    display: flex;

    justify-content: space-between;
    align-items: center;

    gap: 40px;
`;

export const Navigation = styled.nav`
    display: flex;
    align-items: center;
    gap: 40px;

    @media (max-width: 640px) {
        display: none;
    }
`;

export const NavLink = styled(Link)<{ $active?: boolean }>`
    position: relative;
    padding: 8px 0;

    color: ${({ theme, $active }) =>
        $active ? theme.colors.textPrimary : theme.colors.textSecondary};

    font-size: 13px;
    font-weight: ${({ $active }) => ($active ? 500 : 400)};
    letter-spacing: 0.1px;
    text-decoration: none;

    transition: color 180ms ease;

    &::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;

        width: ${({ $active }) => ($active ? "100%" : "0")};
        height: 1px;

        background: ${({ theme }) => theme.colors.accent};
        transition: width 180ms ease;
    }

    &:hover {
        color: ${({ theme }) => theme.colors.textPrimary};
    }

    &:hover::after {
        width: 100%;
    }
`;

export const NavbarActions = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const ThemeToggleButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 40px;
    height: 40px;
    flex-shrink: 0;

    padding: 0;

    background: transparent;
    color: ${({ theme }) => theme.colors.textPrimary};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 50%;

    cursor: pointer;

    &:disabled {
        cursor: wait;
        pointer-events: none;
    }

    transition:
        background 180ms ease,
        border-color 180ms ease,
        color 180ms ease;

    svg {
        width: 18px;
        height: 18px;
    }

    &:hover {
        background: ${({ theme }) => theme.colors.surface};
    }

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        outline-offset: 3px;
    }
`;

export const MobileMenuButton = styled.button<{ $open: boolean }>`
    display: none;

    position: relative;
    align-items: center;
    justify-content: center;

    width: 40px;
    height: 40px;
    flex-shrink: 0;

    padding: 0;

    background: transparent;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 50%;

    cursor: pointer;

    span,
    &::before,
    &::after {
        content: "";
        position: absolute;

        width: 16px;
        height: 1.5px;

        background: ${({ theme }) => theme.colors.textPrimary};

        transition:
            transform 180ms ease,
            opacity 180ms ease;
    }

    span {
        transform: ${({ $open }) => ($open ? "scaleX(0)" : "translateY(0)")};
    }

    &::before {
        transform: ${({ $open }) =>
            $open ? "rotate(45deg)" : "translateY(-5px)"};
    }

    &::after {
        transform: ${({ $open }) =>
            $open ? "rotate(-45deg)" : "translateY(5px)"};
    }

    &:hover {
        background: ${({ theme }) => theme.colors.surface};
    }

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        outline-offset: 3px;
    }

    @media (max-width: 640px) {
        display: flex;
    }
`;

export const MobileNavigation = styled.nav<{ $open: boolean }>`
    display: none;

    @media (max-width: 640px) {
        display: ${({ $open }) => ($open ? "flex" : "none")};

        flex-direction: column;
        gap: 8px;

        width: calc(100% - 40px);
        margin: 0 auto;
        padding: 12px 0 20px;

        a {
            padding: 12px 4px;
            font-size: 14px;
        }
    }
`;
