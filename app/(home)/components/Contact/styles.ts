import styled from "styled-components";

import Link from "next/link";

export const Container = styled.section`
    width: min(100% - 64px, 1200px);
    margin-inline: auto;
    padding: 64px 0;
    border-top: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 900px) {
        padding: 32px 0;
    }
`;

export const Label = styled.span`
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 1.5px;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Content = styled.div`
    max-width: 760px;
    margin-top: 48px;

    @media (max-width: 900px) {
        margin-top: 32px;
    }
`;

export const Heading = styled.h2`
    font-size: clamp(40px, 6vw, 72px);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -2.5px;
    color: ${({ theme }) => theme.colors.textPrimary};

    span {
        color: ${({ theme }) => theme.colors.accent};
    }

    @media (max-width: 768px) {
        letter-spacing: -1.5px;
    }
`;

export const Description = styled.p`
    max-width: 480px;
    margin-top: 28px;
    font-size: 15px;
    line-height: 1.9;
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

export const PrimaryButton = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 16px 24px;
    background: ${({ theme }) => theme.colors.textPrimary};
    color: ${({ theme }) => theme.colors.background};
    text-decoration: none;
    font-size: 14px;
    transition: opacity 0.2s ease;

    &:hover {
        opacity: 0.8;
    }
`;

export const SecondaryButton = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 16px 24px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textPrimary};
    text-decoration: none;
    font-size: 14px;
    transition: background 0.2s ease;

    &:hover {
        background: ${({ theme }) => theme.colors.surface};
    }
`;

export const Arrow = styled.span`
    font-size: 16px;
    line-height: 1;
`;
