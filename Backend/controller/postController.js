import uploadOnCloudinary from "../config/cloudinary"
import { Post } from "../models/postModel";

async function createPost(req, res) {
    try {
        const {title, content} = req.body
        
        if(!title || !content) 
            return res.status(400).json({ message: "All fields are required" })

        const thumbnailLocalPath = req.file?.path
        if(!thumbnailLocalPath) {
            throw new Error("Thumbnail not found!")
        }

        const thumbnail = await uploadOnCloudinary(thumbnailLocalPath)
        if(!thumbnail.url) {
            throw new Error("Cloudinary error");
        }

        const newPost = new Post({title, thumbnail_URL : thumbnail, content, owner : req.user})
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
        const posts = await Post.find();
        
        res
        .status(201)
        .json({
            message: "All Posts retreived",
            data: [...posts]
        })
    } catch (error) {
        throw new Error("Error retreiving all post")
    }
}


export {
    createPost
}