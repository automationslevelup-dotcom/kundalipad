import { z } from "zod";

const email = z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address"));
const name = z.string().trim().min(2, "Enter your name").max(80);
/** Hidden field: humans leave it empty. */
const website = z.string().max(200).optional();

export const waitlistSchema = z.object({
  email,
  name,
  phone: z.string().trim().regex(/^$|^[+()\-\s\d]{7,20}$/, "Enter a valid phone number").optional(),
  plan: z.enum(["growth", "unlimited"]),
  website,
});

export const contactSchema = z.object({
  email,
  name,
  message: z.string().trim().min(10, "Message is too short").max(4000),
  website,
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type WaitlistEntry = Omit<WaitlistInput, "website"> & { createdAt: string };
export type ContactEntry = Omit<ContactInput, "website"> & { createdAt: string };
