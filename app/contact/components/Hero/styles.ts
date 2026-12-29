import styled from "styled-components";

export const Eyebrow = styled.p`
    color: ${({ theme }) => theme.colors.accent};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    margin-bottom: 28px;
`;

export const Heading = styled.h1`
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: clamp(2.8rem, 6vw, 5rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 1.08;
    margin: 0;

    span {
        color: ${({ theme }) => theme.colors.accent};
    }

    @media (max-width: 768px) {
        font-size: clamp(2.6rem, 10vw, 3.8rem);
    }
`;

export const Description = styled.p`
    max-width: 560px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1rem;
    line-height: 1.8;
    margin-top: 24px;
`;
