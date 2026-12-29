"use client";

import PrimaryButton from "@/app/components/Buttons/PrimaryButton/PrimaryButton";
import SecondaryButton from "@/app/components/Buttons/SecondaryButton/SecondaryButton";
import { NAME, PATHS, ROLE } from "@/app/constants";
import {
    Accent,
    Actions,
    Bottom,
    Container,
    Content,
    Description,
    Eyebrow,
    Heading,
    Location,
    ScrollIndicator,
    Status,
} from "./styles";

export default function Hero() {
    return (
        <Container>
            <Content>
                <Eyebrow>
                    <Status />
                    {ROLE}
                </Eyebrow>

                <Heading>
                    Building software
                    <br />
                    with <Accent>purpose.</Accent>
                </Heading>

                <Description>
                    I'm {NAME}, a software engineer focused on building
                    reliable, thoughtful and scalable web applications.
                </Description>

                <Actions>
                    <PrimaryButton href={PATHS.PORTFOLIO}>
                        Explore my work
                    </PrimaryButton>

                    <SecondaryButton href={PATHS.CONTACT}>
                        Get in touch
                    </SecondaryButton>
                </Actions>
            </Content>

            <Bottom>
                <Location>CLUJ-NAPOCA, ROMANIA</Location>
                <ScrollIndicator>
                    SCROLL TO EXPLORE <span>↓</span>
                </ScrollIndicator>
            </Bottom>
        </Container>
    );
}
