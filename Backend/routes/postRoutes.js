import express from "express";
import { verifyJWT } from "../middleware/auth.middlewire.js";
import { addComment, createPost, getAllComments, getAllPost, 
    getPostById, getPostByUserId, toggleHide, updatePost,
     deletePost, like_DislikePost, favoritePost } from "../controller/postController.js";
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

// get post by id
router.route('/getPostById').get(
    getPostById
)

// get post by user id
router.route('/getPostByUserId').get(
    verifyJWT,
    getPostByUserId
)

// add new comment
router.route('/addNewComment').post(
    verifyJWT,
    addComment
)

// get all comments
router.route('/getAllComments').get(
    getAllComments
)

// hide or unhide
router.route('/toggleHide').get(
    verifyJWT,
    toggleHide
)

// update post
router.route('/updatePost').put(
    verifyJWT,
    upload.single("newThumbnail"),
    updatePost
)

// delete post
router.route('/deletePost/:id').delete(
    verifyJWT,
    deletePost
)

// like or dislike post
router.route('/likeDislikePost').post(
    verifyJWT,
    like_DislikePost
)

// favorite or unfavorite post
router.route('/favoritePost').post(
    verifyJWT,
    favoritePost
)

export default router