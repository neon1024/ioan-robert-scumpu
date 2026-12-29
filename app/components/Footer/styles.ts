import styled from "styled-components";

export const FooterContainer = styled.footer`
    width: 100%;

    margin-top: auto;

    padding: 32px 0 24px;
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.background};
`;

export const FooterUpperContainer = styled.div`
    width: 100%;

    display: flex;
    justify-content: center;
    align-items: center;
`;

export const FooterUpperContent = styled.div`
    width: min(100% - 64px, 1200px);

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding-bottom: 32px;

    @media (max-width: 600px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
    }
`;

export const Identity = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
`;

export const Name = styled.span`
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.3px;
`;

export const Profession = styled.span`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 13px;
`;

export const SocialLinks = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
`;

export const SocialLink = styled.a`
    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.colors.textSecondary};
    transition:
        color 0.2s ease,
        transform 0.2s ease;

    svg {
        width: 19px;
        height: 19px;
    }

    &:hover {
        color: ${({ theme }) => theme.colors.textPrimary};
        transform: translateY(-2px);
    }

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        outline-offset: 4px;
        border-radius: 3px;
    }
`;

export const FooterBottomContainer = styled.div`
    width: 100%;

    display: flex;
    justify-content: center;
    align-items: center;

    border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FooterBottomContent = styled.div`
    width: min(100% - 64px, 1200px);

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 20px;

    @media (max-width: 600px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
`;

export const Copyright = styled.span`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 12px;
`;

export const Credits = styled.span`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 12px;
`;
