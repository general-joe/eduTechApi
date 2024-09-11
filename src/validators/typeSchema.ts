import {z} from "zod"

export const typesSchema = z.object({
    name: z
    .string({required_error: "A type is needed"})
    .trim()
    .min(1, {message: "Question type can't be empty"}),
    description: z.string({required_error: "A description is needed"})
    .trim()
    .min(1, {message: "Description can't be empty"})
})


export type  Questiontype = z.infer<typeof typesSchema>;




