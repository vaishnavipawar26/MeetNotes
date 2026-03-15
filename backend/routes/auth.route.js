import express from "express";
import { signIn, signOut, signUp } from "../controller/auth.controller.js";

const authRoute = express.Router();

authRoute.post("/signup", signUp);
authRoute.post("/signin", signIn);
authRoute.get("/signout", signOut);

export default authRoute;
