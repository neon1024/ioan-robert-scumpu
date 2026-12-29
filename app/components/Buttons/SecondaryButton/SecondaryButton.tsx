"use client";

import { ReactNode } from "react";

import { MoveUpRight } from "lucide-react";
import { SecondaryButtonContainer, SecondaryButtonWrapper } from "./styles";

interface Props {
    href: string;
    children?: ReactNode;
}

export default function SecondaryButton({ href, children }: Props) {
    return (
        <SecondaryButtonWrapper>
            <SecondaryButtonContainer href={href}>
                {children} <MoveUpRight size={18} strokeWidth={1.8} />
            </SecondaryButtonContainer>
        </SecondaryButtonWrapper>
    );
}
