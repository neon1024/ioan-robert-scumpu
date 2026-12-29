import styled from "styled-components";

export const ContactPageContainer = styled.main`
    flex: 1;
    display: flex;
    flex-direction: column;
`;

export const Container = styled.section`
    width: min(100% - 64px, 1200px);
    margin-inline: auto;
    padding: 64px 0;

    @media (max-width: 768px) {
        width: calc(100% - 40px);
        padding: 32px 0;
    }
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: start;
    margin-top: 32px;

    @media (max-width: 900px) {
        gap: 48px;
    }

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 48px;
    }
`;

export const Information = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;

    @media (max-width: 900px) {
        gap: 16px;
    }
`;

export const Availability = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.875rem;
`;

export const AvailabilityIndicator = styled.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: #7d987b;
`;

export const ContactDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
`;

export const DetailItem = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const DetailLabel = styled.span`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
`;

export const DetailValue = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 1rem;
    text-decoration: none;
    transition: color 0.2s ease;

    span {
        color: ${({ theme }) => theme.colors.accent};
        transition: transform 0.2s ease;
    }

    &:hover {
        color: ${({ theme }) => theme.colors.accent};

        span {
            transform: translate(3px, -3px);
        }
    }
`;

export const SocialLinks = styled.div`
    display: flex;
    gap: 24px;
`;

export const SocialLink = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.95rem;
    text-decoration: none;
    transition: color 0.2s ease;

    span {
        color: ${({ theme }) => theme.colors.accent};
    }

    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
`;

/* Contact form */

export const FormCard = styled.div`
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 12px;
    padding: 36px;

    @media (max-width: 768px) {
        padding: 24px;
    }
`;

export const FormHeader = styled.div`
    margin-bottom: 32px;
`;

export const FormTitle = styled.h2`
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 1.5rem;
    font-weight: 500;
    letter-spacing: -0.03em;
    margin: 0;
`;

export const FormDescription = styled.p`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.875rem;
    line-height: 1.6;
    margin-top: 10px;
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 22px;
`;

export const FieldGroup = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    @media (max-width: 500px) {
        grid-template-columns: 1fr;
    }
`;

export const Field = styled.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    min-width: 0;
`;

export const Label = styled.label`
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.8rem;
    font-weight: 500;
`;

const FormControl = styled.input`
    width: 100%;
    box-sizing: border-box;
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 6px;
    padding: 13px 14px;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: inherit;
    font-size: 0.875rem;
    outline: none;
    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &::placeholder {
        color: ${({ theme }) => theme.colors.textSecondary};
        opacity: 0.7;
    }

    &:focus {
        border-color: ${({ theme }) => theme.colors.accent};
        box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.accent}20;
    }
`;

export const Input = styled(FormControl)``;

export const TextArea = styled.textarea`
    width: 100%;
    box-sizing: border-box;
    min-height: 140px;
    resize: vertical;
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 6px;
    padding: 13px 14px;
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.6;
    outline: none;
    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &::placeholder {
        color: ${({ theme }) => theme.colors.textSecondary};
        opacity: 0.7;
    }

    &:focus {
        border-color: ${({ theme }) => theme.colors.accent};
        box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.accent}20;
    }
`;

export const SubmitButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    background: ${({ theme }) => theme.colors.textPrimary};
    color: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.textPrimary};
    border-radius: 6px;
    padding: 15px 18px;
    font-family: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition:
        background 0.2s ease,
        border-color 0.2s ease;

    span {
        font-size: 1rem;
        transition: transform 0.2s ease;
    }

    &:hover {
        background: ${({ theme }) => theme.colors.accent};
        border-color: ${({ theme }) => theme.colors.accent};

        span {
            transform: translate(3px, -3px);
        }
    }

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.accent};
        outline-offset: 3px;
    }

    svg {
        transition: transform 0.2s ease;
    }

    &:hover svg {
        transform: translate(3px, -3px);
    }
`;

export const StatusMessage = styled.p`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.8rem;
    line-height: 1.6;
    margin: 0;
`;

export const FormFooter = styled.p`
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.75rem;
    line-height: 1.6;
    margin-top: 24px;
`;
