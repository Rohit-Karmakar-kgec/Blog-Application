import {uploadOnCloudinary, deleteFromCloudinary} from "../config/cloudinary.js";
import { Post } from "../models/postModel.js";
import User from "../models/userModel.js";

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
        return res.status(201).json(newPost);


    } catch (error) {
        console.log("Error in create post:", error);
        res.status(500).json({ error: error.message });
    }
}

async function deletePost(req, res) {
    try {
        const { id } = req.params;
        const post = await Post.findByIdAndDelete(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        deleteFromCloudinary(post.thumbnail_URL, "image");
        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        console.log("Error in delete post:", error);
    }
}

async function getAllPost(req, res) {
    try {
        const posts = await Post.find({ hidden: false, status: "published" }).sort({ createdAt: -1 })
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
        if (!blog) {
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
        // console.log("getPostByUserId called with status:", req.query.status);
        const status = req.query.status
        const blog = await Post.find({ owner: req.user._id, status: status }).sort({ createdAt: -1 }).lean()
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
                comments: updatedPost.comments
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
        const postId = req.query.postId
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

async function updatePost(req, res) {
    try {
        const { title, content, status, hidden, newThumbnail } = req.body
        const postId = req.body.postId
        const post = await Post.findById(postId)

        if (!post) {
            return res.status(404).json({ message: "Post not found" })
        }

        const user = req.user
        if (post.owner.toString() !== user._id.toString()) {
            return res.status(403).json({ message: "You are not the owner of this post" })
        }

        if (newThumbnail) {
            deleteFromCloudinary(post.thumbnail_URL, "image");

            const thumbnailLocalPath = req.file?.path
            if (!thumbnailLocalPath) {
                throw new Error("Thumbnail not found!")
            }

            const thumbnail = await uploadOnCloudinary(thumbnailLocalPath)
            if (!thumbnail.url) {
                throw new Error("Cloudinary error");
            }

            post.thumbnail_URL = thumbnail.url;
        }

        post.title = title || post.title
        post.content = content || post.content
        post.status = status || post.status
        post.hidden = hidden !== undefined ? hidden : post.hidden

        await post.save()
    } catch (error) {
        console.log("Error at updating post: ", error.message)
    }
}

async function like_DislikePost(req, res) {
    try{
        const postId = req.body.postId;
        const userId = req.user._id;
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        const isLiked = post.likedBy.includes(userId);
        if (isLiked) {
            post.likedBy.pull(userId);
        } else {
            post.likedBy.push(userId);
        }

        await post.save();
        res.status(200).json({ message: isLiked ? "Post disliked" : "Post liked", likedBy: post.likedBy });
    }catch (error) {
        console.log("Error at liking/disliking post: ", error.message)
    }
}

async function favoritePost(req, res) {
    try{
        const postId = req.body.postId;
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }   
        const isFavorited = user.favouritePosts.includes(postId);
        if (isFavorited) {
            user.favouritePosts.pull(postId);
        } else {
            user.favouritePosts.push(postId);
        }   

        await user.save();
        res.status(200).json({ message: isFavorited ? "Post removed from favorites" : "Post added to favorites", favouritePosts: user.favouritePosts });
    }catch (error) {
        console.log("Error at favoriting post: ", error.message)
    }
}

export {
    createPost,
    getAllPost,
    getPostById,
    getPostByUserId,
    addComment,
    getAllComments,
    toggleHide,
    updatePost,
    deletePost,
    like_DislikePost,
    favoritePost
}