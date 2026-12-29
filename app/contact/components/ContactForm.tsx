"use client";

import { FormEvent, useState } from "react";

import { ArrowUpRight } from "lucide-react";

import {
    Field,
    FieldGroup,
    Form,
    FormCard,
    FormDescription,
    FormFooter,
    FormHeader,
    FormTitle,
    Input,
    Label,
    StatusMessage,
    SubmitButton,
    TextArea,
} from "../styles";

export default function ContactForm() {
    const [status, setStatus] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setStatus(
            "Email delivery is not configured yet. Please contact me directly using the email address provided.",
        );
    }

    return (
        <FormCard>
            <FormHeader>
                <FormTitle>Send me a message</FormTitle>
                <FormDescription>
                    Fill in the details below and I'll get back to you.
                </FormDescription>
            </FormHeader>

            <Form onSubmit={handleSubmit}>
                <FieldGroup>
                    <Field>
                        <Label htmlFor="name">Your name</Label>
                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            autoComplete="name"
                            maxLength={100}
                            required
                        />
                    </Field>

                    <Field>
                        <Label htmlFor="email">Email address</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            autoComplete="email"
                            maxLength={254}
                            required
                        />
                    </Field>
                </FieldGroup>

                <Field>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="What would you like to discuss?"
                        maxLength={150}
                        required
                    />
                </Field>

                <Field>
                    <Label htmlFor="message">Message</Label>
                    <TextArea
                        id="message"
                        name="message"
                        placeholder="Write your message here..."
                        rows={5}
                        maxLength={5000}
                        required
                    />
                </Field>

                <SubmitButton type="submit">
                    Send message
                    <ArrowUpRight size={18} strokeWidth={1.8} />
                </SubmitButton>

                {status && (
                    <StatusMessage role="status">{status}</StatusMessage>
                )}
            </Form>

            <FormFooter>
                Your information will only be used to respond to your message.
            </FormFooter>
        </FormCard>
    );
}
