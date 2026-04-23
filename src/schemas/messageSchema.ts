import {z} from "zod"

export const messageSchema = z.object({
    content: z.string().min(10, {message:'content should be 10'}).max(300,{message: ' content shouldnt be longer than 300'})
})