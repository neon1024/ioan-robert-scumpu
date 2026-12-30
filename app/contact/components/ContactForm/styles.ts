import styled from "styled-components";

export const SubmitButtonWrapper = styled.div`
    position: relative;
    width: 100%;
    overflow: hidden;

    background: ${({ theme }) => theme.colors.accent};
`;

export const SubmitButtonContent = styled.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    background: ${({ theme }) => theme.colors.textPrimary};
    color: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.textPrimary};

    padding: 16px 24px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;

    cursor: pointer;

    transition: transform 0.25s ease;

    span,
    svg {
        transition: transform 0.25s ease;
    }

    &:hover {
        transform: translateX(12px);

        span,
        svg {
            transform: translateX(3px);
        }
    }

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        outline-offset: -3px;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }
`;
