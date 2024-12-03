import { z } from "zod";

// Schema for creating a new QuestionSet
export const QuestionSetSchema = z.object({
  name: z
    .string()
    .min(3, "Name is required and should be at least 3 characters."),
  description: z.string().optional(),
  classId: z.string().uuid("Invalid class ID format."),
  status: z
    .enum(["ACTIVE", "PENDING", "SUBMITTED"])
    .refine((status) => ["ACTIVE", "PENDING", "SUBMITTED"].includes(status), {
      message: "Invalid status value.",
    }),
  activeTime: z.coerce.date(),
  duration: z.coerce.date(),
  subjectId: z.string().uuid("Invalid subject ID UUID format."),
  tutorId:z.string().uuid("Invalid Tutor id UUID")
   // Will cast the string to a Date if valid
});

// Schema for updating an existing QuestionSet
export const updateQuestionSetSchema = z.object({
  name: z
    .string()
    .min(3, "Name is required and should be at least 3 characters.")
    .optional(),
  description: z.string().optional(),
  classId: z.string().uuid("Invalid class ID format.").optional(),
  status: z
    .enum(["ACTIVE", "PENDING", "SUBMITTED"])
    .refine((status) => ["ACTIVE", "PENDING", "SUBMITTED"].includes(status), {
      message: "Invalid status value.",
    })
    .optional(),
  activeTime: z.coerce.date().optional(), // Will cast the string to a Date if valid
});

// Type inference for Create and Update DTOs
export type QuestionSetRequestDto = z.infer<typeof QuestionSetSchema>;
export type UpdateQuestionSetRequestDto = z.infer<typeof updateQuestionSetSchema>;
