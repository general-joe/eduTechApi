import { z } from "zod";

export const questionSchema = z.object({
  name: z
    .string({ required_error: "The question name is required" })
    .trim()
    .min(1, { message: "question name can't be empty" }),
  description: z
    .string({ required_error: "A description is needed" })
    .trim()
    .min(1, { message: "Description can't be empty" })
    .optional(),
});

export const UpdateQuestionSchema = z.object({
  name: z
    .string({ required_error: "The question name is required" })
    .trim()
    .min(1, { message: "question name  can't be empty" })
    .optional(),
  description: z
    .string({ required_error: "A description is needed" })
    .trim()
    .min(1, { message: "Description can't be empty" })
    .optional(),
});

export type QuestionRequestDto = z.infer<typeof questionSchema>;
export type UpdateQuestionRequestDto = z.infer<typeof UpdateQuestionSchema>;
