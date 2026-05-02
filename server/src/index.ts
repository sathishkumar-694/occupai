import express , {Request , Response}from "express"
import cors from "cors"
import dotenv from "dotenv"
import authRouter from "./features/auth/auth.routes";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const PORT = process.env.PORT!
app.use("/api/auth" , authRouter)
app.listen(PORT , ()=>
{
    console.log("Server is running")
})