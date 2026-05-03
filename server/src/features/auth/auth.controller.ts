import { Request, Response } from "express";
import { loginUser, registerUser } from "./auth.service";
import { Role } from "@prisma/client";

export const register = async (req: Request, res: Response) => {
    try {
        
        const { name, emailId, password, role = Role.TENANT} = req.body;
        const email = emailId.toLowerCase.trim();
        const user = await registerUser(name, email, password, role);

        res.status(201).json({ message: "User created successfully", user })
    }
    catch (e: any) {
        res.status(400).json({ success: false, message: e.message })
    }
};

export const login = async (req : Request , res: Response)=>
{
    try{
    const {email , password} = req.body;
    const userExists = await loginUser(email , password);
    return res.status(200).json({message :"User logged in successfully" , userExists})
    }
    catch(e:any){
        return res.status(400).json({success:false , message : e.message})
    }
}