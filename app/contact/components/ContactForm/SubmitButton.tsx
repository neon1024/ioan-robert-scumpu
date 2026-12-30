import { ReactNode } from "react";
import { SubmitButtonContent, SubmitButtonWrapper } from "./styles";

import { MoveRight } from "lucide-react";

interface Props {
    children: ReactNode;
}

export default function SubmitButton({ children }: Props) {
    return (
        <SubmitButtonWrapper>
            <SubmitButtonContent type="submit">
                {children} <MoveRight size={18} strokeWidth={1.8} />
            </SubmitButtonContent>
        </SubmitButtonWrapper>
    );
}
