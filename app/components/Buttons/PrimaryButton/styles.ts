import Link from "next/link";
import styled from "styled-components";

export const PrimaryButtonWrapper = styled.div`
    position: relative;
    width: fit-content;

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        background: ${({ theme }) => theme.colors.textPrimary};
    }
`;

export const PrimaryButtonContainer = styled(Link)`
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 24px;
    padding: 16px 24px;

    background: ${({ theme }) => theme.colors.textPrimary};
    color: ${({ theme }) => theme.colors.background};

    text-decoration: none;
    font-size: 14px;
    font-weight: 600;

    transition: transform 0.25s ease;

    &:hover {
        transform: translate(4px, -4px);
        background: ${({ theme }) => theme.colors.primary};
    }
`;
