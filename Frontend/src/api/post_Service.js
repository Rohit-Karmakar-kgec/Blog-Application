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