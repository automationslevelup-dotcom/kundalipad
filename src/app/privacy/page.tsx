import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { Todo } from "@/components/Todo";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal title="Privacy policy">
      <p>This policy covers this website. <Todo>add the policy for data stored inside the KundaliPad application, including client birth details</Todo></p>
      <h2>What we collect here</h2>
      <ul>
        <li>Waitlist: your name, email, optional phone number and chosen plan.</li>
        <li>Contact form: your name, email and message.</li>
        <li>Abuse prevention: a salted hash of your IP address, kept for a short rate-limit window.</li>
        <li>Analytics, if enabled: cookieless, aggregate page views and button clicks through Plausible or Umami. No form contents are sent.</li>
        <li>Your language choice, stored in your own browser.</li>
      </ul>
      <h2>Why, and who processes it</h2>
      <p>We use your details to reply to you and to tell you when plans open. Our providers are Vercel (hosting), MongoDB (database) and Resend (email).</p>
      <h2>Retention and your choices</h2>
      <p>You can ask us to show, correct or delete your details. <Todo>state retention period and grievance contact (DPDP Act)</Todo></p>
    </Legal>
  );
}
