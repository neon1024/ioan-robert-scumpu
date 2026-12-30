import * as React from "react";

interface EmailTemplateProps {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export function EmailTemplate({
    name,
    email,
    subject,
    message,
}: EmailTemplateProps) {
    return (
        <div>
            <h1>{subject}</h1>
            <p>
                From {name}, {email}
            </p>
            <p>{message}</p>
        </div>
    );
}
