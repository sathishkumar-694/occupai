import { User, Role } from "@prisma/client"
import bcrypt from "bcrypt"
import prisma from "../../lib/prisma"
const DUMMY_HASH = "$2b$10$CwTycUXWue0Thq9StjUM0uJ8zQx8wPdh9vywgq6Z9erjRzCQXDp8W";
export const registerUser = async (name: string,
    email: string,
    password: string,
    role: Role) => {
    const userExists: User | null = await prisma.user.findUnique(
        {
            where: { email }
        }
    )
    if(role === Role.ADMIN)
        throw new Error("Invalid Role")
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

export const loginUser = async (email: string, password: string) => {
    const userExists: User | null = await prisma.user.findUnique({ where: { email } });
    const userPass: string = userExists ? userExists.password : DUMMY_HASH;
    const isMatch: boolean = await bcrypt.compare(password, userPass);
    if (!userExists || !isMatch)
        throw new Error("Invalid credentials");

    const { name, role } = userExists;
    return { name, email, role };
}

