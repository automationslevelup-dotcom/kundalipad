import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { Todo } from "@/components/Todo";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal title="Terms of use">
      <h2>The service</h2><p>KundaliPad is software that helps astrologers view charts, write prescriptions and keep client records.</p>
      <h2>Your professional responsibility</h2><p>The advice you give, including upay and ratna, is your own. KundaliPad does not guarantee any outcome and is not a substitute for medical, legal or financial advice.</p>
      <h2>Client data</h2><p>Record a client&apos;s details only with their permission and use them only for your work with that client.</p>
      <h2>Demo</h2><p>The demo is read-only and uses fake data. Do not attempt to disrupt it or enter real client details.</p>
      <h2>Paid plans and availability</h2><p>Paid plans and features marked coming soon are not yet available and may change. <Todo>liability, termination and governing law clauses</Todo></p>
    </Legal>
  );
}
