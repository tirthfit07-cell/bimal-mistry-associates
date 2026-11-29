import { z } from "zod";

export const indianPhoneRegex = /^[+]?[0-9\s-]{10,15}$/;

export const baseEnquirySchema = z.object({
  mode: z.enum(["contact", "consultation"]),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  mobile: z
    .string()
    .trim()
    .regex(
      indianPhoneRegex,
      "Please enter a valid 10 to 15 digit mobile number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  service: z
    .string()
    .trim()
    .min(2, "Please select a service category.")
    .max(100),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a brief summary (at least 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
  preferredDate: z.string().trim().optional(),
  preferredTime: z.string().trim().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm the acknowledgement checkbox before submitting.",
  }),
  // Honeypot field: must remain empty
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export const consultationEnquirySchema = baseEnquirySchema.superRefine(
  (data, ctx) => {
    if (data.mode === "consultation") {
      if (!data.preferredDate || data.preferredDate.trim().length < 4) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferredDate"],
          message: "Please choose a preferred date.",
        });
      } else {
        const chosen = new Date(data.preferredDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (Number.isNaN(chosen.getTime()) || chosen < today) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["preferredDate"],
            message: "Preferred date cannot be in the past.",
          });
        }
      }

      if (!data.preferredTime || data.preferredTime.trim().length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferredTime"],
          message: "Please select a preferred time window.",
        });
      }
    }
  }
);

export type EnquiryFormValues = z.infer<typeof consultationEnquirySchema>;
