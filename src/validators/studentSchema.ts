import {z} from "zod"

const gender = z.enum([
    "male",
    "female"
])

export const studentSchema = z.object({
    indexNumber: z.string({required_error: "Index Number needed"}).min(10, "Index Number cannot be less than 10").max(10, "Index Number should be 10"),
    firstName: z.string({required_error: "First name needed"}).trim().min(1, "First name cannot be empty"),
    lastName: z.string({required_error: "Surname needed"}).trim().min(1, "Lastname cannot be empty"),
    gender: gender,
    email: z.string({required_error: "Email is needed"}).trim().email({message: "Invalid email"}),
    classId: z.string({required_error: "Class ID needed"}).trim().min(1, "Class ID cannot be empty"),
    password: z.string({required_error: "Password is needed"}).trim().min(1, "password cannot be empty"),
    photoUrl: z.string({required_error: "Photo Url is needed"}).trim().min(1, "Photo url cannot be empty"),
    photokey: z.string({required_error: "Photo key is need"}).trim().min(1, "Photo key cannot be empty")
})

export type studentData = z.infer<typeof studentSchema>
