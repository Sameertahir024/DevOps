import { Router } from "express";
import useRoutes from "../routes/user.routes.js"
import onBOard from "../routes/onBoard.route.js"


const router = Router()
router.get('/', (req, res) => {
    res.status(200).json({
      message: 'API is live',
      status: 'ok',
      version: '1.0.0',
      docs: 'sameertahir@',
      timestamp: new Date().toISOString(),
    });
  });

router.use("/user" , useRoutes)

router.use("/detail" , onBOard)

export default router