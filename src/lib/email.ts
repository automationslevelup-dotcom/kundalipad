import "server-only";
import { Resend } from "resend";

interface Mail { to: string; subject: string; text: string; replyTo?: string }

/** Never throws: a saved signup must not fail because email did. */
export async function sendMail(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) { console.warn("Email skipped: RESEND_API_KEY/EMAIL_FROM not set"); return false; }
  try {
    const { error } = await new Resend(key).emails.send({ from, ...mail });
    if (error) console.error("Resend error:", error.message);
    return !error;
  } catch (e) {
    console.error("Resend failed:", e);
    return false;
  }
}
