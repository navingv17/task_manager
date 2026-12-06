import {z} from "zod";

export const registerSchema=z.object({
    name: z.string().min(3,"*name should contain minimum of 3 characters"),
    email: z.string().email("*enter a valid email"),
    password: z.string().min(5,"*password should contain minimum of 5 characters")
})