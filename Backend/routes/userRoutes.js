import express from "express";
import User from "../models/userModel.js";
import { changePassword, loginUser, logoutUser, signupUser } from "../controller/userController.js";
import { upload } from "../middleware/multer.js";
import { verifyJWT } from "../middleware/auth.middlewire.js";

const router = express.Router();

//signup route
router.route("/signup").post(
  upload.fields([
    {
      name: "avatar",
      maxCount: 1
    }
  ]),
  signupUser
);

//login route
router.route("/login").post(
  loginUser
)

// logout route
router.route("/logout").post(
  verifyJWT,
  logoutUser
)

// change password
router.route("/changePassword").post(
  verifyJWT,
  changePassword
)

export default router;
