import { z } from "zod";

export const UpdateGradeSchema = z.object({
  name: z
    .string({ required_error: "Grade is required" })
    .trim()
    .min(1, { message: "Grade is required" })
    .optional(),
  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(1, { message: "Description is required" })
    .optional(),
});

export const GradeSchema = z.object({
  name: z
    .string({ required_error: "Grade is required" })
    .trim()
    .min(1, { message: "Grade is required" }),
  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(1, { message: "Description is required" })
    .optional(),
});

export type GradeRequestDto = z.infer<typeof GradeSchema>;
export type UpdateGradeRequestDto = z.infer<typeof UpdateGradeSchema>;
