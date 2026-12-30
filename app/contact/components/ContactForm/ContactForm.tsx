"use client";

import { FormEvent, useState } from "react";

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
    TextArea,
} from "../../styles";

import SubmitButton from "./SubmitButton";

export default function ContactForm() {
    const [status, setStatus] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        setIsSubmitting(true);
        setStatus("");

        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    subject: formData.get("subject"),
                    message: formData.get("message"),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setStatus(data.error || "Failed to send your message.");
                return;
            }

            setStatus("Your message has been sent successfully.");
            form.reset();
        } catch (error) {
            console.error("Contact form submission failed:", error);
            setStatus("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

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

                <SubmitButton isDisabled={isSubmitting}>
                    Send message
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
