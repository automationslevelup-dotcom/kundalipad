import { handleForm } from "@/lib/api";
import { addToWaitlist } from "@/lib/db";
import { sendMail } from "@/lib/email";
import { waitlistSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  return handleForm(req, {
    scope: "waitlist",
    limit: 5,
    schema: waitlistSchema,
    handle: async ({ website: _honeypot, ...data }) => {
      const isNew = await addToWaitlist({ ...data, createdAt: new Date().toISOString() });
      if (isNew) {
        await sendMail({
          to: data.email,
          subject: "You're on the KundaliPad waitlist",
          text: `Namaste,\n\nYou are on the waitlist for the KundaliPad ${data.plan === "growth" ? "Growth" : "Unlimited"} plan. The plan is not available yet; we will email you when it opens.\n\nIf you did not sign up, ignore this email or reply to ask us to delete your details.\n\nKundaliPad`,
        });
      }
      // Same reply either way, so nobody can probe who has signed up.
      return "You're on the list. We'll email you when paid plans open.";
    },
  });
}
