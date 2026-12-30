import { SOCIALS } from "@/app/constants";
import { Resend } from "resend";
import { EmailTemplate } from "../../components/Email/EmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const { name, email, subject, message } = await request.json();

        if (!name || !email || !subject || !message) {
            return Response.json(
                { error: "All fields are required." },
                { status: 400 },
            );
        }

        const { data, error } = await resend.emails.send({
            from: `${name} <onboarding@resend.dev>`,
            to: [SOCIALS.EMAIL],
            replyTo: email,
            subject: "Opportunity",
            react: EmailTemplate({
                name: name,
                email: email,
                subject: subject,
                message: message,
            }),
        });

        if (error) {
            console.error("Resend error:", error);

            return Response.json(
                { error: "Failed to send email." },
                { status: 500 },
            );
        }

        return Response.json({ success: true, data });
    } catch (error) {
        console.error("Contact form error:", error);

        return Response.json(
            { error: "Internal server error." },
            { status: 500 },
        );
    }
}
