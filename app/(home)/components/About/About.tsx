"use client";

import { PATHS, ROLE } from "@/app/constants";

import {
    Accent,
    Container,
    Content,
    Description,
    Heading,
    Label,
    MoreLink,
} from "./styles";

export default function About() {
    return (
        <Container>
            <Label>01 / ABOUT</Label>

            <Content>
                <Heading>
                    An engineer driven by
                    <Accent> curiosity</Accent> and
                    <Accent> problem-solving.</Accent>
                </Heading>

                <Description>
                    With a background in Computer Science and a focus on
                    Software Engineering, I enjoy understanding how things work
                    and turning ideas into functional, maintainable software.
                    <br />
                    <br />
                    Currently working as a {ROLE}, while pursuing my Master's
                    degree in Software Engineering.
                </Description>

                <MoreLink href={PATHS.PORTFOLIO}>
                    More about me <span>↗</span>
                </MoreLink>
            </Content>
        </Container>
    );
}
