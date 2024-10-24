import { z } from "zod";

// Define the materialType enum
// const materialTypeEnum = z.enum([
//   "PDF",
//   "VIDEO",
//   "AUDIO",
//   "IMAGE",
//   "EXCEL",
//   "WORD",
//   "PRESENTATION",
// ]);

// Create the MaterialSchema
export const MaterialSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .min(1, "Title cannot be empty"),
  description: z.string().optional(),
  // type: materialTypeEnum, // Using the materialType enum here
});

export const UpdateMaterialSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .min(1, "Title cannot be empty")
    .optional(),
  description: z.string().optional(),
  // type: materialTypeEnum.optional(), // Using the materialType enum here
});

export type MaterialRequestDto = z.infer<typeof MaterialSchema>;
export type UpdateMaterialRequestDto = z.infer<typeof UpdateMaterialSchema>;
