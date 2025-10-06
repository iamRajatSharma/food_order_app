import express, { Request, Response } from "express"
import { CreateVendor, GetVendor, GetVendorbyId } from "../controllers/AdminController";

const router = express.Router();


router.get("/", (req: Request, res: Response) => {
    res.json({ message: "I am AdminRouter" })
})

router.post("/vendor", CreateVendor)
router.get("/vendor", GetVendor)
router.get("/vendor/:id", GetVendorbyId)


export { router as AdminRoute }