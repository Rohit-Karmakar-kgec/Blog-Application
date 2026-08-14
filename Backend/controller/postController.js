import uploadOnCloudinary from "../config/cloudinary.js"
import { Post } from "../models/postModel.js";

async function createPost(req, res) {
    try {
        // console.log("create post request accepted")
        const { title, content, status } = req.body

        if (!title || !content)
            return res.status(400).json({ message: "All fields are required" })

        const thumbnailLocalPath = req.file?.path
        if (!thumbnailLocalPath) {
            throw new Error("Thumbnail not found!")
        }

        const thumbnail = await uploadOnCloudinary(thumbnailLocalPath)
        if (!thumbnail.url) {
            throw new Error("Cloudinary error");
        }

        const newPost = new Post({
            title,
            thumbnail_URL: thumbnail.url,
            content,
            owner: req.user,
            status
        })
        await newPost.save()

    } catch (error) {
        console.log("Error in create post:", error);
        res.status(500).json({ error: error.message });
    }
}

async function updatePost(req, res) {

}

async function deletePost(req, res) {

}

async function getAllPost(req, res) {
    try {
        const posts = await Post.find({ hidden: false }).sort({ createdAt: -1 })
            .lean();

        res
            .status(201)
            .json({
                message: "All Posts retreived",
                blogs: [...posts]
            })
    } catch (error) {
        throw new Error("Error retreiving all post")
    }
}

async function getPostById(req, res) {
    try {
        const blog = await Post.findById(req.query.id)
        if (!blog || blog.hidden) {
            return res.status(404).json({ message: "Post not found" })
        }
        return res
            .status(200)
            .json({
                message: "Post fetched successfully",
                blog: blog
            })
    } catch (error) {
        throw new Error(error.message)
    }
}

async function getPostByUserId(req, res) {
    try {
        console.log("hereeeeee_getPostByUserId")
        const blog = await Post.find({ owner: req.user._id }).sort({ createdAt: -1 }).lean()

        return res
            .status(200)
            .json({
                message: "Post fetched successfully",
                blogs: [...blog]
            })
    } catch (error) {
        console.log("Error at fetching post by user id: ", error.message)
        throw new Error(error.message)
    }
}

async function addComment(req, res) {
    try {
        // console.log("controller");

        const newComment = req.body.comment;
        const post_id = req.body.post_id;
        // console.log(newComment);

        const updatedPost = await Post.findByIdAndUpdate(post_id,
            {
                $push: {
                    comments: {
                        commentText: newComment,
                        post_id,
                        owner: req.user._id,
                        ownerName: req.user.fullname,
                        ownerAvatar: req.user.avatar
                    }
                }
            },
            { new: true }
        )
        res.
            status(200)
            .json({
                message: "comment added successfully",
                comments: updatePost.comments
            })
    } catch (error) {
        console.log("Error at fetching comments: ", error.message)
    }

}

async function getAllComments(req, res) {
    try {
        const post_id = req.query.post_id
        const data = await Post.findById(post_id).select('comments').lean()

        // console.log(data.comments);

        res
            .status(200)
            .json({
                message: "fetched all comments",
                data: data.comments
            })
    } catch (error) {
        console.log("Error at fetching comments: ", error.message)
    }
}

async function toggleHide(req, res) {
    try {
        const postId = req.body.postId
        const post = await Post.findById(postId)
        if (!post) {
            return res.status(404).json({ message: "Post not found" })
        }

        const user = req.user
        if (post.owner.toString() !== user._id.toString()) {
            return res.status(403).json({ message: "You are not the owner of this post" })
        }

        post.hidden = !post.hidden
        await post.save()

        res.status(200).json({ message: "Post visibility toggled successfully" })
    } catch (error) {
        console.log("Error at toggling hide: ", error.message)
    }
}


export {
    createPost,
    getAllPost,
    getPostById,
    getPostByUserId,
    addComment,
    getAllComments,
    toggleHide
}