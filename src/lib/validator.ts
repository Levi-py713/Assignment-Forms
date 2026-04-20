import { z } from "zod";
const requiredMsg: string = "Required"

export const formSchema = z.object({
    // Todo implement remaining fields
    firstName: z.string().min(1, requiredMsg),
    lastName: z.string().min(1, requiredMsg),
    email: z.string().email(),
    role: z.enum(["student", "educator", "parent/guardian", "blank"]).optional(),
    subscribe: z.boolean(),
    birthDate: z.coerce.date(),
    password: z.string()
        .regex(/[A-Z]/, "Missing uppercase letter")
        .regex(/[a-z]/, "Missing lowercase letter")
        .regex(/[\d]/, "Missing number")
        .min(8, "Must be at least 8 characters")
        .max(20, "Must be a maximum of 30 characters"),
    confirmPassword: z.string().min(1,requiredMsg),
}).refine((data) => data.confirmPassword === data.password, {
    message: "Confirm passwords must match",
    path: ["confirmPassword"]
});
