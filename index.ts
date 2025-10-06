import express from "express"
import { AdminRoute, VendorRoute } from "./routes"
const app = express();
const PORT = 3000;
import mongoose from "mongoose";
import { MONGO_URI } from "./config";

mongoose.connect(MONGO_URI)
    .then((success) => {
        console.log('DB connected')

    })
    .catch((err) => {
        console.log('DB Error')
    })

app.use(express.json())

app.use("/admin", AdminRoute)
app.use("/vendor", VendorRoute)


app.listen(PORT, () => {
    console.log(`Server is atrted on ${PORT}`)
})