import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt"

async function signupUser(req, res) {
    try {
        const { fullname, email, password, username } = req.body;

        if (fullname == "" || email == "" || username == "" || password == "") {
            return res.status(400).json({ message: "All fields are required" })
        }
        if (await User.findOne({ email })) {
            return res.status(400).json({ message: "User already exists" });
        }
        if (await User.findOne({ username })) {
            return res.status(400).json({ message: "Username is not available" });
        }

        const avatarLocalPath = req.files?.avatar?.[0]?.path
        // console.log(avatarLocalPath)
        if(!avatarLocalPath) {
            throw new Error("file not found");
        }
        const avatar = await uploadOnCloudinary(avatarLocalPath)

        // console.log(avatar)

        if(!avatar.url) {
            throw new Error("Cloudinary error");
        }

        const newUser = new User({ fullname, email, password, username, avatar: avatar.url});
        const savedUser = await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: savedUser._id,
                username: savedUser.username,
                email: savedUser.email,
                fullname: savedUser.fullname,
                avatar: avatar.url
            }
        });

    } catch (error) {
        console.log("Error in signup:", error.message);
        res.status(500).json({ error: error.message }); 
    }
}

async function loginUser(req, res) {
    try {
        // get credential data
        const {username, email, password} = req.body

        // check data
        if(!username && !email) {
            return res.status(400).json({message: "username or email is required"})
        }
        // check if user exists
        const user = await User.findOne({
            $or : [{username}, {email}]
        })

        if(!user) {
            return res.status(400).json({message: "user not found"})
        }
        // else console.log(user)
        // check password validation
        const isValidCredentials = await user.checkPassword(password)

    
        if(!isValidCredentials) {
            return res.status(401).json({message: "invalid credentials"})
        }

        // create access and refresh token
        const accessToken = await user.generateAccessToken()
        const refreshToken = await user.generateRefreshToken()        

        // save refresh token in db
        user.refreshToken = refreshToken
        const loggedinUser = await user.save({ validateBeforeSave: false })

        // send in cookies
        const options = {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        }

        return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json({
            message: "User logged in successfully",
            data: {
                user: loggedinUser,
                accessToken,
                refreshToken
            }
        })

    } catch (error) {
        return res.status(500).json({message: "Error occured during log in"})

    }
}

async function logoutUser(req, res) {
    try {
        await User.findByIdAndUpdate(
            req.user._id,
            {
                $set: { refreshToken: undefined }
            },
            {
                new: true
            }
        )
    
        const options = {
                httpOnly: true,
                secure: false,
                sameSite: 'lax'
            }
    
        return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json({ message: "user logged out" })
    } catch (error) {
        console.log(error.message)
    }
}

async function refreshAccessToken(req, res) {
    try {

    } catch (error) {
        return res.status(500)
        .json({ message: "Error during refreshing access token" })
    }
}

async function changePassword(req, res) {
    try {
        const {oldPassword, newPassword} = req.body
        const user = req.user
        const isPasswordValid = await user.checkPassword(oldPassword)

        if(!isPasswordValid) {
            return res.status(400)
            .json({
                message : "Invalid Password!"
            })
        }

        user.password = newPassword
        await user.save({validateBeforeSave: false})

        return res
        .status(200)
        .json({
            message: "Password changed successfully"
        })

    } catch (error) {
        return res.status(500).json({message: "Error occured during changing password"})
    }
}

async function getCurrentUser(req, res) {
    return res.status(200)
    .json({
        message: "User fetched successfully",
        user: req.user
    })
}

async function getUserById(req, res) {
    const id = req.query.id
    const user = await User.findById(id)
    .select('_id username fullname avatar')
    .lean()

    return res
    .status(200)
    .json({
        user: user
    })
}

export {
    signupUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    changePassword,
    getCurrentUser,
    getUserById
}