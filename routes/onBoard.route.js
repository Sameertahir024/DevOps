import express from "express"

const router = express.Router()     
import { createDetail } from "../controllers/onBoard.controller.js"

router.post("/register" , createDetail)

 export default router  