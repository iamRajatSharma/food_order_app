import { Request, Response, NextFunction } from "express"
import { CreateVendorInput } from "../dto"
import { Vendor } from "../models"
import { GeneratePassword, GenerateSalt } from "../utility"

export const CreateVendor = async (req: Request, res: Response, next: NextFunction) => {

    const { name, ownerName, foodType, pincode, address, phone, email, password } = <CreateVendorInput>req.body


    const checkVendor = await Vendor.findOne({ email })

    if (checkVendor) {
        return res.json({ message: "Vendor already exists with same email id" })
    }

    const SALT = await GenerateSalt()
    const userPassword = await GeneratePassword(password, SALT)

    const createVendor = await Vendor.create({
        name,
        ownerName,
        foodType,
        pincode,
        address,
        phone,
        email,
        password: userPassword,
        salt: 'sdsdsdsdsd',
        rating: 0,
        coverImage: [],
        serviceAvailable: false
    })



    // const result = await createVendor.save()
    res.json({ message: "Vendor created successfully", createVendor })
}

export const GetVendor = async (req: Request, res: Response, next: NextFunction) => {
    res.json({ message: "Hello from Admin" })
}

export const GetVendorbyId = async (req: Request, res: Response, next: NextFunction) => {
    res.json({ message: "Hello from Admin" })
}