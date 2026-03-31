import express from "express";
import { verifyJWT } from "../middleware/auth.middlewire.js";
import { createPost, getAllPost } from "../controller/postController.js";
import { upload } from "../middleware/multer.js";






const router = express.Router()

// create post route
router.route('/createPost').post(
    verifyJWT,
    upload.single("thumbnail"),
    createPost
)

// get all posts
router.route('/getAllPost').get(
    getAllPost
)

export default router