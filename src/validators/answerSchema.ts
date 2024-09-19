import {z} from "zod"
const name = z.enum([
    "multiple_choice",
    "true_false",
    "fill_in_the_blank",
    "short_answer",
    "multiple_select_answer",
    "essay"
])

export const answerSchema = z.object({
    name: name,
    typeId: z.string({required_error: "Type id needed"})
    .trim()
    .min(1, {message: "Type id can't be empty"}),
    questionId: z.string({required_error: "Question id needed"})
    .trim()
    .min(1,{message: "Question id can't be empty"})
})


export type Answers = z.infer<typeof answerSchema>