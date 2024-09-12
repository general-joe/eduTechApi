import { z } from "zod";

export const classesSchema = z.object({
  name: z
    .string({ required_error: "The class name is required" })
    .trim()
    .min(1, { message: "class name can't be empty" }),
  description: z
    .string({ required_error: "A description is needed" })
    .trim()
    .min(1, { message: "Description can't be empty" }).optional(),
});

export const UpdateclassesSchema = z.object({
  name: z
    .string({ required_error: "The class name is required" })
    .trim()
    .min(1, { message: "Class name  can't be empty" })
    .optional(),
  description: z
    .string({ required_error: "A description is needed" })
    .trim()
    .min(1, { message: "Description can't be empty" })
    .optional(),
});

export type ClassesRequestDto = z.infer<typeof classesSchema>;
export type UpdateClassesRequestDto = z.infer<typeof UpdateclassesSchema>;
