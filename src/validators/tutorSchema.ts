import { z } from "zod";

export const tutorSchema = z.object({
  firstName: z
    .string({ required_error: "First name is required" })
    .trim()
    .min(1, { message: "First name can't be empty" }),
  lastName: z
    .string({ required_error: "Last name is required" })
    .trim()
    .min(1, { message: "Last name can't be empty" }),
  otherName: z.string().optional(),
  gender: z
    .string({ required_error: "Gender is required" })
    .trim()
    .min(1, { message: "Gender can't be empty" }),
  email: z
    .string({ required_error: "Email is required" })
    .email({ message: "Invalid email address" }),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" }),
  photoUrl: z.string().optional(),
  photoKey: z.string().optional(),
});

export const updateTutorSchema = z.object({
  firstName: z
    .string({ required_error: "Email is required" })
    .trim()
    .min(1, { message: "First name can't be empty" })
    .optional(),
  lastName: z
    .string()

    .min(1, { message: "Last name can't be empty" })
    .trim()
    .optional(),
  otherName: z.string().optional(),
  gender: z
    .string()
    .trim()
    .min(1, { message: "Gender can't be empty" })
    .optional(),
  email: z.string().email({ message: "Invalid email address" }).optional(),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .optional(),
  photoUrl: z.string().optional(),
  photoKey: z.string().optional(),
});

export type TutorRequestDto = z.infer<typeof tutorSchema>;
export type UpdateTutorRequestDto = z.infer<typeof updateTutorSchema>;
