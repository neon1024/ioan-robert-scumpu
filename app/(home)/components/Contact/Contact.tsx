"use client";

import { PATHS, SOCIALS } from "@/app/constants";
import {
    Actions,
    Arrow,
    Container,
    Content,
    Description,
    Heading,
    Label,
    PrimaryButton,
    SecondaryButton,
} from "./styles";

export default function Contact() {
    return (
        <Container id="contact">
            <Label>05 / CONTACT</Label>

            <Content>
                <Heading>
                    Have a project in mind?
                    <br />
                    <span>Let's talk.</span>
                </Heading>

                <Description>
                    I'm always open to discussing software engineering,
                    interesting projects, and new opportunities.
                </Description>

                <Actions>
                    <PrimaryButton href={PATHS.CONTACT}>
                        Get in touch <Arrow>↗</Arrow>
                    </PrimaryButton>
                </Actions>
            </Content>
        </Container>
    );
}
