import express from "express";
const userRouter = express.Router();
import { getCurrentUser } from "../controller/user.controller.js";
import { isAuth } from "../middlewares/isAuth.js";

userRouter.get("/current",isAuth ,getCurrentUser);

export default userRouter;
