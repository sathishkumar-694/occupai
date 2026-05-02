import { User, Role } from "@prisma/client"
import bcrypt from "bcrypt"
import prisma from "../../lib/prisma"

export const registerUser = async (name: string,
    email: string,
    password: string,
    role: Role) => {
    const userExists: User | null = await prisma.user.findUnique(
        {
            where: { email }
        }
    )
    if (userExists)
        throw new Error("Email already registered")

    const hashedPass = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPass,
            role
        },
        select:
        {
            id: true,
            name: true,
            email: true,
            role: true
        }
    })
    return newUser

}


