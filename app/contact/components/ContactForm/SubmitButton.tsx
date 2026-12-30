import { ReactNode } from "react";
import { SubmitButtonContent, SubmitButtonWrapper } from "./styles";

import { MoveRight } from "lucide-react";

interface Props {
    children: ReactNode;
    isDisabled?: boolean;
}

export default function SubmitButton({ children, isDisabled = false }: Props) {
    return (
        <SubmitButtonWrapper>
            <SubmitButtonContent disabled={isDisabled} type="submit">
                {children} <MoveRight size={18} strokeWidth={1.8} />
            </SubmitButtonContent>
        </SubmitButtonWrapper>
    );
}
