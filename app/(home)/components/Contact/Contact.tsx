"use client";

import PrimaryButton from "@/app/components/Buttons/PrimaryButton/PrimaryButton";
import { PATHS } from "@/app/constants";
import {
    Actions,
    Container,
    Content,
    Description,
    Heading,
    Label,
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
                        Get in touch
                    </PrimaryButton>
                </Actions>
            </Content>
        </Container>
    );
}
