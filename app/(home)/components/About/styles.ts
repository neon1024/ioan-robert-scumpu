import Link from "next/link";
import styled from "styled-components";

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
    font-size: 11px;
    letter-spacing: 2px;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 80px;
    margin-top: 48px;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 32px;

        margin-top: 32px;
    }
`;

export const Heading = styled.h2`
    font-size: clamp(32px, 4vw, 52px);
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -1.5px;
    color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Accent = styled.span`
    color: ${({ theme }) => theme.colors.accent};
`;

export const Description = styled.p`
    font-size: 15px;
    line-height: 1.9;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const MoreLink = styled(Link)`
    grid-column: 2;
    width: fit-content;
    color: ${({ theme }) => theme.colors.textPrimary};
    text-decoration: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    padding-bottom: 8px;
    margin-top: 24px;
`;
