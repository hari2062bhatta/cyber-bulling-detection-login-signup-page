import express from "express"
import dotenv from "dotenv"
import connection from "./DB/connection.js"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
dotenv.config();
const index=express()
index.use(cors())
const port =process.env.PORT;
index.use(express.json())
index.use("/auth",authRouter);
index.listen(port,()=>{
    connection();
    console.log(`server running in port ${port}`)
})