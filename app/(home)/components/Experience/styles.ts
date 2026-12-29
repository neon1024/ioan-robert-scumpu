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

export const Heading = styled.h2`
    font-size: clamp(36px, 5vw, 60px);
    font-weight: 500;
    letter-spacing: -2px;
    margin: 40px 0 64px;
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (max-width: 900px) {
        margin: 32px 0 48px;
    }
`;

export const Accent = styled.span`
    color: ${({ theme }) => theme.colors.accent};
`;

export const SectionLabel = styled.h3`
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1.5px;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 24px;
`;

export const Timeline = styled.div`
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    margin-bottom: 48px;
`;

export const Entry = styled.article`
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 32px;
    padding: 32px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
        gap: 16px;
    }
`;

export const Date = styled.span`
    font-size: 11px;
    letter-spacing: 1px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Details = styled.div`
    max-width: 650px;
`;

export const Title = styled.h4`
    font-size: 20px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Organization = styled.p`
    font-size: 14px;
    margin-top: 8px;
    color: ${({ theme }) => theme.colors.accent};
`;

export const Description = styled.p`
    font-size: 14px;
    line-height: 1.8;
    margin-top: 16px;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const MoreLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 12px;
    width: fit-content;
    padding-bottom: 8px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 14px;
    text-decoration: none;

    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
`;
