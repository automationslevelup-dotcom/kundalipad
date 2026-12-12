import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { Todo } from "@/components/Todo";

export const metadata: Metadata = { title: "Refund policy", alternates: { canonical: "/refund" } };

export default function Refund() {
  return (
    <Legal title="Refund policy">
      <p>Paid plans are not on sale yet, so this website takes no payments. Joining a waitlist costs nothing.</p>
      <p><Todo>before payments open, state refund window, eligibility, method, timeline and cancellation terms</Todo></p>
    </Legal>
  );
}
