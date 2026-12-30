"use client";

import ContactForm from "./ContactForm/ContactForm";

import { SOCIALS } from "@/app/constants";
import {
    Availability,
    AvailabilityIndicator,
    ContactDetails,
    Container,
    Content,
    DetailItem,
    DetailLabel,
    DetailValue,
    Information,
    SocialLink,
    SocialLinks,
} from "../styles";

import Hero from "./Hero/Hero";

export default function Contact() {
    return (
        <Container>
            <Content>
                <Information>
                    <Hero />

                    <Availability>
                        <AvailabilityIndicator />
                        <span>Open to interesting opportunities</span>
                    </Availability>

                    <ContactDetails>
                        <DetailItem>
                            <DetailLabel>Email</DetailLabel>
                            <DetailValue href={`mailto:${SOCIALS.EMAIL}`}>
                                {SOCIALS.EMAIL}
                                <span>↗</span>
                            </DetailValue>
                        </DetailItem>

                        <DetailItem>
                            <DetailLabel>Social profiles</DetailLabel>

                            <SocialLinks>
                                <SocialLink
                                    href={SOCIALS.LINKEDIN}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    LinkedIn <span>↗</span>
                                </SocialLink>

                                <SocialLink
                                    href={SOCIALS.GITHUB}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GitHub <span>↗</span>
                                </SocialLink>
                            </SocialLinks>
                        </DetailItem>
                    </ContactDetails>
                </Information>
                <ContactForm />
            </Content>
        </Container>
    );
}
