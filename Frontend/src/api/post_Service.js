import axios from "axios";

const API_URL = "http://localhost:5000";

// create post
export const create_Post = async (postData) => {
    const res = await axios.post(`${API_URL}/post/createPost`, postData, {withCredentials: true});

    return res.data
}

// get all posts
export const get_All_posts = async () => {
    const res = await axios.get(`${API_URL}/post/getAllPost`);
    return res.data.blogs
}

// get post by id
export const get_Post_By_Id = async (id) => {
    const res = await axios.get(`${API_URL}/post/getPostById`, {params: { id }});
    
    return res.data.blog
}

// get post by user id
export const get_Post_By_User_Id = async (status) => {
    const res = await axios.get(`${API_URL}/post/getPostByUserId`, {params: { status }, withCredentials: true });
    // console.log("from post service", res.data.blogs);

    return res.data.blogs
}

// add new comment
export const add_Comment = async (post_id, comment) => {
    const res = await axios.post(`${API_URL}/post/addNewComment`, { post_id, comment }, {withCredentials: true});
    
    return res.data
}

// get All Comments
export const get_All_Comments = async (post_id) => {
    const res = await axios.get(`${API_URL}/post/getAllComments`, {params: { post_id }});
    // console.log("from post service", res.data.data);
    
    return res.data
}

// toggle hide or unhide post
export const toggle_Hide = async (postId) => {
    const res = await axios.get(`${API_URL}/post/toggleHide`, {params: { postId }, withCredentials: true});
    // console.log("from post service", res.data);
    return res.data;
}

// update post
export const update_Post = async (postId, updatedData) => {
    updatedData.append("postId", postId); // Append the postId to the FormData object
    const res = await axios.put(`${API_URL}/post/updatePost`, updatedData, {withCredentials: true});
    return res.data;
}

// delete post
export const delete_Post = async (postId) => {
    const res = await axios.delete(`${API_URL}/post/deletePost/${postId}`, {withCredentials: true});
    return res.data;
}

// like or dislike post
export const like_Dislike_Post = async (postId) => {
    const res = await axios.post(`${API_URL}/post/likeDislikePost`, { postId }, {withCredentials: true});
    return res.data;
}

// favorite or unfavorite post
export const favorite_Post = async (postId) => {
    const res = await axios.post(`${API_URL}/post/favoritePost`, { postId }, {withCredentials: true});
    return res.data;
}