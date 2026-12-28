"use client";

import { PATHS, ROLE } from "@/app/constants";

import {
    Accent,
    Container,
    Date,
    Description,
    Details,
    Entry,
    Heading,
    Label,
    MoreLink,
    Organization,
    SectionLabel,
    Timeline,
    Title,
} from "./styles";

const experience = [
    {
        period: "MAY 2026 — PRESENT",
        title: ROLE,
        organization: "Technology Reply Romania",
        description:
            "Developing and maintaining enterprise banking applications, working across frontend and backend systems.",
        type: "Work",
    },
    {
        period: "FEB 2026 - APRIL 2026",
        title: "Full-Stack Software Developer",
        organization: "Technoloy Reply Romania",
        description:
            "Joined the engineering team as a Full-Stack Developer, contributing to the development of enterprise banking applications across frontend and backend systems.",
        type: "Work",
    },
    {
        period: "DEC 2025 — MAR 2026",
        title: "Software Engineering Intern",
        organization: "Life Is Hard",
        description:
            "Contributed to web application development using Laravel, PHP, Vue.js and MariaDB.",
        type: "Work",
    },
];

const education = [
    {
        period: "2025 — 2027",
        title: "MSc Software Engineering",
        organization: "Babeș-Bolyai University",
        description:
            "Master's degree focused on advanced software engineering concepts and practices.",
        type: "Education",
    },
    {
        period: "2022 — 2025",
        title: "BSc Computer Science",
        organization: "Babeș-Bolyai University",
        description:
            "Bachelor's degree in Computer Science, taught in English.",
        type: "Education",
    },
];

export default function Experience() {
    return (
        <Container>
            <Label>04 / BACKGROUND</Label>

            <Heading>
                Experience & <Accent>education.</Accent>
            </Heading>

            <SectionLabel>PROFESSIONAL EXPERIENCE</SectionLabel>

            <Timeline>
                {experience.map((item) => (
                    <Entry key={item.title}>
                        <Date>{item.period}</Date>

                        <Details>
                            <Title>{item.title}</Title>
                            <Organization>{item.organization}</Organization>
                            <Description>{item.description}</Description>
                        </Details>
                    </Entry>
                ))}
            </Timeline>

            <SectionLabel>EDUCATION</SectionLabel>

            <Timeline>
                {education.map((item) => (
                    <Entry key={item.title}>
                        <Date>{item.period}</Date>

                        <Details>
                            <Title>{item.title}</Title>
                            <Organization>{item.organization}</Organization>
                            <Description>{item.description}</Description>
                        </Details>
                    </Entry>
                ))}
            </Timeline>

            <MoreLink href={PATHS.PORTFOLIO}>
                View full background <span>↗</span>
            </MoreLink>
        </Container>
    );
}
