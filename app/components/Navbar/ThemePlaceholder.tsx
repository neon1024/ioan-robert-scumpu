import styled, { keyframes } from "styled-components";

const pulse = keyframes`
    0%, 100% {
        opacity: 0.35;
    }

    50% {
        opacity: 0.8;
    }
`;

const Placeholder = styled.span`
    width: 18px;
    height: 18px;
    border: 2px solid ${({ theme }) => theme.colors.textSecondary};
    border-radius: 50%;
    animation: ${pulse} 1s ease-in-out infinite;
`;

export default function ThemePlaceholder() {
    return <Placeholder aria-hidden="true" />;
}
