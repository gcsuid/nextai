import {z} from 'zod';

export const usernameValidation = z.string().min(3, "username must be atleast 3").max(10, "username should be less than 10")



export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({message: "invalid email address"}),
    password: z.string().min(6).max(10, {message: " value should be less than 10"})
})
