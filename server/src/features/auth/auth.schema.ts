import { Role } from "@prisma/client"
import {z} from "zod"

export const registerSchema = z.object(
{
    name: z.string()
    .min(2, "Name must a minimum of 2 characters")
    .max(20 , "Name should not exceed 20 characters"),
    email : z.string()
    .trim()
    .toLowerCase()
    .email("Invalid email")
    ,
    password : z.string()
    .min(6,"Password should be atleast 6 characters")
    .regex(/[A-Z]/ , "Must contain uppercase")
    .regex(/[a-z]/ , "Must contain lowercase")
    .regex(/[0-9]/ , "Must contain number")
    ,
    role:z.enum(["TENANT" , "OWNER"]).optional()
}).strict()