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
    margin: 40px 0 60px;
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (max-width: 900px) {
        margin: 32px 0 48px;
    }
`;

export const Accent = styled.span`
    color: ${({ theme }) => theme.colors.accent};
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

export const Item = styled.div`
    padding: 36px 32px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};

    &:nth-child(odd) {
        border-right: 1px solid ${({ theme }) => theme.colors.border};
    }

    @media (max-width: 650px) {
        padding: 32px 16px;

        &:nth-child(odd) {
            border-right: none;
        }
    }
`;

export const Number = styled.span`
    font-size: 11px;
    letter-spacing: 1px;
    color: ${({ theme }) => theme.colors.accent};
`;

export const Category = styled.h3`
    font-size: 20px;
    font-weight: 500;
    margin: 24px 0;
    color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Technologies = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`;

export const Technology = styled.span`
    padding: 8px 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textSecondary};
    transition:
        background 0.2s ease,
        color 0.2s ease;

    &:hover {
        background: ${({ theme }) => theme.colors.surface};
        color: ${({ theme }) => theme.colors.textPrimary};
    }
`;
