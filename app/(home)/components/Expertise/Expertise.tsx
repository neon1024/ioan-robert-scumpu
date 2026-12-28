"use client";

import {
    Accent,
    Category,
    Container,
    Grid,
    Heading,
    Item,
    Label,
    Number,
    Technologies,
    Technology,
} from "./styles";

const expertise = [
    {
        category: "Frontend Development",
        technologies: [
            "React",
            "TypeScript",
            "Next.js",
            "JavaScript",
            "HTML",
            "CSS",
        ],
    },
    {
        category: "Backend Development",
        technologies: ["Java", "Spring Boot", "PHP", "Laravel", "REST APIs"],
    },
    {
        category: "Databases & Messaging",
        technologies: ["PostgreSQL", "Elasticsearch", "Kafka"],
    },
    {
        category: "Tools & Infrastructure",
        technologies: ["Git", "Linux", "Maven", "npm"],
    },
];

export default function Expertise() {
    return (
        <Container>
            <Label>03 / EXPERTISE</Label>

            <Heading>
                My technical <Accent>toolkit.</Accent>
            </Heading>

            <Grid>
                {expertise.map((item, index) => (
                    <Item key={index}>
                        <Number>0{index + 1}</Number>

                        <Category>{item.category}</Category>

                        <Technologies>
                            {item.technologies.map((technology) => (
                                <Technology key={technology}>
                                    {technology}
                                </Technology>
                            ))}
                        </Technologies>
                    </Item>
                ))}
            </Grid>
        </Container>
    );
}
