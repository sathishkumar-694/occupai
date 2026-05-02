import { Request, Response } from "express";
import { registerUser } from "./auth.service";

export const register = async (req: Request, res: Response) => {
    const { name, email, password, role = "TENANT" } = req.body;
    try {
        const user = await registerUser(name, email, password, role);
        res.status(201).json({ message: "User created successfully", user })
    }
    catch (e: any) {
        res.status(400).json({ success: false, message: e.message })
    }
};