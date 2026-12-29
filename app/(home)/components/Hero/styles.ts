import Link from "next/link";
import styled from "styled-components";

export const Container = styled.section`
    width: min(100% - 64px, 1200px);
    margin-inline: auto;

    min-height: calc(100vh - 80px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    padding: 64px 0;

    @media (max-width: 900px) {
        padding: 32px 0;
    }
`;

export const Content = styled.div`
    max-width: 900px;
`;

export const Eyebrow = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 12px;
    letter-spacing: 2px;
    font-weight: 600;
    margin-bottom: 48px;

    @media (max-width: 900px) {
        margin-bottom: 32px;
    }
`;

export const Status = styled.span`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accent};
`;

export const Heading = styled.h1`
    /* due to some fonts, the first character may have a space before it */
    text-indent: -8px;
    font-size: clamp(52px, 8vw, 104px);
    font-weight: 500;
    line-height: 1.05;
    letter-spacing: -5px;
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (max-width: 600px) {
        letter-spacing: -2px;
        text-indent: -4px;
    }
`;

export const Accent = styled.span`
    color: ${({ theme }) => theme.colors.accent};
`;

export const Description = styled.p`
    max-width: 560px;
    margin-top: 32px;
    font-size: 18px;
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 40px;

    @media (max-width: 480px) {
        flex-direction: column;
        align-items: stretch;
    }
`;

export const Bottom = styled.div`
    padding: 32px 0 0 0;
    display: flex;
    justify-content: space-between;

    @media (max-width: 600px) {
        font-size: 10px;
    }
`;

export const Location = styled.span`
    font-size: 11px;
    letter-spacing: 1.5px;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ScrollIndicator = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
    letter-spacing: 1.2px;
    color: ${({ theme }) => theme.colors.textSecondary};

    span {
        display: inline-block;
        font-size: 16px;
        animation: scrollBounce 1.25s ease-in-out infinite;
    }

    @keyframes scrollBounce {
        0%,
        100% {
            transform: translateY(0);
        }

        50% {
            transform: translateY(8px);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        span {
            animation: none;
        }
    }
`;
