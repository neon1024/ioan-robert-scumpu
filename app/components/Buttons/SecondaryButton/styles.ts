import Link from "next/link";
import styled from "styled-components";

export const SecondaryButtonWrapper = styled.div`
    position: relative;
    width: fit-content;

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        background: ${({ theme }) => theme.colors.accent};
    }
`;

export const SecondaryButtonContainer = styled(Link)`
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 24px;
    padding: 16px 24px;

    background: transparent;
    color: ${({ theme }) => theme.colors.textPrimary};
    border: 1px solid ${({ theme }) => theme.colors.border};

    text-decoration: none;
    font-size: 14px;
    font-weight: 500;

    transition:
        transform 0.25s ease,
        background 0.25s ease;

    &:hover {
        transform: translate(4px, -4px);
        background: ${({ theme }) => theme.colors.surface};
    }
`;
