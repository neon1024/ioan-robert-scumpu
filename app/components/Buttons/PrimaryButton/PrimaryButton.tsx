import { MoveUpRight } from "lucide-react";

import { ReactNode } from "react";
import { PrimaryButtonContainer, PrimaryButtonWrapper } from "./styles";

interface Props {
    href: string;
    children?: ReactNode;
}

export default function PrimaryButton({ href, children }: Props) {
    return (
        <PrimaryButtonWrapper>
            <PrimaryButtonContainer href={href}>
                {children} <MoveUpRight size={18} strokeWidth={1.8} />
            </PrimaryButtonContainer>
        </PrimaryButtonWrapper>
    );
}
