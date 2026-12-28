"use client";

import { PATHS } from "@/app/constants";

import {
    Accent,
    Container,
    Description,
    Heading,
    Label,
    MoreLink,
    Number,
    Project,
    ProjectArrow,
    ProjectName,
    Projects,
    Technologies,
} from "./styles";

const projects = [
    {
        number: "01",
        name: "Personal Website",
        description:
            "A personal website designed to showcase my work, experience and technical background.",
        technologies: ["Next.js", "TypeScript", "Styled Components"],
        link: "https://github.com/neon1024",
    },
    {
        number: "02",
        name: "Project Two",
        description:
            "A software project focused on solving a practical problem through thoughtful engineering.",
        technologies: ["Java", "Spring Boot", "PostgreSQL"],
        link: "https://github.com/neon1024",
    },
];

export default function SelectedProjects() {
    return (
        <Container>
            <Label>02 / SELECTED WORK</Label>

            <Heading>
                Some things I've <Accent>built.</Accent>
            </Heading>

            <Projects>
                {projects.map((project) => (
                    <Project
                        key={project.number}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Number>{project.number}</Number>

                        <ProjectName>{project.name}</ProjectName>

                        <Description>{project.description}</Description>

                        <Technologies>
                            {project.technologies.map((technology) => (
                                <span key={technology}>{technology}</span>
                            ))}
                        </Technologies>

                        <ProjectArrow>↗</ProjectArrow>
                    </Project>
                ))}
            </Projects>

            <MoreLink href={PATHS.PORTFOLIO}>
                View all projects <span>↗</span>
            </MoreLink>
        </Container>
    );
}
