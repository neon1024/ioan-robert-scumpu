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
    margin: 40px 0 60px;
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (max-width: 900px) {
        margin: 32px 0 48px;
    }
`;

export const Accent = styled.span`
    color: ${({ theme }) => theme.colors.accent};
`;

export const Projects = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

export const Project = styled(Link)`
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 32px;
    min-height: 280px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    text-decoration: none;
    transition:
        border-color 0.2s ease,
        transform 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.accent};
        transform: translateY(-4px);
    }
`;

export const Number = styled.span`
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ProjectName = styled.h3`
    font-size: 25px;
    font-weight: 500;
    margin: 40px 0 16px;
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (max-width: 900px) {
        margin: 32px 0 16px;
    }
`;

export const Description = styled.p`
    font-size: 14px;
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Technologies = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: auto;
    padding-top: 28px;

    span {
        padding: 7px 10px;
        border: 1px solid ${({ theme }) => theme.colors.border};
        font-size: 11px;
        color: ${({ theme }) => theme.colors.textSecondary};
    }
`;

export const ProjectArrow = styled.span`
    position: absolute;
    top: 28px;
    right: 32px;
    font-size: 18px;
    color: ${({ theme }) => theme.colors.textSecondary};

    ${Project}:hover & {
        color: ${({ theme }) => theme.colors.accent};
    }
`;

export const MoreLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 12px;
    width: fit-content;
    margin-top: 40px;
    padding-bottom: 8px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 14px;
    text-decoration: none;

    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
`;
