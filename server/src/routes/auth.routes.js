import express from "express"
import authController from "../controllers/auth.controllers.js"
import tokenValidation from "../middleware/tokenValidation.js"
const authcontroller=new authController;
const authRouter=express.Router();
  authRouter.post("/register", authcontroller.userRegister)
  authRouter.post("/login",authcontroller.userLogin)
  authRouter.get("/verify",tokenValidation,authcontroller.verifyUser)

export default authRouter;
