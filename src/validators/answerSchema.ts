import {z} from "zod"
export const answerSchema = z.object({
    name: z.string({required_error: "Name is needed"}).trim().min(1, "answer name can't be empty"),
    typeId: z.string({required_error: "Type id needed"})
    .trim()
    .min(1, {message: "Type id can't be empty"}),
    questionId: z.string({required_error: "Question id needed"})
    .trim()
    .min(1,{message: "Question id can't be empty"}),
    isCorrect: z.boolean()
})


export type Answers = z.infer<typeof answerSchema>