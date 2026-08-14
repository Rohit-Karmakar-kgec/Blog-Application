import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    commentText: String,
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post"
    },
    likedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: []
    }
    ], 
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    ownerName: {
        String
    },
    ownerAvatar: {
        String
    }
}, {timestamps: true})

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true,
        },
        content: {
            type: String,
            required: true,
            unique: true,
        },
        thumbnail_URL: {
            type: String,
            required: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        status: {
            type: String,
            enum: ["draft", "published"],
            default: "draft"
        },
        hidden: {
            type: Boolean,
            default: false
        },
        likedBy: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            }
        ],
        view: {
            type: Number,
            default: 0
        },
        comments: {
            type: [commentSchema]
        }
    },
    {
        timestamps: true
    }
);

export const Post = mongoose.model("Post", postSchema); 