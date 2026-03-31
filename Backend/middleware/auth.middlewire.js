import jwt from "jsonwebtoken"
import User from "../models/userModel.js"


export async function verifyJWT(req, res, next) {
    try {
        // get the access token
        // console.log(req)
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")

        // check token available or not
        if (!token) {
            return res.status(400).json({ messege: "Unauthorized request" })
        }

        // check token validation
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

        // db call
        const user = await User.findById(decodedToken?._id).select(
            "-password -refreshToken"
        ).lean()

        if (!user) {
            return res.status(401).json({ messege: "Invalid access token" })
        }

        // add user into req
        req.user = user
        // next 
        next()
    } catch (error) {
        return res.status(500).json({ messege: error })
    }
}