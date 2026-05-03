import { Router } from "express";
import { login, register } from "./auth.controller";
import { validate } from "../../shared/middlewares/validate";
import { registerSchema } from "./auth.schema";

const router = Router();

router.post("/register", validate(registerSchema) , register);
router.post("/login" , login);
export default router;