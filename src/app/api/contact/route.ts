import { handleForm } from "@/lib/api";
import { addContact } from "@/lib/db";
import { sendMail } from "@/lib/email";
import { contactSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  return handleForm(req, {
    scope: "contact",
    limit: 3,
    schema: contactSchema,
    handle: async ({ website: _honeypot, ...data }) => {
      await addContact({ ...data, createdAt: new Date().toISOString() });
      if (process.env.CONTACT_TO) {
        await sendMail({ to: process.env.CONTACT_TO, replyTo: data.email, subject: "KundaliPad contact form", text: `From: ${data.name} <${data.email}>\n\n${data.message}` });
      }
      return "Message received. We'll reply by email.";
    },
  });
}
