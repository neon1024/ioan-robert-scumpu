"use client";

import Link from "next/link";

import {
    Copyright,
    Credits,
    FooterBottomContainer,
    FooterBottomContent,
    FooterContainer,
    FooterUpperContainer,
    FooterUpperContent,
    Identity,
    Name,
    Profession,
    SocialLink,
    SocialLinks,
} from "./styles";

import { useEffect, useState } from "react";

import { NAME, PATHS, ROLE, SOCIALS } from "../../constants";

export default function Footer() {
    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => setCurrentYear(new Date().getFullYear()), []);

    return (
        <FooterContainer>
            <FooterUpperContainer>
                <FooterUpperContent>
                    <Identity>
                        <Name>{NAME}</Name>
                        <Profession>{ROLE}</Profession>
                    </Identity>

                    <SocialLinks>
                        <SocialLink
                            href={SOCIALS.GITHUB}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    fill="currentColor"
                                    d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.54-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
                                />
                            </svg>
                        </SocialLink>

                        <SocialLink
                            href={SOCIALS.LINKEDIN}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    fill="currentColor"
                                    d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.44H4.97V9h2.96v9.44ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm11.99 10.73h-2.96v-4.59c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.67H9.25V9h2.84v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 3 0 3.55 1.97 3.55 4.54v5.13Z"
                                />
                            </svg>
                        </SocialLink>

                        <SocialLink
                            as={Link}
                            href={PATHS.CONTACT}
                            aria-label="Contact me"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <rect
                                    x="3"
                                    y="5"
                                    width="18"
                                    height="14"
                                    rx="2"
                                />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                        </SocialLink>
                    </SocialLinks>
                </FooterUpperContent>
            </FooterUpperContainer>

            <FooterBottomContainer>
                <FooterBottomContent>
                    <Copyright>
                        © {currentYear ?? ""} {NAME}. All rights reserved.
                    </Copyright>

                    <Credits>Designed & built by me.</Credits>
                </FooterBottomContent>
            </FooterBottomContainer>
        </FooterContainer>
    );
}
