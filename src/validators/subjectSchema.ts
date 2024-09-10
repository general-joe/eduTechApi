import { z } from "zod";

export const SubjectSchema = z.object({
  name: z
    .string({ required_error: "Name of the subject is required" })
    .trim()
    .min(1, { message: "Name of the subject is required" }),
  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(1, { message: "Description is required" }),
});

export type SubjectRequestDto = z.infer<typeof SubjectSchema>;
