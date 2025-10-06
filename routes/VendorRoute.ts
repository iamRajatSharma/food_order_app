import express, { Request, Response } from "express"

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
    res.json({ message: "I am VendorRouter" })
})

export { router as VendorRoute }