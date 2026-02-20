import { z } from "zod";
import contentJson from "../../content.json";

export const ContentSchema = z.object({
  project: z.object({
    name: z.string().min(2),
    domain: z.string().min(3),
    preset: z.enum(["b2b_clean", "d2c_fresh", "premium_bold"]),
  }),
  offer: z.object({
    headline: z.string().min(8),
    subheadline: z.string().min(8),
    promise: z.string().min(12),
    price: z.string().min(1),
    guarantee: z.string().optional().default(""),
  }),
  audience: z.object({
    who: z.string().min(3),
    situation: z.string().min(3),
    pains: z.array(z.string().min(6)).min(2),
    desiredFuture: z.array(z.string().min(6)).min(2),
    differentiators: z.array(z.string().min(8)).min(1),
  }),
  proof: z.object({
    items: z
      .array(
        z.object({
          type: z.enum(["number", "testimonial", "case", "credential"]),
          text: z.string().min(8),
        })
      )
      .min(1),
  }),
  cta: z.object({
    primaryText: z.string().min(2),
    primaryHref: z.string().min(1),
    secondaryText: z.string().optional().default(""),
    secondaryHref: z.string().optional().default(""),
  }),
  sections: z.object({
    benefits: z.array(z.string().min(6)).min(3),
    faq: z.array(z.object({ q: z.string().min(6), a: z.string().min(12) })).min(3),
  }),
  compliance: z.object({
    bannedPhrases: z.array(z.string()).default([]),
    notes: z.string().default(""),
  }),
});

export type Content = z.infer<typeof ContentSchema>;

export function loadContent(): Content {
  return ContentSchema.parse(contentJson);
}
